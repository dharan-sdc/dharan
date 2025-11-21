import { useState } from "react";
import { Link } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Experience", to: "experience" },
    { name: "Certificates", to: "certificates" },
    { name: "Projects", to: "projects" },
    { name: "Blog", to: "blog" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo + Title (Clickable to Home) */}
        <Link
          to="hero"
          smooth={true}
          duration={500}
          offset={-70}
          className="flex items-center space-x-3 cursor-pointer"
        >
          <FaUserCircle className="text-blue-600 text-5xl" />

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Thulasidharan <span className="text-blue-600">Portfolio</span>
            </h1>
            <p className="text-sm text-gray-600 -mt-1">
              Software Developer Engineer • sdcsynix
            </p>
          </div>
        </Link>


        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-70}
              className="cursor-pointer text-gray-700 hover:text-blue-600 font-medium"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden bg-white shadow-lg py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-70}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-gray-700 hover:bg-gray-100"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
