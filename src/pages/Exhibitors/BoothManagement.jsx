import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function BoothManagement() {
  const [boothAssignments, setBoothAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const totalBooths = 10;

  useEffect(() => {
    const fetchBooths = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:3000/api/booths');
        if (res.data.status) {
          setBoothAssignments(res.data.data);
        } else {
          setError('Failed to load booth assignments.');
        }
      } catch (err) {
        setError('Error fetching booth assignments.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooths();
  }, []);

  const assignedBooths = boothAssignments.map(b => b.booth);
  const availableBooths = Array.from({ length: totalBooths }, (_, i) => i + 1).filter(
    booth => !assignedBooths.includes(booth)
  );

  const handleReassign = async (id, newBooth, inputRef) => {
    const boothNumber = Number(newBooth);
    if (
      !newBooth ||
      boothNumber < 1 ||
      boothNumber > totalBooths ||
      assignedBooths.includes(boothNumber)
    ) {
      toast.error("Invalid or already assigned booth.");
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/api/booths/reassign', {
        id,
        newBooth: boothNumber,
      });

      if (res.status === 200 && res.data.status) {
        toast.success("Booth reassigned successfully!");
        // Update local state to reflect reassignment
        setBoothAssignments((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, booth: boothNumber } : item
          )
        );
        if (inputRef) inputRef.value = '';
      } else {
        toast.error("Failed to reassign booth.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred during reassignment.");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-900 text-yellow-300">
      <h2 className="text-3xl font-bold text-yellow-400 mb-8 text-center">
        Booth Management
      </h2>

      {loading ? (
        <p className="text-center text-yellow-500">Loading booth assignments...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          {/* Booth Summary */}
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-4 bg-gray-800 rounded shadow text-center">
              <h4 className="text-lg font-semibold mb-2">Total Booths</h4>
              <p className="text-yellow-400 text-2xl">{totalBooths}</p>
            </div>
            <div className="p-4 bg-green-900 rounded shadow text-center">
              <h4 className="text-lg font-semibold mb-2">Assigned Booths</h4>
              <p className="text-green-400 text-2xl">{assignedBooths.length}</p>
            </div>
            <div className="p-4 bg-yellow-900 rounded shadow text-center">
              <h4 className="text-lg font-semibold mb-2">Available Booths</h4>
              <p>{availableBooths.join(', ') || "None"}</p>
            </div>
          </div>

          {/* Assignment Table */}
          <div className="overflow-x-auto max-w-5xl mx-auto rounded-lg border border-yellow-700 shadow-lg">
            <table className="min-w-full bg-gray-800 rounded-lg">
              <thead>
                <tr className="bg-yellow-500 text-gray-900">
                  <th className="py-3 px-6 text-left">Exhibitor</th>
                  <th className="py-3 px-6 text-left">Current Booth</th>
                  <th className="py-3 px-6 text-left">Reassign Booth</th>
                </tr>
              </thead>
              <tbody>
                {boothAssignments.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center py-6 text-yellow-500">
                      No booth assignments found.
                    </td>
                  </tr>
                )}
                {boothAssignments.map((item) => {
                  let inputRef = null;
                  return (
                    <tr
                      key={item.id}
                      className="border-t border-yellow-700 hover:bg-yellow-900 transition"
                    >
                      <td className="py-3 px-6">{item.exhibitor}</td>
                      <td className="py-3 px-6">{item.booth}</td>
                      <td className="py-3 px-6">
                        <input
                          type="number"
                          min="1"
                          max={totalBooths}
                          placeholder="New Booth"
                          className="border border-yellow-500 bg-gray-900 text-yellow-300 px-3 py-1 rounded w-24 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                          ref={(el) => (inputRef = el)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleReassign(item.id, e.target.value, inputRef);
                            }
                          }}
                        />
                        <span className="text-xs text-yellow-400 ml-2">(Press Enter to Save)</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
