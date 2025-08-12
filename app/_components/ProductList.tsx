const products = [
  { name: "Elegant Rose Invite", price: "$15", img: "/images/card1.jpg" },
  { name: "Golden Glam Card", price: "$20", img: "/images/card2.jpg" },
  { name: "Minimalist Chic", price: "$12", img: "/images/card3.jpg" },
  { name: "Floral Paradise", price: "$18", img: "/images/card4.jpg" },
];

export default function ProductList() {
  return (
    <section id="products" className="py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((prod, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden ">
            <img src={prod.img} alt={prod.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{prod.name}</h3>
              <p className="text-indigo-600">{prod.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
