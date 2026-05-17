import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FlightsService } from './flights.service';
import { SearchFlightDto } from './dto/search-flight.dto';

@Controller('flights')
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Get('search')
  async searchFlights(@Query() query: SearchFlightDto) {
    if (!query.from || !query.to || !query.date) {
      throw new BadRequestException('Missing required parameters: from, to, date');
    }

    const flights = await this.flightsService.search(query);
    return {
      success: true,
      data: flights,
      total: flights.length
    };
  }
}
