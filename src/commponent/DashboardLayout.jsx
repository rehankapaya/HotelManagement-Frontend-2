import React, { useContext, useState, useEffect } from "react";
import shahzaib from "../assets/shahzaib.jpg";
import logo from "../assets/Logos/side-logo.png";
import icon from "../assets/Logos/icon.png";
import {
  ChevronDown,
  Menu,
  LogOut,
  BarChart2,
  Users,
  Calendar,
  Clock,
  X,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { UserContext } from "../context/UserContext";
export default function DashboardLayout() {
  const { LogoutUser, user } = useContext(UserContext);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [eventOpen, setEventOpen] = useState(false);
  const [exhibitorOpen, setExhibitorOpen] = useState(false);

  const location = useLocation();

  const isActive = (path) => location.pathname.includes(path);

  const isExhibitor = user?.role === "exhibitor";

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-screen  text-gray-100 overflow-hidden">
      {/* Sidebar Overlay for mobile when open */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`bg-gray-800 shadow-lg fixed top-0 left-0 bottom-0 z-30
          transform transition-transform duration-300 ease-in-out
          w-64
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:fixed
        `}
      >
        <div className="max-w-screen-xl mx-auto flex items-center justify-between ">
                {/* Logo */}
                <div className="flex items-center justify-between  ">
                  <Link to="/dashboard" className="flex items-center gap-2">
                    <img src={icon} alt="icon" className="h-20 block md:hidden" />
                    <img src={logo} alt="icon" className="h-20 hidden md:block" />
                  </Link>
                  <button
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="text-[#d5a351] hover:text-[#d5a351] md:hidden focus:outline-none"
          >
            <X size={24} />
          </button>
                </div>
        
</div>
        <nav className="flex-1 p-2 space-y-1 text-sm select-none overflow-y-auto">
          {isExhibitor ? (
            <>
              <Link
                to="requestexpo"
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  isActive("/requestexpo")
                    ? "bg-[#d5a351] text-gray-900 font-semibold"
                    : "hover:bg-[#d5a351] hover:text-gray-100"
                }`}
                title="Register Expo"
                onClick={() => setSidebarOpen(false)}
              >
                <Users size={18} />
                Register Expo
              </Link> 
            
              <Link
                to="contact-exhibitors"
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  isActive("/contact-exhibitors")
                    ? "bg-[#d5a351] text-gray-900 font-semibold"
                    : "hover:bg-[#d5a351] hover:text-gray-100"
                }`}
                title="Contact Exhibitors"
                onClick={() => setSidebarOpen(false)}
              >
                <Users size={18} />
                Contact Exhibitors
              </Link>
              
            </>
          ) : (
            <>
              {/* Event Management */}
              <div>
                <button
                  onClick={() => setEventOpen(!eventOpen)}
                  className="flex items-center justify-between w-full px-4 py-2 rounded-lg hover:bg-[#d5a351] hover:text-gray-900 transition-colors duration-200 focus:outline-none"
                >
                  <span className="flex items-center gap-2">
                    <Calendar size={18} />
                    Event Management
                  </span>
                  <ChevronDown
                    size={18}
                    className={`transform transition-transform duration-300 ${
                      eventOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {eventOpen && (
                  <div className="ml-6 mt-1 space-y-1 text-[#d5a351] text-sm select-text">
                    <Link
                      to="create-event"
                      className="block hover:text-[#d5a351] transition-colors duration-200"
                      onClick={() => setSidebarOpen(false)}
                    >
                      ➤ Create Event
                    </Link>
                    <Link
                      to="show-event"
                      className="block hover:text-[#d5a351] transition-colors duration-200"
                      onClick={() => setSidebarOpen(false)}
                    >
                      ➤ Show Event
                    </Link>
                  </div>
                )}
              </div>

              {/* Exhibitor Management */}
              <div>
                <button
                  onClick={() => setExhibitorOpen(!exhibitorOpen)}
                  className="flex items-center justify-between w-full px-4 py-2 rounded-lg hover:bg-[#d5a351] hover:text-gray-900 transition-colors duration-200 focus:outline-none"
                >
                  <span className="flex items-center gap-2">
                    <Users size={18} />
                    Exhibitor Management
                  </span>
                  <ChevronDown
                    size={18}
                    className={`transform transition-transform duration-300 ${
                      exhibitorOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {exhibitorOpen && (
                  <div className="ml-6 mt-1 space-y-1 text-[#d5a351] text-sm select-text">
                    <Link
                      to="exhibitor-requests"
                      className="block hover:text-[#d5a351] transition-colors duration-200"
                      onClick={() => setSidebarOpen(false)}
                    >
                      ➤ Exhibitor Requests
                    </Link>
                    <Link
                      to="contact-exhibitors"
                      className="block hover:text-[#d5a351] transition-colors duration-200"
                      onClick={() => setSidebarOpen(false)}
                    >
                      ➤ Contact Exhibitors
                    </Link>
                   
                  </div>
                )}
              </div>

              {/* Schedule Management */}
              <Link
                to="create-schedule"
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  isActive("/create-schedule")
                    ? "bg-[#d5a351] text-gray-900 font-semibold"
                    : "hover:bg-[#d5a351] hover:text-gray-100"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Clock size={18} />
                Schedule Event
              </Link>

              {/* User Management */}
              <Link
                to="users"
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  isActive("/users")
                    ? "bg-[#d5a351] text-gray-900 font-semibold"
                    : "hover:bg-[#d5a351] hover:text-gray-100"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Users size={18} />
                User Management
              </Link>

              {/* Analytics */}
              <Link
                to="analytics"
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  isActive("/analytics")
                    ? "bg-[#d5a351] text-gray-900 font-semibold"
                    : "hover:bg-[#d5a351] hover:text-gray-100"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <BarChart2 size={18} />
                Analytics & Reports
              </Link>
            </>
          )}

          {/* Chat link visible to ALL roles */}
          <Link
            to="chat"
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 ${
              isActive("/chat")
                ? "bg-[#d5a351] text-gray-900 font-semibold"
                : "hover:bg-[#d5a351] hover:text-gray-100"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <Users size={18} />
            Chat
          </Link>

          {/* Logout */}
          <Link
            to="/login"
            onClick={LogoutUser}
            className="flex items-center gap-3 px-4 py-2 mt-4 text-red-500 hover:bg-red-700 hover:text-red-100 rounded-lg transition-colors duration-200 font-semibold"
          >
            <LogOut size={18} />
            Logout
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden ml-0 md:ml-64 min-w-0">
        {/* Top Navbar */}
        <header className="bg-gray-800 shadow-sm border-b border-gray-700 p-4 flex items-center justify-between md:justify-end">
          {/* Mobile hamburger */}
          <button
            aria-label="Open sidebar"
            className="text-[#d5a351] hover:text-[#d5a351] md:hidden focus:outline-none"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-3 select-none">
            <span className="text-sm text-[#d5a351] font-medium">
              Welcome, {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
            <img
              src={shahzaib}
              alt="user"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        {/* Routed Page Content */}
        <main className="p-6 overflow-y-auto h-full text-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
