import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    ticketType: "general",
  });

  const [attendees, setAttendees] = useState([]);

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email) {
    toast.error("Please fill in all fields.");
    return;
  }

  console.log("Registered attendee:", formData); // ✅ Logs to console

  setAttendees([...attendees, formData]);
  toast.success("Registration successful!");
  setFormData({ name: "", email: "", ticketType: "general" });
};
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Attendee Registration</h2>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md max-w-md mx-auto mb-10 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 px-3 py-2 rounded"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 px-3 py-2 rounded"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Ticket Type</label>
          <select
            name="ticketType"
            value={formData.ticketType}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 px-3 py-2 rounded"
          >
            <option value="general">General</option>
            <option value="vip">VIP</option>
            <option value="student">Student</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>

      {/* Attendee List */}
      {attendees.length > 0 && (
        <div className="max-w-2xl mx-auto bg-white rounded shadow p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Registered Attendees</h3>
          <ul className="space-y-2">
            {attendees.map((att, index) => (
              <li key={index} className="border-b pb-2">
                <p><strong>Name:</strong> {att.name}</p>
                <p><strong>Email:</strong> {att.email}</p>
                <p><strong>Ticket:</strong> {att.ticketType}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
