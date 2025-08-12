"use client";
import { Mail, Phone, MapPin, Linkedin, Twitter, Globe, Instagram } from "lucide-react";

export default function AuthorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg max-w-4xl w-full overflow-hidden">
        {/* Header Section */}
        <div className="bg-indigo-600 text-white p-8 flex flex-col md:flex-row items-center gap-6">
          <img
            src="/images/author.jpg"
            alt="Author Profile"
            className="w-32 h-32 rounded-full border-4 border-white shadow-md"
          />
          <div>
            <h1 className="text-3xl font-bold">Ashim Ahmad</h1>
            <p className="text-indigo-200">Full Stack Web Developer</p>
            <div className="flex gap-4 mt-3">
              <a href="https://instagram.com/aashim198" target="_blank" rel="noopener noreferrer">
              Aashim198
                <Instagram className="hover:text-indigo-300 transition" />
              </a>
              
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="space-y-4">
              <p className="flex items-center gap-3">
                <Phone className="text-indigo-600" /> +974 7741 8754
              </p>
              <p className="flex items-center gap-3">
                <Mail className="text-indigo-600" /> aashimkhn@gmail.com
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="text-indigo-600" /> Doha, Qatar
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">About the Author</h2>
            <p className="text-gray-600 leading-relaxed">
              As a full stack developer, I'm a technology Swiss Army knife, seamlessly bridging frontend and backend landscapes. I transform complex challenges into elegant digital solutions, crafting responsive interfaces and robust architectures. My expertise goes beyond coding—I'm a strategic problem solver who creates comprehensive web experiences, turning innovative technological visions into functional, impactful realities.
            </p>
          </div>
        </div>

        {/* Expertise Section */}
        <div className="bg-gray-50 border-t p-8">
          <h2 className="text-xl font-semibold mb-4">Areas of Expertise</h2>
          <div className="flex flex-wrap gap-3">
            {[
              "Google Ads",
              "Responsive Web Designs",
              "Data Analysis",
              "Full Stack Web Apps",
              "Publishing Strategy",
              "SEO Writing",
            ].map((skill, index) => (
              <span
                key={index}
                className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-medium hover:bg-indigo-200 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
