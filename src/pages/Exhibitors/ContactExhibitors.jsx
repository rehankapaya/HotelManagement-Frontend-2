import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ContactExhibitors() {
  const [exhibitors, setExhibitors] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3000/api/user/')
      .then(response => {
        if (response.data.status) {
          const filtered = response.data.data.filter(user => user.role === 'exhibitor');
          setExhibitors(filtered);
        }
      })
      .catch(err => {
        console.error('Error fetching users:', err);
      });
  }, []);

  const filteredExhibitors = exhibitors.filter(exhibitor =>
    exhibitor.name.toLowerCase().includes(search.toLowerCase()) ||
    exhibitor.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-gray-800 shadow-lg rounded-xl p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-center text-[#d5a351] mb-6">
          Contact Exhibitors
        </h2>

        {/* Search Input */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-5 py-3 bg-gray-700 border border-gray-600 rounded-lg shadow-sm text-[#d5a351] placeholder-[#d5a351] focus:ring-2 focus:ring-[#d5a351] focus:outline-none text-sm sm:text-base"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-md">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-[#d5a351] text-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold tracking-wider">Exhibitor Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold tracking-wider">Contact Email</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700 text-[#d5a351]">
              {filteredExhibitors.length > 0 ? (
                filteredExhibitors.map(exhibitor => (
                  <tr key={exhibitor._id} className="hover:bg-yellow-900 transition duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{exhibitor.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm break-all">
                      <a
                        href={`mailto:${exhibitor.email}`}
                        className="hover:underline text-[#d5a351]"
                      >
                        {exhibitor.email}
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-center py-6 text-[#d5a351]">No exhibitors found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
