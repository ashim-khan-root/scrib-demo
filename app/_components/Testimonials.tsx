const testimonials = [
  { quote: "The most beautiful wedding invitations I've ever seen. The quality was outstanding!", author: "Jessica L." },
  { quote: "So easy to customize and order. Our birthday invites were a huge hit with everyone.", author: "Michael B." },
  { quote: "Excellent customer service and fast shipping. I'll definitely be back for future events.", author: "Sarah P." },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              <p className="text-right font-bold text-indigo-600 mt-4">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;