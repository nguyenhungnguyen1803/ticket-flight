import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const flight = await prisma.flight.findUnique({
      where: { id: params.id },
      include: {
        airline: true,
        departure: true,
        arrival: true,
        prices: true,
      },
    });

    if (!flight) {
      return NextResponse.json({ error: "Không tìm thấy chuyến bay" }, { status: 404 });
    }

    return NextResponse.json({ flight });
  } catch (error) {
    console.error("Get flight error:", error);
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
