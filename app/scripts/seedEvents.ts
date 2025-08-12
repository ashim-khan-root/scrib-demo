// scripts/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.event.create({
    data: {
      title: "craft fair",
      description: "A community craft fair",
      date: new Date("2025-08-20"),
      location: "Community Hall",
      ticketsAvailable: 100
    }
  });
}

main()
  .then(() => console.log("Database seeded!"))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
