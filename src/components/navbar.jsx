import logo from "../assets/logo.webp";
import { Link, useLocation } from "react-router-dom";
import AccountMenu from "./accountMenu";

export default function Navbar() {
  const { key } = useLocation();
  const token = localStorage.getItem("token");

  return (
    <header className="w-full bg-primary border-b border-white/10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5 sm:py-0 sm:h-20 flex flex-wrap items-center justify-between gap-y-3">
        {/* Left: Logo */}
        <Link to="/" className="shrink-0 flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="w-36 sm:w-44 lg:w-52 h-auto object-contain"
          />
        </Link>

        <div className="order-2 md:order-3">
          {token ? <AccountMenu key={key} token={token} /> : (
            <Link to="/login" className="inline-block rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-base">
              Login
            </Link>
          )}
        </div>

        {/* Center: Grouped Navigation Links (wraps neatly underneath on small screens) */}
        <nav className="order-3 md:order-2 w-full md:w-auto flex items-center justify-center gap-6 sm:gap-8 pt-2.5 md:pt-0 border-t border-white/10 md:border-none">
          <Link
            to="/search-appointments"
            className="text-white/90 hover:text-white text-sm sm:text-base lg:text-lg font-semibold transition-colors"
          >
            Make Appointments
          </Link>
          <Link
            to="/my-appointments"
            className="text-white/90 hover:text-white text-sm sm:text-base lg:text-lg font-semibold transition-colors"
          >
            My Appointments
          </Link>
        </nav>
      </div>
    </header>
  );
}
