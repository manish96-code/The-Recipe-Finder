import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-orange-500 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        
        <a href="/" className="text-2xl font-bold tracking-wide hover:text-yellow-200">
          🍳 Recipe Finder
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          <a href="/" className="hover:text-yellow-200 transition">Home</a>
          <a href="/favorites" className="hover:text-yellow-200 transition">Favorites ❤️</a>
          <a href="/about" className="hover:text-yellow-200 transition">About</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-orange-400 flex flex-col space-y-2 px-4 pb-4">
          <a href="/" className="block py-1 hover:text-yellow-200">Home</a>
          <a href="/favorites" className="block py-1 hover:text-yellow-200">Favorites ❤️</a>
          <a href="/about" className="block py-1 hover:text-yellow-200">About</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
