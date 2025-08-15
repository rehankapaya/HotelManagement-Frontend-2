import React, { useState } from 'react';
import axios from 'axios';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [queryAnswer, setQueryAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post('http://localhost:3000/api/user/forgot-password', {
        email,
        queryAnswer,
        newPassword
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-gray-900 text-white rounded-2xl shadow-lg p-8 space-y-6">
        <h2 className="text-3xl font-bold text-[#d5a351] sm:text-4xl text-center">
          Reset Your Password
        </h2>
        <p className="text-base text-gray-300">
            Login Again
            <a
              href="/login"
              className="text-[#d5a351] hover:text-[#e3b56b] hover:underline ml-1"
            >
              Login
            </a>
          </p>


        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-base font-medium text-[#d5a351]">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 block w-full py-3 px-4 border border-[#d5a351] rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
              required
            />
          </div>

          <div>
            <label className="text-base font-medium text-[#d5a351]">
              Security Question: Your School Name?
            </label>
            <input
              type="text"
              placeholder="Security Answer"
              value={queryAnswer}
              onChange={(e) => setQueryAnswer(e.target.value)}
              className="mt-2 block w-full py-3 px-4 border border-[#d5a351] rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
              required
            />
          </div>

          <div>
            <label className="text-base font-medium text-[#d5a351]">
              New Password
            </label>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-2 block w-full py-3 px-4 border border-[#d5a351] rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 font-semibold text-black bg-[#d5a351] rounded-md hover:bg-[#e3b56b] transition duration-300"
          >
            Reset Password
          </button>

          {message && (
            <p className="text-center text-sm mt-3 text-[#d5a351]">{message}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
