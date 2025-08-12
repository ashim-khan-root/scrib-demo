import Link from "next/link"

const events = [
  { id: "wedding-expo", name: "Wedding Expo 2025", date: "March 15, 2025", img: "https://ik.imagekit.io/umm198/architektur-4684352_1280.jpg?updatedAt=1754922243420" },
  { id: "craft-fair", name: "Craft Fair", date: "April 5, 2025", img: "https://ik.imagekit.io/umm198/toppings-2110954_1280.jpg?updatedAt=1754923222649" },
  { id: "design-show", name: "Invitation Design Show", date: "May 20, 2025", img: "https://ik.imagekit.io/umm198/wedding-invitation-3395557_1280.jpg?updatedAt=1754923355094" },
  { id: "luxury-weddings", name: "Luxury Weddings Showcase", date: "June 10, 2025", img: "https://ik.imagekit.io/umm198/wedding-1854074_1280.jpg?updatedAt=1754923506580" },
];


export default function EventList() {
  return (
    <section id="events" className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Upcoming Events</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {events.map((event) => (
          <Link key={event.id} href={`/events/${event.id}`}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transform hover:scale-105 transition cursor-pointer">
              <img src={event.img} alt={event.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{event.name}</h3>
                <p className="text-indigo-600">{event.date}</p>
              </div>
              
            </div>
            
          </Link>
          
        ))}
        
      </div>
    </section>
  )
}
