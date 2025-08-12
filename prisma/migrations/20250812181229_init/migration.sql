/*
  Warnings:

  - A unique constraint covering the columns `[ticketId,userId]` on the table `Order` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Order_ticketId_userId_key" ON "public"."Order"("ticketId", "userId");
