import { Module } from '@nestjs/common';
import { FlightsController } from './flights.controller';
import { FlightsService } from './flights.service';
import { AmadeusModule } from '../amadeus/amadeus.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [AmadeusModule, PrismaModule],
  controllers: [FlightsController],
  providers: [FlightsService],
})
export class FlightsModule {}
