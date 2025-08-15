import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function AttendeeSchedule() {
  // Sample sessions data
  const sessions = [
    { id: 1, title: "Opening Keynote", time: "10:00 AM - 11:00 AM" },
    { id: 2, title: "React Workshop", time: "11:15 AM - 12:15 PM" },
    { id: 3, title: "Networking Lunch", time: "12:15 PM - 1:15 PM" },
    { id: 4, title: "Expo Floor Tour", time: "1:30 PM - 2:30 PM" },
    { id: 5, title: "Closing Panel", time: "3:00 PM - 4:00 PM" },
  ];

  const [selectedSessions, setSelectedSessions] = useState([]);

  const handleToggleSession = (sessionId) => {
    if (selectedSessions.includes(sessionId)) {
      setSelectedSessions(selectedSessions.filter(id => id !== sessionId));
    } else {
      setSelectedSessions([...selectedSessions, sessionId]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedSessions.length === 0) {
      toast.error("Please select at least one session.");
      return;
    }
    // Log selected sessions to console
    console.log("Selected sessions:", selectedSessions);
    toast.success("Schedule submitted!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Attendee Schedule Registration</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
        <ul className="space-y-4">
          {sessions.map(session => (
            <li key={session.id} className="flex items-center">
              <input
                type="checkbox"
                id={`session-${session.id}`}
                checked={selectedSessions.includes(session.id)}
                onChange={() => handleToggleSession(session.id)}
                className="mr-3"
              />
              <label htmlFor={`session-${session.id}`} className="cursor-pointer">
                <span className="font-semibold">{session.title}</span> <br />
                <span className="text-sm text-gray-600">{session.time}</span>
              </label>
            </li>
          ))}
        </ul>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit Schedule
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
