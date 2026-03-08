import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">
          Private Portfolio
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Solutions
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Services
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Pricing
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600">
            Resources
          </a>
        </nav>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </header>
  );
};

export default Header;
