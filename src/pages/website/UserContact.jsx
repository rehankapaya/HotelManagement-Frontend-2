import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function UserContact() {
  const [exhibitors, setExhibitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:3000/api/user/")
      .then(response => {
        if (response.data.status) {
          const filtered = response.data.data.filter(user => user.role === "exhibitor");
          setExhibitors(filtered);
        }
      })
      .catch(err => {
        console.error("Error fetching users:", err);
        toast.error("Failed to load exhibitors.");
      })
      .finally(() => setLoading(false));
  }, []);

  const openModal = (user) => {
    setSelectedUser(user);
    setForm({ name: "", email: "", message: "" });
  };

  const closeModal = () => {
    setSelectedUser(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post("http://localhost:3000/api/contact", {
        exhibitorId: selectedUser._id,
        ...form,
      });
      toast.success("Message sent!");
      closeModal();
    } catch (err) {
      toast.error("Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <><section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-[80vh] flex items-center">
        <div className="px-4 mx-auto max-w-screen-xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight leading-tight text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
             Contact Exhibitors
          </h1>
         
        </div>
      </section>
    <div className="max-w-7xl mx-auto px-4 py-16">
     
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {exhibitors.map(user => (
            <div
              key={user._id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center text-3xl font-bold text-[#d5a351] dark:text-[#d5a351] mb-4">
                {user.name?.charAt(0)}
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">
                {user.name}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-4">{user.email}</p>
              <button
                onClick={() => openModal(user)}
                className="mt-auto bg-[#d5a351] hover:bg-[#d5a351] text-white font-semibold py-2 px-6 rounded-xl transition"
              >
                Contact
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-full max-w-lg shadow-2xl relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-xl"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-6 text-[#d5a351] dark:text-[#d5a351]">
              Message {selectedUser.name}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-3 rounded-xl border dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-3 rounded-xl border dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                required
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-3 rounded-xl border dark:bg-gray-700 dark:border-gray-600 dark:text-white resize-none"
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#d5a351] hover:bg-[#d5a351] text-white font-semibold px-6 py-3 rounded-xl w-full transition disabled:opacity-70"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
    </>
  );
  
}
