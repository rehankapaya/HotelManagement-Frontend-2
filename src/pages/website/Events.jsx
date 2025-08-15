import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Events() {
  const [expos, setExpos] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/expo")
      .then((response) => {
        if (response.data.status) {
          setExpos(response.data.data);
        }
      })
      .catch((error) => console.error("Error fetching expos: ", error));
  }, []);

  const LocationIcon = () => (
    <svg className="w-5 h-5 inline-block mr-1 text-[#d5a351]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M12 21c4-4 7-9 7-13a7 7 0 1 0-14 0c0 4 3 9 7 13z" />
      <circle cx={12} cy={8} r={3} />
    </svg>
  );

  const CalendarIcon = () => (
    <svg className="w-5 h-5 inline-block mr-1 text-[#d5a351]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x={3} y={4} width={18} height={18} rx={2} ry={2} />
      <line x1={16} y1={2} x2={16} y2={6} />
      <line x1={8} y1={2} x2={8} y2={6} />
      <line x1={3} y1={10} x2={21} y2={10} />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-5 h-5 inline-block mr-1 text-[#d5a351]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx={12} cy={12} r={10} />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );

  const scrollToEvents = () => {
    const el = document.getElementById("events-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
       {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-[80vh] flex items-center">
        <div className="px-4 mx-auto max-w-screen-xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight leading-tight text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
          Discover unforgettable event experiences
          </h1>
          <p className="mb-8 text-lg font-medium text-gray-600 lg:text-xl sm:px-12 xl:px-44 dark:text-gray-400">
           Find the perfect expo, conference, or event that matches your interests and passions.
            </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
           <button
            onClick={scrollToEvents}
            className="bg-[#d5a351] hover:bg-[#e88c0e] text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Explore Events
          </button>
          </div>
        </div>
      </section>

     

      {/* Events Section */}
      <section
        id="events-section"
        className="bg-gray-50 min-h-screen flex flex-col items-center py-20 px-6"
      >
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto animate-fadeIn delay-200">
          {expos.map((x, index) => (
            <div
              key={index}
              className={`rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${
                index === 1 ? "bg-[#d5a351]" : "bg-[#1E293B]"
              }`}
            >
              {x.imgUrl && (
                <img
                  src={x.imgUrl}
                  alt={x.title}
                  className="h-48 w-full object-cover"
                />
              )}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-semibold mb-2 text-white">
                    {x.title}
                  </h2>
                  <p className="text-white text-sm mb-4 opacity-90">
                    {x.description.length > 120
                      ? `${x.description.slice(0, 120)}...`
                      : x.description}
                  </p>

                  <div className="text-white text-sm space-y-1 mb-4 opacity-90">
                    <p><LocationIcon /> {x.location}</p>
                    <p><CalendarIcon /> {new Date(x.date).toLocaleDateString()}</p>
                    <p><ClockIcon /> {x.time}</p>
                  </div>
                </div>

                {/* Show Details Button */}
                <Link
                  to={`/events/${x._id}`}
                  className={`mt-4 font-semibold px-5 py-2.5 rounded-full transition duration-300 text-center shadow-lg ${
                    index === 1
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-[#d5a351] text-white hover:bg-[#e88c0e]"
                  }`}
                >
                  Show Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fade-in animation */}
      <style>{`
        .animate-fadeIn {
          opacity: 0;
          animation: fadeIn 1s ease forwards;
        }
        .animate-fadeIn.delay-200 {
          animation-delay: 0.2s;
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
