import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/bookings/[id]/cancel
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: params.id },
      include: { flight: { include: { prices: true } }, payment: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Không tìm thấy đặt chỗ" }, { status: 404 });
    }
    if (booking.status === "CANCELLED") {
      return NextResponse.json({ error: "Đặt chỗ đã được hủy trước đó" }, { status: 400 });
    }

    // Check cancellation policy - phải hủy trước 24h bay
    const flightDate = new Date(booking.flight.flightDate);
    const now = new Date();
    const hoursUntilFlight = (flightDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    if (hoursUntilFlight < 24) {
      return NextResponse.json(
        { error: "Không thể hủy vé trong vòng 24 giờ trước khi bay" },
        { status: 400 }
      );
    }

    const adultCount = await prisma.passenger.count({
      where: { bookingId: params.id, type: { not: "INFANT" } },
    });

    await prisma.$transaction(async (tx) => {
      // Cancel booking
      await tx.booking.update({
        where: { id: params.id },
        data: { status: "CANCELLED" },
      });

      // Release seats
      const priceInfo = booking.flight.prices.find(
        (p) => p.seatClass === booking.seatClass
      );
      if (priceInfo) {
        await tx.flightPrice.update({
          where: { id: priceInfo.id },
          data: { bookedSeats: { decrement: adultCount } },
        });
      }

      // Mark payment as refunded if paid
      if (booking.payment?.status === "SUCCESS") {
        await tx.payment.update({
          where: { id: booking.payment.id },
          data: { status: "REFUNDED" },
        });
      }
    });

    return NextResponse.json({ message: "Hủy đặt chỗ thành công" });
  } catch (error) {
    console.error("Cancel booking error:", error);
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
