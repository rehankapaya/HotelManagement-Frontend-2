import React, { useEffect, useState } from "react";
import axios from "axios";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: ""
  });

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/user/");
      setUsers(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/user/${id}`);
      setUsers(users.filter(user => user._id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Open modal and set form data
  const openUpdateModal = (user) => {
    setCurrentUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentUser(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) return;

    try {
      const res = await axios.put(`http://localhost:3000/api/user/${currentUser._id}`, {
        ...formData,
        password: currentUser.password // keep existing password (hashed)
      });

      if (res.data.status) {
        fetchUsers();
        closeModal();
      } else {
        alert("Failed to update user.");
      }
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Error updating user.");
    }
  };

  if (loading) {
    return <div className="text-center mt-10 text-lg font-medium text-[#d5a351]">Loading users...</div>;
  }

  return (
    <div className="min-h-screen text-white py-10 px-4">
    <div className="max-w-7xl mx-auto bg-gray-800 shadow-xl rounded-lg p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#d5a351]">User List</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-lg shadow-lg">
          <thead>
            <tr className="bg-[#d5a351] text-gray-900">
              <th className="py-3 px-4 text-left text-sm uppercase tracking-wide">Name</th>
              <th className="py-3 px-4 text-left text-sm uppercase tracking-wide">Email</th>
              <th className="py-3 px-4 text-left text-sm uppercase tracking-wide">Role</th>
              <th className="py-3 px-4 text-left text-sm uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b border-gray-700 hover:bg-gray-700">
                <td className="py-2 px-4 text-gray-100">{user.name}</td>
                <td className="py-2 px-4 text-gray-300">{user.email}</td>
                <td className="py-2 px-4 text-[#d5a351] capitalize">{user.role}</td>
                <td className="py-2 px-4 space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => openUpdateModal(user)}
                    className="bg-[#d5a351] hover:bg-[#d5a351] text-gray-900 px-3 py-1 rounded transition"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0  bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-gray-800 rounded-lg w-full max-w-md p-6 shadow-lg text-gray-100">
            <h2 className="text-xl font-semibold mb-4 text-[#d5a351]">Update User</h2>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                  required
                >
                  <option value="">Select role</option>
                  <option value="organizer">Organizer</option>
                  <option value="exhibitor">Exhibitor</option>
                  <option value="attendee">Attendee</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#d5a351] hover:bg-[#d5a351] text-gray-900 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default UsersPage;
