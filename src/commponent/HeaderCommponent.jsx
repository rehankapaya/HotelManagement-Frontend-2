import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import logo from "../assets/Logos/side-logo.png";
import icon from "../assets/Logos/icon.png";
import { UserContext } from "../context/UserContext";


export default function Navbar() {
  const { user, LogoutUser } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <nav className="bg-gray-900 border-b border-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between ">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-3">
            <img src={icon} alt="icon" className="h-20 block md:hidden" />
            <img src={logo} alt="icon" className="h-24 hidden md:block" />
          </Link>
        </div>

        {/* Centered Menu */}
        <div className="hidden md:flex flex-1 justify-center">
          <ul className="flex space-x-6 text-sm font-medium text-[#fff]">
            <li>
             <Link to="/" className="hover:text-[#d5a351] transition">
                                       Home
                                     </Link>
                                   </li>
                                   <li>
                                     <Link to="/about" className="hover:text-[#d5a351] transition">
                                       About Us
                                     </Link>
                                   </li>
                                   <li>
                                     <Link to="/events" className="hover:text-[#d5a351] transition cursor-pointer">
                                       Events
                                     </Link>
                                   </li>
                                    <li>
                                     <Link to="/exhibitors" className="hover:text-[#d5a351] transition cursor-pointer">
                                      Exhibitors
                                     </Link>
                                   </li>
                                   <li>
                                     <Link to="/contact" className="hover:text-[#d5a351] transition">
                                       Contact Us
                                     </Link>
                                   </li>
                                   </ul>
        </div>

        {/* Login / Logout Button */}
        <div className="hidden md:block">
          {user ? (
            <button
              onClick={LogoutUser}
              className="text-white bg-red-600 hover:bg-red-700 font-semibold rounded-lg text-sm px-4 py-2 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="text-white bg-[#d5a351] hover:bg-[#b3620b] font-semibold rounded-lg text-sm px-4 py-2 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#d5a351] p-2 rounded-lg hover:bg-gray-700"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-gray-800 p-4 md:hidden space-y-2 text-white">
          <Link to="/" className="block text-[#d5a351]">
            Home
          </Link>
          <Link to="/about" className="block">
            About Us
          </Link>
          <Link to="/events" className="block">
            Events
          </Link>
          <Link to="/exhibitor" className="block">
            Exhibitor
          </Link>
          <Link to="/schedule" className="block">
            Event Schedule
          </Link>
          <Link to="/feedback" className="block">
            Feedback
          </Link>
          <Link to="/contact" className="block">
            Contact Us
          </Link>

          {user ? (
            <button
              onClick={LogoutUser}
              className="block w-full mt-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold py-2"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="block w-full mt-2 bg-[#d5a351]  rounded-lg text-white font-semibold py-2"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
