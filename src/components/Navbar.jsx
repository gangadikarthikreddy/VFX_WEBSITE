import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-cyan-400 font-semibold"
      : "text-white hover:text-cyan-400 transition";

  return (
    <nav
      className="
      fixed
      top-5
      left-1/2
      -translate-x-1/2
      z-50
      w-[95%]
      max-w-[1300px]
      rounded-full
      border
      border-white/10
      bg-black/40
      backdrop-blur-xl
      shadow-[0_0_30px_rgba(0,212,255,0.08)]
      "
    >
      <div className="flex items-center justify-between px-6 lg:px-8 py-4">
        {/* Logo */}
        <Link to="/">
          <h2 className="font-bold text-2xl cursor-pointer">
            <span className="text-blue-500">VFX</span>
            <span className="text-white"> STUDIO</span>
          </h2>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-12 items-center">
          <li>
            <NavLink to="/" className={navClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/work" className={navClass}>
              Work
            </NavLink>
          </li>

          <li>
            <NavLink to="/services" className={navClass}>
              Services
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
          </li>
             

          <li>
            <NavLink to="/contact" className={navClass}>
              Contact
            </NavLink>
          </li>
             
        </ul>

        {/* Desktop Button */}
        <button
          className="
          hidden lg:block
          bg-gradient-to-r
          from-blue-500
          to-purple-600
          px-8
          py-3
          rounded-full
          text-white
          font-medium
          hover:scale-105
          transition
          "
        >
          Start Project →
        </button>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="
          lg:hidden
          border-t
          border-white/10
          bg-black/95
          rounded-b-3xl
          px-6
          py-6
          "
        >
          <div className="flex flex-col gap-5">
            <NavLink
              to="/"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/work"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              Work
            </NavLink>

            <NavLink
              to="/services"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              Services
            </NavLink>

            <NavLink
              to="/about"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>
             

            <button
              className="
              mt-3
              bg-gradient-to-r
              from-blue-500
              to-purple-600
              py-3
              rounded-full
              text-white
              font-semibold
              "
            >
              Start Project →
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
