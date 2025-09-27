"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingCart } from "lucide-react";

export default function Home() {
  const [showSearch, setShowSearch] = useState(false);

  const sections = [
    { title: "🥞 Breakfast", path: "/breakfast", image: "/images/breakfast.png" },
    { title: "🥡 Chinese", path: "/chinese", image: "/images/chinese.png" },
    { title: "🍛 Lunch", path: "/lunch", image: "/images/lunch.png" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100 to-yellow-50 text-gray-900 flex flex-col items-start p-12 gap-10 relative">
      
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between mb-6">
        {/* Logo / Title */}
        <h1 className="text-6xl font-extrabold text-gray-800 drop-shadow-xl hover:text-yellow-600 transition-colors duration-300 cursor-pointer">
          🍴 Spice Hub
        </h1>

        {/* Right buttons */}
        <div className="flex items-center gap-4">
          {/* Search Section */}
          {showSearch && (
            <input
              type="text"
              placeholder="Search dishes..."
              className="w-96 px-6 py-3 border-2 border-gray-300 rounded-xl shadow-lg focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300 transition-all duration-300 bg-white/90 backdrop-blur-sm"
            />
          )}

          {/* Search Icon */}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="p-3 rounded-full bg-gray-200 hover:bg-yellow-200 hover:scale-110 transition-transform duration-300 shadow-lg"
            aria-label="Toggle search"
          >
            <Search className="w-6 h-6 text-gray-700 hover:text-gray-900" />
          </button>

          {/* Cart Icon */}
          <button
            className="p-3 rounded-full bg-gray-200 hover:bg-yellow-200 hover:scale-110 transition-transform duration-300 shadow-lg"
            aria-label="Cart"
          >
            <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-gray-900" />
          </button>
        </div>
      </div>

      {/* Sections Container: centered horizontally with gap */}
      <div className="flex justify-center gap-10 w-full">
        {sections.map((section) => (
          <div key={section.title} className="flex flex-col items-start gap-2 w-80">
            <div className="flex justify-end w-full">
              <Link href={section.path}>
                <button className="px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-yellow-500 hover:text-black font-semibold shadow-md transition-all duration-300 transform hover:-translate-y-1">
                  View All
                </button>
              </Link>
            </div>
            <Section title={section.title} image={section.image} />
          </div>
        ))}
      </div>
    </main>
  );
}

function Section({ title, image }) {
  return (
    <div className="relative w-80 h-64 rounded-3xl shadow-2xl overflow-hidden group hover:scale-105 transition-transform duration-300 cursor-pointer">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover rounded-3xl group-hover:brightness-110 transition-all duration-500"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300 rounded-3xl"></div>
      <h2 className="absolute bottom-6 left-6 text-3xl font-bold text-white drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300">
        {title}
      </h2>
    </div>
  );
}
