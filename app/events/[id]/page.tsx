"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession, signIn } from "next-auth/react";

const eventData: Record<string, {
  title: string;
  date: string;
  location: string;
  img: string;
  description: string;
}> = {
  "wedding-expo": {
    title: "Wedding Expo 2025",
    date: "March 15, 2025",
    location: "Doha Exhibition Center",
    img: "https://ik.imagekit.io/umm198/architektur-4684352_1280.jpg?updatedAt=1754922243420",
    description: "The biggest wedding expo of the year, showcasing invitation designs, dresses, and vendors.",
  },
  "craft-fair": {
    title: "Craft Fair",
    date: "April 5, 2025",
    location: "City Convention Hall",
    img: "https://ik.imagekit.io/umm198/toppings-2110954_1280.jpg?updatedAt=1754923222649",
    description: "Discover unique handmade crafts and support local artisans at our annual Craft Fair.",
  },
  "design-show": {
    title: "Invitation Design Show",
    date: "May 20, 2025",
    location: "Downtown Expo Center",
    img: "https://ik.imagekit.io/umm198/wedding-invitation-3395557_1280.jpg?updatedAt=1754923355094",
    description: "Explore the most elegant invitation designs by top designers for your special occasions.",
  },
  "luxury-weddings": {
    title: "Luxury Weddings Showcase",
    date: "June 10, 2025",
    location: "Grand Hotel Ballroom",
    img: "https://ik.imagekit.io/umm198/wedding-1854074_1280.jpg?updatedAt=1754923506580",
    description: "Experience the finest luxury wedding services and ideas at our exclusive showcase.",
  }
};

export default function EventDetailsPage() {
  const { id } = useParams();
  const { data: session, status } = useSession();
  const router = useRouter();

  const event = eventData[id as string];

  if (!event) {
    return (
      <div className="pt-30 text-center">
        <h1 className="text-2xl font-bold mb-4">Event not found</h1>
        <Link href="/" className="text-indigo-600 hover:underline">
          Back to Events List
        </Link>
      </div>
    );
  }

  function handleBookNow() {
    if (status === "authenticated") {
      router.push(`/events/${id}/book`);
    } else {
      router.push(`/login`); // Redirect to login if not authenticated
    }
  }

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div
        className="h-64 md:h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${event.img})` }}
      ></div>

      {/* Details */}
      <div className="container mx-auto p-6 max-w-3xl">
        <h1 className="text-4xl font-bold mb-2">{event.title}</h1>
        <p className="text-gray-600 mb-4">
          {event.date} | {event.location}
        </p>
        <p className="mb-6">{event.description}</p>
        <button
          onClick={handleBookNow}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg shadow"
        >
          Book Now
        </button>
        <br />
        <Link href="/" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← Back to Events List
        </Link>
      </div>
    </div>
  );
}
