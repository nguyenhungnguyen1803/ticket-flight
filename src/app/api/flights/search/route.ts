import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const date = searchParams.get("date");
  const seatClass = searchParams.get("class") || "economy";
  const adults = parseInt(searchParams.get("adults") || "1");

  if (!from || !to || !date) {
    return NextResponse.json(
      { error: "Thiếu thông tin: from, to, date là bắt buộc" },
      { status: 400 }
    );
  }

  try {
    const flightDate = new Date(date);
    const nextDay = new Date(flightDate);
    nextDay.setDate(nextDay.getDate() + 1);

    const classMap: Record<string, string> = {
      economy: "ECONOMY",
      business: "BUSINESS",
      firstClass: "FIRST_CLASS",
    };
    const seatClassEnum = classMap[seatClass] || "ECONOMY";

    const flights = await prisma.flight.findMany({
      where: {
        departure: { code: from.toUpperCase() },
        arrival: { code: to.toUpperCase() },
        flightDate: {
          gte: flightDate,
          lt: nextDay,
        },
        status: { notIn: ["CANCELLED"] },
        prices: {
          some: {
            seatClass: seatClassEnum as any,
            // Còn chỗ trống
          },
        },
      },
      include: {
        airline: true,
        departure: true,
        arrival: true,
        prices: true,
      },
      orderBy: { departureTime: "asc" },
    });

    // Filter flights that have enough seats
    const availableFlights = flights.filter((flight) => {
      const priceInfo = flight.prices.find((p) => p.seatClass === seatClassEnum);
      if (!priceInfo) return false;
      return priceInfo.totalSeats - priceInfo.bookedSeats >= adults;
    });

    const result = availableFlights.map((flight) => {
      const priceInfo = flight.prices.find((p) => p.seatClass === seatClassEnum);
      return {
        id: flight.id,
        flightNumber: flight.flightNumber,
        airline: {
          code: flight.airline.code,
          name: flight.airline.name,
          logo: flight.airline.logo,
          color: flight.airline.color,
        },
        departure: {
          code: flight.departure.code,
          city: flight.departure.city,
          name: flight.departure.name,
        },
        arrival: {
          code: flight.arrival.code,
          city: flight.arrival.city,
          name: flight.arrival.name,
        },
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        flightDate: flight.flightDate.toISOString().slice(0, 10),
        aircraft: flight.aircraft,
        stops: flight.stops,
        status: flight.status,
        price: priceInfo?.price ?? 0,
        availableSeats: priceInfo
          ? priceInfo.totalSeats - priceInfo.bookedSeats
          : 0,
        // All prices for display
        prices: flight.prices.reduce((acc, p) => {
          acc[p.seatClass.toLowerCase()] = { price: p.price, available: p.totalSeats - p.bookedSeats };
          return acc;
        }, {} as Record<string, { price: number; available: number }>),
      };
    });

    return NextResponse.json({ flights: result, total: result.length });
  } catch (error) {
    console.error("Search flights error:", error);
    return NextResponse.json(
      { error: "Lỗi server, vui lòng thử lại" },
      { status: 500 }
    );
  }
}
