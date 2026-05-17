import { Injectable, Logger } from '@nestjs/common';
import { AmadeusService } from '../amadeus/amadeus.service';
import { PrismaService } from '../prisma/prisma.service';
import { SearchFlightDto } from './dto/search-flight.dto';

@Injectable()
export class FlightsService {
  private readonly logger = new Logger(FlightsService.name);

  constructor(
    private readonly amadeusService: AmadeusService,
    private readonly prisma: PrismaService,
  ) {}

  async search(searchDto: SearchFlightDto) {
    const { from, to, date, adults = 1 } = searchDto;
    const searchKey = `${from}-${to}-${date}-${adults}`;

    // 1. Check Cache in Supabase PostgreSQL
    const cached = await this.prisma.flightSearchCache.findUnique({
      where: { searchKey },
    });

    if (cached && cached.expiresAt > new Date()) {
      this.logger.log(`Returning cached results for ${searchKey}`);
      return cached.response;
    }

    // 2. Fetch from Amadeus
    const rawData = await this.amadeusService.searchFlights(from, to, date, adults);

    // 3. Normalize Data
    const normalizedData = this.normalizeAmadeusResponse(rawData);

    // 4. Cache Results (Expires in 30 minutes)
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 30);

    await this.prisma.flightSearchCache.upsert({
      where: { searchKey },
      create: {
        searchKey,
        origin: from.toUpperCase(),
        destination: to.toUpperCase(),
        date: new Date(date),
        response: normalizedData as any,
        expiresAt,
      },
      update: {
        response: normalizedData as any,
        expiresAt,
      },
    });

    return normalizedData;
  }

  private normalizeAmadeusResponse(amadeusData: any[]): any[] {
    return amadeusData.map((offer) => {
      const itinerary = offer.itineraries[0]; // Assuming one-way for simplicity
      const segments = itinerary.segments;
      const firstSegment = segments[0];
      const lastSegment = segments[segments.length - 1];

      return {
        id: offer.id,
        airline: {
          code: firstSegment.carrierCode,
          name: firstSegment.carrierCode, // Real name needs another API call or DB lookup
          logo: `https://images.kiwi.com/airlines/64/${firstSegment.carrierCode}.png`,
        },
        departure: {
          airport: firstSegment.departure.iataCode,
          terminal: firstSegment.departure.terminal,
          time: firstSegment.departure.at,
        },
        arrival: {
          airport: lastSegment.arrival.iataCode,
          terminal: lastSegment.arrival.terminal,
          time: lastSegment.arrival.at,
        },
        duration: itinerary.duration.replace('PT', '').toLowerCase(),
        price: {
          amount: parseFloat(offer.price.total),
          currency: offer.price.currency,
        },
        seatClass: offer.travelerPricings[0].fareDetailsBySegment[0].cabin,
        availableSeats: offer.numberOfBookableSeats,
        stops: segments.length - 1,
        segments: segments.map(seg => ({
          departure: seg.departure.iataCode,
          arrival: seg.arrival.iataCode,
          departureTime: seg.departure.at,
          arrivalTime: seg.arrival.at,
          flightNumber: seg.carrierCode + seg.number,
          duration: seg.duration.replace('PT', '').toLowerCase(),
        }))
      };
    });
  }
}
