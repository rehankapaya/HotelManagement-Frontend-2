import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const RegisterExpo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const { name = '', email = '' } = user;

  const [formData, setFormData] = useState({
    companyName: '',
    productsServices: '',
    documents: '',
    boothNumber: '',  // <-- Add boothNumber to form data
  });

  const [loading, setLoading] = useState(false);
  const [expoDetails, setExpoDetails] = useState(null);
  const [availableBooths, setAvailableBooths] = useState([]);

  // Fetch expo details
  useEffect(() => {
    axios.get(`http://localhost:3000/api/expo/${id}`)
      .then(res => {
        if (res.data.status) {
          setExpoDetails(res.data.data);
        }
      })
      .catch(() => toast.error('Error fetching expo details'));
  }, [id]);

  // Fetch available booths
  useEffect(() => {
    axios.get(`http://localhost:3000/api/expo/${id}/available-booths`)
      .then(res => {
        setAvailableBooths(res.data.availableBooths || []);
      })
      .catch(() => toast.error('Error fetching available booths'));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.boothNumber) {
    toast.error('Please select a booth number');
    return;
  }

  if (!user?._id) {
    toast.error('User not authenticated. Please log in again.');
    return;
  }

  setLoading(true);

  try {
    const response = await axios.post('http://localhost:3000/api/expo/exporegisterrequest', {
      expoId: id,
      name,
      email,
      ...formData,
      boothNumber: Number(formData.boothNumber),
      exhibitorId: user._id
    });

    if (response.data.status) {
      toast.success('Expo registration and booth request submitted successfully!');
      // navigate('/expos'); // Uncomment if you want to redirect
    } else {
      toast.error('Failed to submit registration.');
    }
  } catch (error) {
    toast.error(error.response?.data?.message || 'Error submitting registration.');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen  flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl bg-gray-800 p-8 rounded shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center text-[#d5a351]">Register for Expo</h1>

        {expoDetails && (
          <div className="mb-6 text-center">
            <p className="text-lg font-semibold text-[#d5a351]">{expoDetails.title}</p>
            <p className="text-sm text-[#d5a351]">{new Date(expoDetails.date).toDateString()} - {expoDetails.location}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#d5a351]">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border border-[#d5a351] rounded-md bg-gray-900 text-[#d5a351] focus:ring-[#d5a351] focus:border-[#d5a351]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#d5a351]">Products/Services</label>
            <input
              type="text"
              name="productsServices"
              value={formData.productsServices}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border border-[#d5a351] rounded-md bg-gray-900 text-[#d5a351] focus:ring-[#d5a351] focus:border-[#d5a351]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#d5a351]">Documents (Links or Descriptions)</label>
            <textarea
              name="documents"
              value={formData.documents}
              onChange={handleChange}
              rows="4"
              required
              className="w-full mt-1 px-4 py-2 border border-[#d5a351] rounded-md bg-gray-900 text-[#d5a351] focus:ring-[#d5a351] focus:border-[#d5a351]"
            />
          </div>

          {/* Booth dropdown */}
          <div>
            <label className="block text-sm font-medium text-[#d5a351]">Select Booth</label>
            <select
              name="boothNumber"
              value={formData.boothNumber}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border border-[#d5a351] rounded-md bg-gray-900 text-[#d5a351] focus:ring-[#d5a351] focus:border-[#d5a351]"
            >
              <option value="">-- Select a booth --</option>
              {availableBooths.length === 0 && <option disabled>No booths available</option>}
              {availableBooths.map((boothNum) => (
                <option key={boothNum} value={boothNum}>
                  Booth {boothNum}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 font-semibold rounded-md transition ${
              loading ? 'bg-[#d5a351] cursor-not-allowed text-gray-900' : 'bg-[#d5a351] hover:bg-[#d5a351] text-gray-900'
            }`}
          >
            {loading ? 'Submitting...' : 'Submit Registration'}
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default RegisterExpo;
