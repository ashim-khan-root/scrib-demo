"use client";

import { notFound, useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useState } from "react";

const tickets = [
  {
    id: "vip-wedding-expo",
    name: "VIP Wedding Expo Ticket",
    price: 50,
    img: "https://ik.imagekit.io/umm198/expo-4181112_1280.jpg?updatedAt=1754995515025",
    description:
      "Exclusive VIP access to the annual wedding expo, including front-row seating, a welcome drink, and a luxury gift bag.",
  },
  {
    id: "craft-fair-pass",
    name: "Craft Fair Entry",
    price: 10,
    img: "https://ik.imagekit.io/umm198/fair.jpg?updatedAt=1754995674677",
    description:
      "General admission to the city's largest craft fair, featuring handmade goods and local artisan booths.",
  },
  {
    id: "design-show-pass",
    name: "Design Show Access",
    price: 25,
    img: "https://ik.imagekit.io/umm198/design.jpg?updatedAt=1754995830520",
    description:
      "Access to the design showcase with exhibitions, workshops, and networking opportunities for creatives.",
  },
  {
    id: "luxury-wedding-pass",
    name: "Luxury Wedding VIP",
    price: 75,
    img: "https://ik.imagekit.io/umm198/luxury.jpg?updatedAt=1754995971741",
    description:
      "Premium access to the luxury wedding showcase, with a champagne reception and exclusive vendor meetings.",
  },
];

export default function TicketDetailPage() {
  const params = useParams();
  const ticket = tickets.find((t) => t.id === params?.id);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [orderMsg, setOrderMsg] = useState<string | null>(null);

  if (!ticket) {
    notFound();
  }

  async function handleBuyNow() {
    if (!session?.user?.id) {
      alert("You must be signed in to purchase.");
      router.push("/api/auth/signin");
      return;
    }

    setLoading(true);
    setOrderMsg(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketId: ticket.id,
          ticketName: ticket.name,
          ticketPrice: ticket.price,
          userId: session.user.id,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Show static message instead of alert
        setOrderMsg(`Order booked successfully! Order ID: ${data.order.id}`);
        // Optionally, you can redirect after some time or leave the user here
        // setTimeout(() => router.push("/orders"), 2000);
      } else {
        setOrderMsg(`Order creation failed: ${data.error || "Unknown error"}`);
      }
    } catch (err) {
      console.error("Error creating order:", err);
      setOrderMsg("Something went wrong while creating the order.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="pt-30 container mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img
            src={ticket.img}
            alt={ticket.name}
            className="w-full h-96 object-cover rounded-lg shadow-md"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">{ticket.name}</h1>
          <p className="text-indigo-600 text-2xl mb-6">${ticket.price}</p>
          <p className="text-gray-700 mb-8">{ticket.description}</p>

          <button
            onClick={handleBuyNow}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Processing..." : "Buy Now"}
          </button>

          {/* Static message below the button */}
          {orderMsg && (
            <p
              className={`mt-4 font-semibold ${
                orderMsg.toLowerCase().includes("failed") || orderMsg.toLowerCase().includes("wrong")
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              {orderMsg}
            </p>
          )}

          <div className="mt-6">
            <Link href="/#tickets" className="text-indigo-500 hover:underline">
              ← Back to Tickets
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
