import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#1E1E2F] h-16  top-0 z-10 shadow-md">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto px-4 h-full">
        <div className="text-black text-lg font-bold">
          <NavLink to="/" exact activeClassName="text-gray-300">
            <h1 className="text-4xl font-bold text-gray-800">
              Elite<span className="text-black">Car</span>
              <span className="text-sm font-normal">Rental</span>
            </h1>
          </NavLink>
        </div>
        <button
          className="text-black md:hidden focus:outline-none"
          onClick={() => setMenuOpen(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>

        <div className="hidden md:flex gap-8 text-center text-black text-[1.2rem]">
          <NavLink
            to="/"
            exact
            activeClassName="text-gray-300"
            className="hover:text-gray-300"
          >
            Home
          </NavLink>
          <NavLink
            to="/contactUs"
            activeClassName="text-gray-300"
            className="hover:text-gray-300"
          >
            Contact
          </NavLink>
          <NavLink
            to="/dashboard"
            activeClassName="text-gray-300"
            className="hover:text-gray-300"
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/admin"
            activeClassName="text-gray-300"
            className="hover:text-gray-300"
          >
            Admin
          </NavLink>
          <NavLink
            to="/login-register"
            className="bg-yellow-400 text-blue-900 font-semibold py-1 px-4 rounded-md hover:bg-yellow-500 transition duration-300"
          >
            Login / Register
          </NavLink>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20">
            <div className="absolute top-16 right-6 w-72 h-64 bg-white rounded-lg p-6 shadow-lg flex flex-col gap-8 ">
              {/* Close Button inside Card */}
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Menu Links */}
              <NavLink
                to="/"
                exact
                activeClassName="text-gray-900"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 text-lg hover:text-gray-900"
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                activeClassName="text-gray-900"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 text-lg hover:text-gray-900"
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                activeClassName="text-gray-900"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 text-lg hover:text-gray-900"
              >
                Contact
              </NavLink>
              <NavLink
                to="/dashboard"
                activeClassName="text-gray-900"
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 text-lg hover:text-gray-900"
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/login@register"
                activeClassName="text-gray-300"
                className="hover:text-gray-300"
              >
                login/register
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
