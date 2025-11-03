import React from "react";
import SearchBar from "./SearchBar";

const Hero = () => {
  return (
    <section className="bg-orange-50 py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Discover Delicious <span className="text-orange-500">Recipes</span> Instantly 🍳
          </h1>
          <p className="text-gray-600 mb-6">
            Search thousands of recipes from around the world. Find your next favorite dish and start cooking today!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
            <SearchBar/>
            {/* <input
              type="search"
              placeholder="Search for a dish (e.g. pasta)"
              className="w-full sm:w-80 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition">
              🔍 Search
            </button> */}
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5900/5900836.png"
            alt="Cooking illustration"
            className="w-72 md:w-96 animate-bounce-slow"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
