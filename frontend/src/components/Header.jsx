import React from "react";
import '../index.css';

function Header() {
  return (
    <header className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">

      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600 tracking-wide cursor-pointer">
        SMP
      </div>

      {/* Navigation */}
      <nav className="hidden md:block">
        <ul className="flex items-center gap-8">
          <li>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 font-medium transition duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 font-medium transition duration-300"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 font-medium transition duration-300"
            >
              Services
            </a>
          </li>
        </ul>
      </nav>

      {/* Profile Section */}
      <div>
        <ul className="flex items-center gap-6">
          <li>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 font-medium transition duration-300"
            >
              Profile
            </a>
          </li>
          <li>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

    </header>
  );
}

export default Header;
