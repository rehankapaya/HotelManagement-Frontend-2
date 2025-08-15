import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

export default function CreateEvent() {
  const [formData, setFormData] = useState({
    imgUrl: '',
    title: '',
    date: '',
    location: '',
    description: '',
    booth: '',  // Added booth field
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Title is required';

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date must be in the future';
      }
    }

    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.imgUrl) newErrors.imgUrl = 'Image URL is required';
    if (!formData.booth) newErrors.booth = 'Booth is required';  // Validate booth

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      // Check for duplicate events
      const getResponse = await axios.get('http://localhost:3000/api/expo');
      const existingEvents = getResponse.data?.data || [];

      const isDuplicate = existingEvents.some(
        (event) =>
          event.title.trim().toLowerCase() === formData.title.trim().toLowerCase() &&
          event.date.split('T')[0] === formData.date
      );

      if (isDuplicate) {
        toast.error('An event with the same title and date already exists.');
        return;
      }

      // Submit event
      const response = await axios.post(
        'http://localhost:3000/api/expo/create',
        formData
      );

      if (response.data?.status) {
        toast.success('Event created successfully!');
        const savedEvents = JSON.parse(localStorage.getItem('events')) || [];
        const updatedEvents = [...savedEvents, formData];
        localStorage.setItem('events', JSON.stringify(updatedEvents));
        setFormData({
          imgUrl: '',
          title: '',
          date: '',
          location: '',
          description: '',
          booth: '',  // Reset booth field
        });
        setErrors({});
      } else {
        toast.error('Error creating event: ' + (response.data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('API Error:', error);
      toast.error('Failed to submit to API. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  px-4 py-12">
      <div className="w-full max-w-2xl bg-gray-800 text-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-[#d5a351] mb-8 text-center">
          Create New Event
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            {
              label: 'Title',
              name: 'title',
              type: 'text',
              placeholder: 'Enter event title',
            },
            {
              label: 'Date',
              name: 'date',
              type: 'date',
              placeholder: 'Select date',
            },
            {
              label: 'Location',
              name: 'location',
              type: 'text',
              placeholder: 'Enter location',
            },
            {
              label: 'Description',
              name: 'description',
              type: 'text',
              placeholder: 'Event description',
            },
            {
              label: 'Image URL',
              name: 'imgUrl',
              type: 'text',
              placeholder: 'https://example.com/image.jpg',
            },
            {
              label: 'Booth',
              name: 'booth',
              type: 'text',
              placeholder: 'Enter booth number or name',
            },
          ].map(({ label, name, type, placeholder }) => (
            <div key={name}>
              <label className="block mb-1 text-sm font-medium text-gray-300">
                {label}
              </label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className={`w-full px-4 py-3 rounded-md bg-gray-700 text-white border ${
                  errors[name] ? 'border-red-500' : 'border-gray-600'
                } focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
              />
              {errors[name] && (
                <p className="text-sm text-red-500 mt-1">{errors[name]}</p>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-3 bg-[#d5a351] hover:bg-[#d5a351] text-gray-900 font-semibold rounded-md transition duration-300"
          >
            Create Event
          </button>
        </form>
        <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      </div>
    </div>
  );
}
