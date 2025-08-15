import React, { useState, useEffect } from "react";

export default function AttendeeExhibitors() {
  const [exhibitors, setExhibitors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredExhibitors, setFilteredExhibitors] = useState([]);

  // Dummy exhibitor data
  useEffect(() => {
    const dummyExhibitors = [
      { id: 1, name: "Tech Solutions", category: "Technology", booth: 1, contact: "tech@solutions.com" },
      { id: 2, name: "Innovative Startups", category: "Startups", booth: 5, contact: "startup@innovate.com" },
      { id: 3, name: "Green Energy Corp", category: "Energy", booth: 3, contact: "green@energy.com" },
      { id: 4, name: "Smart Home Inc.", category: "Home Automation", booth: 7, contact: "smart@home.com" },
      { id: 5, name: "HealthTech", category: "Healthcare", booth: 2, contact: "health@tech.com" },
    ];
    setExhibitors(dummyExhibitors);
    setFilteredExhibitors(dummyExhibitors);
  }, []);

  // Filter exhibitors by search term
  useEffect(() => {
    const filtered = exhibitors.filter((exhibitor) =>
      exhibitor.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredExhibitors(filtered);
    console.log("Filtered Exhibitors:", filtered);
  }, [searchTerm, exhibitors]);

  // When user clicks exhibitor, log details
  const handleExhibitorClick = (exhibitor) => {
    console.log("Exhibitor selected:", exhibitor);
    alert(`Contact Info:\n${exhibitor.name}\nEmail: ${exhibitor.contact}\nBooth: ${exhibitor.booth}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Exhibitor Directory</h2>

      <input
        type="text"
        placeholder="Search exhibitors by name..."
        className="w-full p-3 mb-6 border rounded"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="bg-white rounded shadow p-4">
        {filteredExhibitors.length === 0 ? (
          <p className="text-center text-gray-500">No exhibitors found.</p>
        ) : (
          <ul>
            {filteredExhibitors.map((exhibitor) => (
              <li
                key={exhibitor.id}
                onClick={() => handleExhibitorClick(exhibitor)}
                className="p-3 border-b cursor-pointer hover:bg-blue-50 rounded"
              >
                <h3 className="font-semibold">{exhibitor.name}</h3>
                <p className="text-sm text-gray-600">{exhibitor.category} — Booth #{exhibitor.booth}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
