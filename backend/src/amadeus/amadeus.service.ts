import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
// @ts-ignore
import * as Amadeus from 'amadeus';

@Injectable()
export class AmadeusService {
  private readonly logger = new Logger(AmadeusService.name);
  private amadeus: any;

  constructor() {
    this.amadeus = new Amadeus({
      clientId: process.env.AMADEUS_CLIENT_ID,
      clientSecret: process.env.AMADEUS_CLIENT_SECRET,
      hostname: process.env.AMADEUS_ENV || 'test', // 'production' or 'test'
    });
  }

  async searchFlights(origin: string, destination: string, date: string, adults: number = 1) {
    try {
      this.logger.log(`Searching flights from ${origin} to ${destination} on ${date}`);
      
      const response = await this.amadeus.shopping.flightOffersSearch.get({
        originLocationCode: origin.toUpperCase(),
        destinationLocationCode: destination.toUpperCase(),
        departureDate: date,
        adults: adults.toString(),
        currencyCode: 'VND', // Get prices in VND
        max: 50 // Limit results
      });

      return response.data;
    } catch (error) {
      this.logger.error('Amadeus API Error:', error);
      
      if (error.response) {
        throw new HttpException(
          error.response.result.errors[0].detail || 'Amadeus API error',
          error.response.statusCode || HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      
      throw new HttpException(
        'Failed to fetch flights from Amadeus',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Get Airline Name by IATA code
  async getAirline(airlineCode: string) {
    try {
      const response = await this.amadeus.referenceData.airlines.get({
        airlineCodes: airlineCode,
      });
      return response.data.length > 0 ? response.data[0].businessName : airlineCode;
    } catch (error) {
      return airlineCode;
    }
  }
}
