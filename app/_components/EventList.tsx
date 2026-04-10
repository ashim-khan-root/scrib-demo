import Link from "next/link"

const events = [
  { id: "wedding-expo", name: "Wedding Expo 2025", date: "March 15, 2025", img: "/images/event-1.jpg" },
  { id: "craft-fair", name: "Craft Fair", date: "April 5, 2025", img: "/images/event-2.jpg" },
  { id: "design-show", name: "Invitation Design Show", date: "May 20, 2025", img: "/images/event-3.jpg" },
  { id: "luxury-weddings", name: "Luxury Weddings Showcase", date: "June 10, 2025", img: "/images/event-4.jpg" },
];


export default function EventList() {
  return (
    <section id="events" className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Upcoming Events</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
  {events.map((event) => (
    <Link key={event.id} href={`/events/${event.id}`}>
      <div className="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transform hover:scale-105 transition cursor-pointer">
        {/* Card content */}
        <img 
          src={event.img} 
          alt={event.name} 
          className="w-full h-48 object-cover group-hover:opacity-75 transition-opacity duration-300" 
        />
        <div className="p-4">
          <h3 className="font-semibold">{event.name}</h3>
          <p className="text-indigo-600">{event.date}</p>
        </div>
        
        {/* Book Now overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-indigo-100 bg-opacity-90 w-full h-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">Book Now</span>
          </div>
        </div>
      </div>
    </Link>
  ))}
</div>
    </section>
  )
}
