import Image from '@imagekit/next';

const categories = [
  { title: "Products", img: "https://ik.imagekit.io/umm198/wedding.jpg?updatedAt=1755029664843" },
  { title: "Events", img: "https://ik.imagekit.io/umm198/speaker-9391455_1280.webp?updatedAt=1755029535017" },
  { title: "Tickets", img: "https://ik.imagekit.io/umm198/entry-ticket-163575_1280.webp?updatedAt=1755029844472" },
  { title: "Meetup", img: "https://ik.imagekit.io/umm198/anniversary.jpg?updatedAt=1755029666848" },
];

export default function CategoryList() {
  return (
    <section id="categories" className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">Categories</h2>
      <div className="container mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <div 
            key={idx} 
            className="bg-white rounded-lg overflow-hidden shadow-md transform hover:scale-105 transition"
          >
            <img src={cat.img} alt={cat.title} className="w-full h-48 object-cover" />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">{cat.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
