"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function MeetupDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const meetup = meetupData[id];

  if (!meetup) {
    return <div className="p-8 text-center">Meetup not found</div>;
  }

  return (
    <div className="min-h-screen">
      <div
        className="h-64 md:h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${meetup.img})` }}
      ></div>

      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-2">{meetup.title}</h1>
        <p className="text-gray-600 mb-4">
          {meetup.date} | {meetup.location}
        </p>
        <p className="mb-6">{meetup.description}</p>
        <Link href="#register">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow">
            Register Now
          </button>
        </Link>
      </div>
    </div>
  );
}
