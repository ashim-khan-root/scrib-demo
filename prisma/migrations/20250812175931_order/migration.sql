-- CreateTable
CREATE TABLE "public"."Order" (
    "id" TEXT NOT NULL,
    "ticketId" TEXT NOT NULL,
    "ticketName" TEXT NOT NULL,
    "ticketPrice" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);
