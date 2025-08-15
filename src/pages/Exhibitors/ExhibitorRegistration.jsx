import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ExhibitorRequestsPage = () => {
  const [expoData, setExpoData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/expo/')
      .then(response => {
        if (response.data.status) {
          setExpoData(response.data.data);
        } else {
          console.error('Error fetching expo data');
        }
      })
      .catch(error => {
        console.error('Error fetching expo data:', error);
      });
  }, []);

  const handleApprove = async (expoId, exhibitorId) => {
    try {
      const response = await axios.post('http://localhost:3000/api/expo/approve-exhibitor', {
        expoId,
        exhibitorRequestId: exhibitorId
      });

      if (response.status === 200) {
        toast.success('Exhibitor approved successfully!');
        setExpoData((prevData) =>
          prevData.map((expo) => {
            if (expo._id === expoId) {
              return {
                ...expo,
                exhibitorList: [...expo.exhibitorList, response.data.expo.exhibitorList.at(-1)],
                exhibitorRequests: expo.exhibitorRequests.filter((req) => req._id !== exhibitorId),
              };
            }
            return expo;
          })
        );
      } else {
        alert('Failed to approve the exhibitor');
      }
    } catch (error) {
      console.error('Error approving exhibitor:', error);
      alert('An error occurred while approving the exhibitor');
    }
  };

  const handleReject = async (expoId, exhibitorId) => {
    try {
      const response = await axios.post('http://localhost:3000/api/expo/reject-exhibitor', {
        expoId,
        exhibitorRequestId: exhibitorId
      });

      if (response.status === 200) {
        toast.success('Exhibitor request rejected successfully!');
        setExpoData((prevData) =>
          prevData.map((expo) => {
            if (expo._id === expoId) {
              return {
                ...expo,
                exhibitorRequests: expo.exhibitorRequests.filter((req) => req._id !== exhibitorId),
              };
            }
            return expo;
          })
        );
      } else {
        alert('Failed to reject the exhibitor request');
      }
    } catch (error) {
      console.error('Error rejecting exhibitor request:', error);
      alert('An error occurred while rejecting the exhibitor request');
    }
  };

  return (
    <div className="min-h-screen text-white py-10 px-4">
      <div className="max-w-7xl mx-auto bg-gray-800 shadow-xl rounded-lg p-8">
        <h2 className="text-3xl font-bold text-[#d5a351] mb-8 text-center">Exhibitor Requests</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-white">
            <thead className="bg-[#d5a351] text-gray-900 text-base">
              <tr>
                <th className="px-6 py-3">Exhibitor Name</th>
                <th className="px-6 py-3">Expo Name</th>
                <th className="px-6 py-3">Company Name</th>
                <th className="px-6 py-3">Products/Services</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expoData.map((expo) =>
                expo.exhibitorRequests.map((request) => (
                  <tr key={request._id} className="border-b border-gray-800 hover:bg-gray-800 transition">
                    <td className="px-6 py-4">{request.name}</td>
                    <td className="px-6 py-4">{expo.title}</td>
                    <td className="px-6 py-4">{request.companyName}</td>
                    <td className="px-6 py-4">{request.productsServices}</td>
                    <td className="px-6 py-4 flex flex-wrap gap-2">
                      <button
                        onClick={() => handleApprove(expo._id, request._id)}
                        className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg transition"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(expo._id, request._id)}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExhibitorRequestsPage;
