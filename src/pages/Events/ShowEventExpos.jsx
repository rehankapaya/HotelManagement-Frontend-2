import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/expo');
      if (response.data.status) {
        setEvents(response.data.data);
      } else {
        toast.error('Failed to load events');
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      toast.error('Server error while fetching events');
    }
  };

  const handleDelete = async (index) => {
    const eventToDelete = events[index];
    // Assuming eventToDelete has an id or unique identifier property (e.g. eventToDelete.id)
    if (!eventToDelete.id) {
      toast.error("Can't delete event: no ID found");
      return;
    }

    try {
      // Send delete request to API
      const response = await axios.delete(`http://localhost:3000/api/expo/${eventToDelete.id}`);
      if (response.data.status) {
        // Remove from local state
        const updated = events.filter((_, i) => i !== index);
        setEvents(updated);
        // Update localStorage as well
        localStorage.setItem('events', JSON.stringify(updated));
        toast.success('Event deleted successfully');
      } else {
        toast.error('Failed to delete event: ' + response.data.message);
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Error deleting event');
    }
  };

  const startEditing = (index) => {
    setEditingIndex(index);
    setEditFormData(events[index]);
  };

  const cancelEditing = () => {
    setEditingIndex(null);
    setEditFormData({});
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = async () => {
    const eventToUpdate = editFormData;
    if (!eventToUpdate.id) {
      toast.error("Can't update event: no ID found");
      return;
    }

    try {
      // Send update request to API (PUT or PATCH)
      const response = await axios.put(
        `http://localhost:3000/api/expo/updateexpo/${eventToUpdate.id}`,
        eventToUpdate
      );
      if (response.data.status) {
        // Update local state
        const updated = [...events];
        updated[editingIndex] = eventToUpdate;
        setEvents(updated);
        // Update localStorage as well
        localStorage.setItem('events', JSON.stringify(updated));
        toast.success('Event updated successfully');
        cancelEditing();
      } else {
        toast.error('Failed to update event: ' + response.data.message);
      }
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Error updating event');
    }
  };

  return (
    <div className="min-h-screen text-white py-10 px-4">
      <div className="max-w-7xl mx-auto bg-gray-800 shadow-xl rounded-lg p-8">
      <h2 className="text-3xl font-bold text-[#d5a351] mb-8 text-center">
        All Events
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <thead>
            <tr className="bg-[#d5a351] text-gray-900">
              {['Image', 'Title', 'Date', 'Location',  'Booth', 'Actions'].map((heading) => (
                <th key={heading} className="py-3 px-4 text-left text-sm uppercase tracking-wide">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.length === 0 && (
              <tr>
                <td colSpan="7" className="py-6 text-center text-gray-400">
                  No events available.
                </td>
              </tr>
            )}
            {events.map((event, index) => (
              <tr key={event.id || index} className="border-b border-gray-700 hover:bg-gray-700">
                <td className="py-3 px-4">
                  <img
                    src={event.imgUrl}
                    alt="event"
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>
                <td className="py-3 px-4">
                  {editingIndex === index ? (
                    <input
                      type="text"
                      name="title"
                      value={editFormData.title}
                      onChange={handleEditChange}
                      className="w-full px-2 py-1 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                    />
                  ) : (
                    event.title
                  )}
                </td>
                <td className="py-3 px-4">
                  {editingIndex === index ? (
                    <input
                      type="date"
                      name="date"
                      value={editFormData.date.split('T')[0]}
                      onChange={handleEditChange}
                      className="w-full px-2 py-1 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                    />
                  ) : (
                    event.date.split('T')[0]
                  )}
                </td>
                <td className="py-3 px-4">
                  {editingIndex === index ? (
                    <input
                      type="text"
                      name="location"
                      value={editFormData.location}
                      onChange={handleEditChange}
                      className="w-full px-2 py-1 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                    />
                  ) : (
                    event.location
                  )}
                </td>
               
                <td className="py-3 px-4">
                  {editingIndex === index ? (
                    <select
                      name="booth"
                      value={editFormData.booth}
                      onChange={handleEditChange}
                      className="w-full px-2 py-1 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      ))}
                    </select>
                  ) : (
                    event.booth
                  )}
                </td>
                <td className="py-3 px-4 space-x-2 whitespace-nowrap">
                  {editingIndex === index ? (
                    <>
                      <button
                        onClick={saveEdit}
                        className="bg-green-500 hover:bg-green-600 text-gray-900 px-3 py-1 rounded transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="bg-gray-600 hover:bg-gray-500 text-white px-3 py-1 rounded transition"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEditing(index)}
                        className="bg-[#d5a351] hover:bg-yellow-600 text-gray-900 px-3 py-1 rounded transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      </div>
    </div>
  );
}
