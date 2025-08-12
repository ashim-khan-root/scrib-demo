import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";
// import prisma from "@/app/lib/prisma";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    // 1️⃣ Check session
    const session = await getServerSession(authOptions);
    

    if (!session || !session.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in first." },
        { status: 401 }
      );
    }

    // 2️⃣ Find the logged-in user
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // 3️⃣ Parse request body
    const { eventId, tickets } = await req.json();
    // const user = session.user;
    console.log("Received eventId:", eventId);
    

    if (!eventId || typeof tickets !== "number" || tickets < 1) {
      return NextResponse.json(
        { error: "All fields are required: eventId and valid tickets number" },
        { status: 400 }
      );
    }

    await prisma.event.upsert({
  where: { id: eventId },
  update: {}, // no update if exists
  create: {
    id: eventId,
    title: eventId,               // fallback title (you can customize)
    date: new Date(),             // fallback date (now)
    location: "Unknown",          // fallback location
    // do not include description as it's not a field
  },
});

// Create the booking
const booking = await prisma.booking.create({
  data: {
    userId: user.id,
    eventId,
    tickets,
  },
  include: {
    event: true,
  },
});

    return NextResponse.json(
      { message: "Booking confirmed successfully", booking },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Something went wrong while creating booking" },
      { status: 500 }
    );
  }
}
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Fetch bookings for this user including event details
    const bookings = await prisma.booking.findMany({
      where: { userId: user.id },
      include: { event: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Fetch bookings error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}
export async function DELETE(req: Request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const bookingId = Number(params.id);
    if (isNaN(bookingId)) {
      return NextResponse.json({ error: "Invalid booking ID" }, { status: 400 });
    }

    // Delete booking only if it belongs to the logged-in user
    await prisma.booking.deleteMany({
      where: {
        id: bookingId,
        userId: user.id,
      },
    });

    return NextResponse.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Cancel booking error:", error);
    return NextResponse.json(
      { error: "Failed to cancel booking" },
      { status: 500 }
    );
  }
}

