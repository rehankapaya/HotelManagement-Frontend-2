import React, { useState, useContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

export default function Login({ onLogin }) {
  const { LoginUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await axios.post("http://localhost:3000/api/user/login", formData);
        if (response.data.status) {
          localStorage.setItem("user", JSON.stringify(response.data.data));
          LoginUser(response.data.data);
          toast.success("Login successful!");
          setFormData({ email: "", password: "" });
          const { role } = response.data.data;
          if (role !== "attendee") {
            navigate("/dashboard");
          } else {
            navigate("/");
          }
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.error("Error during login:", error);
        toast.error("Something went wrong. Please try again.");
      }
    } else {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted errors.");
    }
  };

  return (
    <div className="min-h-screen  flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
      <ToastContainer />
      <div className="w-full max-w-md bg-gray-900 text-white rounded-xl shadow-xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-[#d5a351] text-center">
          Login to Your Account
        </h2>

        <p className="text-base text-gray-400 text-center">
          Don&apos;t have an account?
          <Link
            to="/singup"
            className="text-[#d5a351] hover:text-[#e3b56b] hover:underline ml-1"
          >
            Sign up
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-[#d5a351] mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full px-4 py-3 rounded-md bg-black text-white border ${
                errors.email ? "border-red-500" : "border-[#d5a351]"
              } focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#d5a351] mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full px-4 py-3 rounded-md bg-black text-white border ${
                errors.password ? "border-red-500" : "border-[#d5a351]"
              } focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="text-right text-sm">
            <Link
              to="/forgot-password"
              className="text-[#d5a351] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full py-3 font-semibold bg-[#d5a351] text-black rounded-md hover:bg-[#e3b56b] transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
