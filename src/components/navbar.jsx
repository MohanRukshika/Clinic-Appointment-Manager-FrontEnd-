import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo.webp";
import AccountMenu from "./accountMenu";

function AppointmentLinks() {
  const styles = "rounded-lg px-4 py-3 font-semibold text-white/90 hover:bg-white/10 hover:text-white aria-current:bg-white/15 lg:p-0 lg:text-lg lg:hover:bg-transparent lg:aria-current:bg-transparent";

  return (
    <>
      <NavLink to="/search-appointments" className={styles}>
        Make Appointments
      </NavLink>
      <NavLink to="/my-appointments" className={styles}>
        My Appointments
      </NavLink>
    </>
  );
}

function MobileMenu() {
  const menu = useRef(null);

  useEffect(() => {
    const element = menu.current;
    function closeOutside(event) {
      if (element.open && !element.contains(event.target)) element.open = false;
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <details
      ref={menu}
      name="header-menus"
      className="group ml-auto lg:hidden"
      onKeyDown={event => {
        if (event.key === "Escape" && menu.current.open) {
          menu.current.open = false;
          menu.current.querySelector("summary").focus();
        }
      }}
    >
      <summary
        aria-label="Appointment menu"
        className="grid size-11 cursor-pointer list-none place-items-center rounded-xl text-white hover:bg-white/10 group-open:bg-white/15 [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path className="group-open:hidden" d="M3 5h18M3 12h18M3 19h18" />
          <path className="hidden group-open:block" d="M5 5l14 14M19 5L5 19" />
        </svg>
      </summary>
      <nav aria-label="Appointments" className="absolute inset-x-0 top-full z-30 flex flex-col gap-1 border-t border-white/15 bg-primary p-3 shadow-lg">
        <AppointmentLinks />
      </nav>
    </details>
  );
}

export default function Navbar() {
  const { key } = useLocation();
  const token = localStorage.getItem("token");

  return (
    <header className="w-full bg-primary border-b border-white/10 shadow-md">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2">
        <Link to="/" className="min-w-0">
          <img src={logo} alt="Home" className="w-36 sm:w-44 lg:w-52 h-auto object-contain" />
        </Link>
        <nav aria-label="Appointments" className="hidden lg:flex items-center gap-8">
          <AppointmentLinks />
        </nav>
        <MobileMenu key={key} />
        <div className="shrink-0">
          {token ? <AccountMenu key={key} token={token} /> : (
            <Link to="/login" className="inline-block rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-base">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
