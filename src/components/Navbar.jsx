import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiMapPin,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/restaurants", label: "Restaurants" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-[var(--color-primary)]" : "text-gray-600 hover:text-gray-900"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🍽️</span>
            <span className="text-lg font-extrabold text-gray-900 hidden sm:block">
              Tasty<span className="text-[var(--color-primary)]">Go</span>
            </span>
          </Link>

          {/* Location selector - desktop */}
          <button className="hidden md:flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 shrink-0">
            <FiMapPin className="text-[var(--color-primary)]" />
            <span className="font-medium">Hyderabad</span>
            <FiChevronDown className="text-xs" />
          </button>

          {/* Nav links - desktop */}
          <nav className="hidden lg:flex items-center gap-6 mx-4">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex-1" />

          {/* Cart & mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative flex items-center gap-2 btn-outline !px-4 !py-2"
            >
              <FiShoppingCart />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-primary)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              className="lg:hidden text-gray-700 text-2xl"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <div className="flex items-center gap-1 text-sm text-gray-600 pb-2 border-b border-gray-100">
            <FiMapPin className="text-[var(--color-primary)]" />
            <span className="font-medium">Hyderabad, India</span>
          </div>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-2 text-sm font-medium ${
                  isActive ? "text-[var(--color-primary)]" : "text-gray-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
