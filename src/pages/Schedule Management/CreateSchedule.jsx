import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CreateSchedule = () => {
  const [expos, setExpos] = useState([]);
  const [selectedExpo, setSelectedExpo] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    speaker: '',
    location: '',
  });

  useEffect(() => {
    axios.get('http://localhost:3000/api/expo')
      .then(response => {
        if (response.data.status) {
          setExpos(response.data.data);
        }
      })
      .catch(error => console.error("Error fetching expos: ", error));
  }, []);

  const openModal = (expo) => {
    setSelectedExpo(expo);
    setModalOpen(true);
    setFormData({
      title: expo.title || '',
      date: expo.date?.split('T')[0] || '',
      time: expo.time || '',
      speaker: expo.speaker || '',
      location: expo.location || '',
    });
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedExpo(null);
    setFormData({
      title: '',
      date: '',
      time: '',
      speaker: '',
      location: '',
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!selectedExpo) return;

    axios.post(`http://localhost:3000/api/expo/schedule/${selectedExpo._id}`, formData)
      .then(response => {
        toast.success("Schedule saved!");
        closeModal();
        return axios.get('http://localhost:3000/api/expo');
      })
      .then(response => {
        if (response.data.status) {
          setExpos(response.data.data);
        }
      })
      .catch(error => {
        console.error("Error saving schedule:", error);
        toast.error("Failed to save schedule.");
      });
  };

  return (
    <div className="min-h-screen text-white py-10 px-4">
      <div className={`max-w-7xl mx-auto bg-gray-800 shadow-xl rounded-lg p-8 ${modalOpen ? 'pointer-events-none' : ''}`}>
        <h2 className="text-3xl font-bold text-[#d5a351] mb-8 text-center">Expo Schedule Manager</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-white">
             <thead className="bg-[#d5a351] text-gray-900 text-base">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Booth</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>                
              </tr>
            </thead>
           
            <tbody>
              {expos.map((expo) => {
                const isScheduled = !!expo.time;
                return (
                  <tr key={expo._id} className="border-b border-gray-800 hover:bg-gray-800 transition">
                    <td className="px-6 py-4">{expo.title}</td>
                    <td className="px-6 py-4">{expo.date?.split('T')[0]}</td>
                    <td className="px-6 py-4">{expo.location}</td>
                    <td className="px-6 py-4">{expo.booth}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${isScheduled ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-400'}`}>
                        {isScheduled ? 'Scheduled' : 'Not Scheduled'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openModal(expo)}
                        className="px-4 py-2 rounded bg-[#d5a351] text-gray-900 font-semibold hover:bg-[#d5a351] focus:outline-none focus:ring-2 focus:ring-[#d5a351] transition"
                      >
                        {isScheduled ? 'Update Event' : 'Schedule Event'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0  bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-gray-900 p-8 rounded-xl shadow-2xl w-full max-w-xl text-white relative">
            <h3 className="text-3xl font-bold mb-6 text-[#d5a351] text-center">
              {selectedExpo?.time ? 'Update Event' : 'Schedule Event'}
            </h3>

            <div className="space-y-4">
              {['title', 'date', 'time', 'speaker', 'location'].map((field) => (
                <div key={field}>
                  <label className="block text-sm mb-1 capitalize text-gray-300">{field}</label>
                  <input
                    type={field === 'date' ? 'date' : field === 'time' ? 'time' : 'text'}
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#d5a351] text-sm"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-500 transition text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#d5a351] text-gray-900 rounded-lg hover:bg-[#d5a351] font-semibold transition text-sm"
              >
                {selectedExpo?.time ? 'Update' : 'Schedule'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateSchedule;
