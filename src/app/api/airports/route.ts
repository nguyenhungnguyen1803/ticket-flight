import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/airports - Lấy danh sách tất cả sân bay
export async function GET(request: NextRequest) {
  try {
    const airports = await prisma.airport.findMany({
      orderBy: [{ country: "asc" }, { city: "asc" }],
    });
    return NextResponse.json({ airports });
  } catch (error) {
    console.error("Get airports error:", error);
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
