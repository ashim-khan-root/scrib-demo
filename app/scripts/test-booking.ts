import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function testBooking() {
  try {
    // Create test user
    const user = await prisma.user.upsert({
      where: { email: "test@booking.com" },
      update: {},
      create: {
        name: "Test User",
        mobile: "1234567890",
        address: "Test Address",
        email: "test@booking.com",
        password: "hashed_password",
      },
    });

    // Create test event
    const event = await prisma.event.upsert({
      where: { id: "test-event" },
      update: {},
      create: {
        id: "test-event",
        title: "Test Event",
        date: new Date(),
        location: "Test Location",
      },
    });

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: user.id,
        eventId: event.id,
        tickets: 2,
      },
    });

    console.log("Booking created successfully:", booking);
    
    // Cleanup
    await prisma.booking.delete({ where: { id: booking.id } });
    await prisma.event.delete({ where: { id: event.id } });
    await prisma.user.delete({ where: { id: user.id } });
    
  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testBooking();