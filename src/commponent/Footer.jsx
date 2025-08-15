import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logos/logo.png";
import { MapPin, Phone, Mail } from "lucide-react";
import axios from "axios";

export default function Footer() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await axios.get("http://localhost:3000/api/expo"); // your API endpoint for all events
        if (res.data.status) {
          setEvents(res.data.data);
        } else {
          setEvents([]);
        }
      } catch (error) {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-screen-xl mx-auto px-4 flex flex-wrap gap-y-8">
        {/* Column 1: Logo + Text */}
        <div className="w-full md:w-[35%] pr-6">
          <img src={logo} alt="EventSphere Logo" className="h-30 mb-3" />
          <p className="text-sm leading-relaxed">
            EventSphere is a powerful event management platform that simplifies planning and organizing events from start to finish.
          </p>
        </div>

        {/* Column 2: Main Menu */}
        <div className="w-full md:w-[20%]">
          <h4 className="text-[#d5a351] font-semibold mb-3">Main Menu</h4>
          <ul className="space-y-2 text-sm">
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

        {/* Column 3: Our Events - dynamic */}
        <div className="w-full md:w-[20%]">
          <h4 className="text-[#d5a351] font-semibold mb-3 ">Our Events</h4>
          {loading ? (
            <p className="text-sm text-gray-400">Loading events...</p>
          ) : (
            <ul className="space-y-2 text-sm max-h-48 overflow-y-auto">
              {events.length === 0 ? (
                <li>No events found</li>
              ) : (
                events.slice(0, 5).map((event) => (
                  <li key={event._id}>
                    <Link
                      to={`/events/${event.slug || event._id}`} // assuming you have slug or fallback to id
                      className="hover:text-[#d5a351]"
                    >
                      {event.title}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        {/* Column 4: Contact Info */}
        <div className="w-full md:w-[20%]">
          <h4 className="text-[#d5a351] font-semibold mb-3">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
      <MapPin size={20} />
      <span> Main Shahra-e-Faisal, near Lal Kothi (house)</span>
    </li>
    <li className="flex items-start gap-2 hover:text-[#d5a351]">
      <Phone size={16} />
      <a
        href="https://wa.me/923463158262"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline hover:text-[#d5a351]"
      >
        +92 346 3158 262
      </a>
    </li>
    <li className="flex items-start gap-2 hover:text-[#d5a351]">
      <Mail size={16} />
      <a
        href="mailto:info@eventsphere.com"
        className="hover:underline hover:text-[#d5a351]"
      >
        info@eventsphere.com
      </a>
    </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} EventSphere™. All Rights Reserved.
      </div>
    </footer>
  );
}
