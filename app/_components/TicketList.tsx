import Link from "next/link"

const tickets = [
  { id: "vip-wedding-expo", name: "VIP Wedding Expo Ticket", price: "$50", img: "https://ik.imagekit.io/umm198/expo-4181112_1280.jpg?updatedAt=1754995515025" },
  { id: "craft-fair-pass", name: "Craft Fair Entry", price: "$10", img: "https://ik.imagekit.io/umm198/fair.jpg?updatedAt=1754995674677" },
  { id: "design-show-pass", name: "Design Show Access", price: "$25", img: "https://ik.imagekit.io/umm198/design.jpg?updatedAt=1754995830520" },
  { id: "luxury-wedding-pass", name: "Luxury Wedding VIP", price: "$75", img: "https://ik.imagekit.io/umm198/luxury.jpg?updatedAt=1754995971741" },
];

export default function TicketList() {
  return (
    <section id="tickets" className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Buy Tickets</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {tickets.map((ticket) => (
          <Link key={ticket.id} href={`/tickets/${ticket.id}`}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transform hover:scale-105 transition cursor-pointer">
              <img src={ticket.img} alt={ticket.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{ticket.name}</h3>
                <p className="text-indigo-600">{ticket.price}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
