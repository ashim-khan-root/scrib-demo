import Link from "next/link"

const meetups = [
  { id: "designers-meet", name: "Invitation Designers Meetup", date: "Feb 20, 2025", img: "/images/meetup1.jpg" },
  { id: "calligraphy-meet", name: "Calligraphy Enthusiasts Meetup", date: "March 8, 2025", img: "/images/meetup2.jpg" },
  { id: "printing-meet", name: "Printing Innovators Gathering", date: "April 2, 2025", img: "/images/meetup3.jpg" },
  { id: "business-network", name: "Event Business Networking", date: "May 12, 2025", img: "/images/meetup4.jpg" },
];

export default function MeetupList() {
  return (
    <section id="meetups" className="py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Meetups</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {meetups.map((meet) => (
          <Link key={meet.id} href={`/meetups/${meet.id}`}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transform hover:scale-105 transition cursor-pointer">
              <img src={meet.img} alt={meet.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{meet.name}</h3>
                <p className="text-indigo-600">{meet.date}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
