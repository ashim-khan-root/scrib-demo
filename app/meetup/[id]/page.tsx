"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const meetupData: Record<string, {
  title: string;
  date: string;
  location: string;
  img: string;
  description: string;
}> = {
  "designers-meet": {
    title: "Invitation Designers Meetup",
    date: "Feb 20, 2025",
    location: "Creative Hub, Doha",
    img: "/images/meetup1.jpg",
    description: "Join fellow invitation designers to share ideas, explore new trends, and network with industry professionals.",
  },
  "calligraphy-meet": {
    title: "Calligraphy Enthusiasts Meetup",
    date: "March 8, 2025",
    location: "Art Studio, West Bay",
    img: "/images/meetup2.jpg",
    description: "A gathering for calligraphy lovers to practice techniques, showcase work, and learn from masters.",
  },
  "printing-meet": {
    title: "Printing Innovators Gathering",
    date: "April 2, 2025",
    location: "Tech Park, Lusail",
    img: "/images/meetup3.jpg",
    description: "Discover the latest printing technologies and sustainable practices in the invitation industry.",
  },
  "business-network": {
    title: "Event Business Networking",
    date: "May 12, 2025",
    location: "Business Center, The Pearl",
    img: "/images/meetup4.jpg",
    description: "Network with event planners, vendors, and industry leaders to grow your event business.",
  },
};

export default function MeetupDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const meetup = meetupData[id as string];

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
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow">
          Register Now
        </button>
      </div>
    </div>
  );
}
