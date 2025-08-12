export default function Hero() {
  return (
    <section 
      className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white"
      style={{ backgroundImage: "url(https://ik.imagekit.io/umm198/simply-1188342_1280.webp?updatedAt=1755017251885)" }}
    >
      <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-bounce">
        Demo Full Stack Website
      </h2>
      <p className="text-lg md:text-2xl mb-8 animate-fadeIn text-center mx-auto p-4 md:p-6 lg:p-8">
  Highly motivated and detail-oriented Full Stack Developer with expertise in designing and developing scalable, efficient, and user-friendly web applications, seeking a challenging role to leverage my skills in [list relevant technologies] and drive business growth
</p>
      <a href="#products" className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg shadow-lg transition">
        Explore Now
      </a>
    </section>
  )
}
