import Image from '@imagekit/next';

const categories = [
  { title: "Products", img: "/images/category-1.jpg" },
  { title: "Events", img: "/images/category-2.webp" },
  { title: "Tickets", img: "/images/category-3.webp" },
  { title: "Meetup", img: "/images/category-4.webp" },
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
