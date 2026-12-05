import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="w-full h-[100px] bg-primary px-6 flex items-center justify-between ">
            {/* Left: Logo */}
            <Link to="/">
                <img src={logo} alt="Logo" className="w-[200px] lg:w-[250px]" />
            </Link>

            {/* Center: Grouped Navigation Links */}
            <nav className="flex items-center gap-8">
                <Link to="/make-appointments" className="text-white text-xl font-bold hover:opacity-80">
                    Make Appointments
                </Link>
                <Link to="/my-appointments" className="text-white text-xl font-bold hover:opacity-80">
                    My Appointments
                </Link>
            </nav>

            {/* Right: Login Button (ml-auto removed) */}
            <Link to="/login">
                <button className="bg-secondary text-[20px] text-white px-4 py-2 rounded-2xl hover:bg-accent transition duration-300">
                    Login
                </button>
            </Link>
        </header>
    );
}
