import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function generateBookingCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "SKY";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// POST /api/bookings - Tạo đặt chỗ mới
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      flightId,
      seatClass,
      contactEmail,
      contactPhone,
      passengers, // [{ type, firstName, lastName, dateOfBirth, passportNo, nationality }]
      userId,
    } = body;

    // Validate
    if (!flightId || !seatClass || !contactEmail || !contactPhone || !passengers?.length) {
      return NextResponse.json({ error: "Thiếu thông tin bắt buộc" }, { status: 400 });
    }

    const seatClassMap: Record<string, string> = {
      economy: "ECONOMY",
      business: "BUSINESS",
      firstClass: "FIRST_CLASS",
    };
    const seatClassEnum = seatClassMap[seatClass] || "ECONOMY";

    // Check flight & availability
    const flight = await prisma.flight.findUnique({
      where: { id: flightId },
      include: {
        prices: { where: { seatClass: seatClassEnum as any } },
      },
    });

    if (!flight) {
      return NextResponse.json({ error: "Không tìm thấy chuyến bay" }, { status: 404 });
    }
    if (flight.status === "CANCELLED") {
      return NextResponse.json({ error: "Chuyến bay đã bị hủy" }, { status: 400 });
    }

    const priceInfo = flight.prices[0];
    if (!priceInfo) {
      return NextResponse.json({ error: "Hạng ghế không khả dụng" }, { status: 400 });
    }

    const adultCount = passengers.filter((p: any) => p.type === "ADULT").length;
    const availableSeats = priceInfo.totalSeats - priceInfo.bookedSeats;
    if (availableSeats < adultCount) {
      return NextResponse.json(
        { error: `Chỉ còn ${availableSeats} ghế trống` },
        { status: 400 }
      );
    }

    // Calculate total amount (infants don't need a seat)
    const payingCount = passengers.filter((p: any) => p.type !== "INFANT").length;
    const infantCount = passengers.filter((p: any) => p.type === "INFANT").length;
    const totalAmount = priceInfo.price * payingCount + Math.floor(priceInfo.price * 0.1) * infantCount;

    // Create booking in a transaction
    const booking = await prisma.$transaction(async (tx) => {
      // Create booking
      const newBooking = await tx.booking.create({
        data: {
          bookingCode: generateBookingCode(),
          flightId,
          seatClass: seatClassEnum as any,
          totalAmount,
          contactEmail,
          contactPhone,
          userId: userId || null,
          status: "PENDING",
          passengers: {
            create: passengers.map((p: any) => ({
              type: p.type?.toUpperCase() || "ADULT",
              firstName: p.firstName,
              lastName: p.lastName,
              dateOfBirth: p.dateOfBirth ? new Date(p.dateOfBirth) : null,
              passportNo: p.passportNo || null,
              nationality: p.nationality || "Việt Nam",
            })),
          },
        },
        include: {
          passengers: true,
          flight: {
            include: { airline: true, departure: true, arrival: true },
          },
        },
      });

      // Update booked seats count
      await tx.flightPrice.update({
        where: { id: priceInfo.id },
        data: { bookedSeats: { increment: payingCount } },
      });

      return newBooking;
    });

    return NextResponse.json(
      {
        message: "Đặt vé thành công",
        bookingCode: booking.bookingCode,
        bookingId: booking.id,
        totalAmount: booking.totalAmount,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create booking error:", error);
    return NextResponse.json({ error: "Lỗi server, vui lòng thử lại" }, { status: 500 });
  }
}

// GET /api/bookings?code=SKYXXXXXX&email=...
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const email = searchParams.get("email");

  if (!code || !email) {
    return NextResponse.json({ error: "Cần mã đặt chỗ và email" }, { status: 400 });
  }

  try {
    const booking = await prisma.booking.findFirst({
      where: {
        bookingCode: code.toUpperCase(),
        contactEmail: email.toLowerCase(),
      },
      include: {
        passengers: true,
        payment: true,
        flight: {
          include: { airline: true, departure: true, arrival: true, prices: true },
        },
      },
    });

    if (!booking) {
      return NextResponse.json({ error: "Không tìm thấy đặt chỗ" }, { status: 404 });
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Get booking error:", error);
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
