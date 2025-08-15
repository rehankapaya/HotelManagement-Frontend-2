import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ScheduleEvent() {
  const [formData, setFormData] = useState({
    eventName: '',
    eventDate: '',
    eventTime: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Check if any events are scheduled in localStorage
    const savedEvents = JSON.parse(localStorage.getItem('scheduledEvents')) || [];
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.eventName) newErrors.eventName = 'Event name is required';
    if (!formData.eventDate) newErrors.eventDate = 'Date is required';
    if (!formData.eventTime) newErrors.eventTime = 'Time is required';
    if (!formData.description) newErrors.description = 'Description is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const savedEvents = JSON.parse(localStorage.getItem('scheduledEvents')) || [];

    // Check if event already exists at the same time
    const isTimeSlotTaken = savedEvents.some(
      (event) =>
        event.eventDate === formData.eventDate && event.eventTime === formData.eventTime
    );

    if (isTimeSlotTaken) {
      toast.error('This time slot is already booked. Please choose another time.');
      return;
    }

    // Save new event to localStorage
    const updatedEvents = [...savedEvents, formData];
    localStorage.setItem('scheduledEvents', JSON.stringify(updatedEvents));

    console.log('Scheduled Event:', formData);
    toast.success('Event scheduled successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Schedule New Event</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {[ 
            { label: 'Event Name', name: 'eventName', type: 'text', placeholder: 'Enter event name' },
            { label: 'Date', name: 'eventDate', type: 'date', placeholder: 'Select date' },
            { label: 'Time', name: 'eventTime', type: 'time', placeholder: 'Select time' },
            { label: 'Description', name: 'description', type: 'text', placeholder: 'Event description' },
          ].map(({ label, name, type, placeholder }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700">{label}</label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className={`mt-1 block w-full px-4 py-3 rounded-md border ${
                  errors[name] ? 'border-red-500' : 'border-gray-300'
                } bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
              {errors[name] && <p className="text-sm text-red-500 mt-1">{errors[name]}</p>}
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition"
          >
            Schedule Event
          </button>
        </form>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}
