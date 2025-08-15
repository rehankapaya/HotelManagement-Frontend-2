import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function RequestExpo() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/expo')
      .then(response => {
        if (response.data.message === "expo found") {
          setEvents(response.data.data);
        }
      })
      .catch(error => console.error("Error fetching data: ", error));
  }, []);

  const handleRegister = (eventId) => {
    navigate(`/dashboard/registerexpo/${eventId}`);
  };

  return (
    <div className="min-h-screen  p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-[#d5a351]">Upcoming Expos</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 shadow-lg rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-[#d5a351] text-black text-left">
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Location</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3 text-center">Booth</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr
                key={event._id}
                className="border-b border-gray-700 hover:bg-gray-700 transition"
              >
                <td className="px-6 py-4">
                  <img
                    src={event.imgUrl}
                    alt={event.title}
                    className="w-20 h-20 object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4 font-semibold text-[#d5a351]">{event.title}</td>
                <td className="px-6 py-4 text-[#d5a351]">{event.location}</td>
                <td className="px-6 py-4 text-[#d5a351]">{new Date(event.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-[#d5a351]">{event.description}</td>
                <td className="px-6 py-4 text-center text-[#d5a351]">{event.booth}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleRegister(event._id)}
                    className="bg-[#d5a351] text-gray-900 px-4 py-2 rounded hover:bg-[#d5a351] transition"
                  >
                    Register
                  </button>
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-6 text-[#d5a351]">
                  No expos found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
