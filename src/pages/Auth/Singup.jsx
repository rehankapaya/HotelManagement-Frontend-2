import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    queryAnswer: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.name) {
      newErrors.name = "Name is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    if (!formData.role) {
      newErrors.role = "Please select a role";
    }
    if (!formData.queryAnswer) {
      newErrors.role = "query Answer is missing";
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
        const response = await axios.post(
          "http://localhost:3000/api/user/signup",
          formData
        );
        if (response.data.status) {
          toast.success("Signup successful!");
          navigate("/login");
          setFormData({ email: "", password: "", name: "", role: "", queryAnswer: "" });
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.error("Signup error:", error);
        toast.error("Something went wrong. Please try again.");
      }
    } else {
      setErrors(validationErrors);
      Object.values(validationErrors).forEach((error) => toast.error(error));
    }
  };

  return (
    <div>
      <ToastContainer />
      <section className="min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-gray-900 text-white rounded-2xl shadow-lg p-8 space-y-6">
          <h2 className="text-3xl font-bold text-[#d5a351] sm:text-4xl">
            Sign up to Celebration
          </h2>
          <p className="text-base text-gray-300">
            Already have an account?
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
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`mt-2 block w-full py-3 px-4 border ${errors.name ? "border-red-500" : "border-[#d5a351]"
                  } rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <div>
              <label className="text-base font-medium text-[#d5a351]">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email to get started"
                className={`mt-2 block w-full py-3 px-4 border ${errors.email ? "border-red-500" : "border-[#d5a351]"
                  } rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div>
              <label className="text-base font-medium text-[#d5a351]">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`mt-2 block w-full py-3 px-4 border ${errors.password ? "border-red-500" : "border-[#d5a351]"
                  } rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </div>

            <div>
              <label className="text-base font-medium text-[#d5a351]">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`mt-2 block w-full py-3 px-4 border ${errors.role ? "border-red-500" : "border-[#d5a351]"
                  } rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
              >
                <option value="">Select role</option>
                <option value="attendee">Attendee</option>
                <option value="organizer">Organizer</option>
                <option value="exhibitor">Exhibitor</option>
              </select>
              {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}
            </div>

            <div>
              <label className="text-base font-medium text-[#d5a351]">
               Security Question: Your School Name?
              </label>
              <input
                type="text"
                name="queryAnswer"
                value={formData.queryAnswer}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`mt-2 block w-full py-3 px-4 border ${errors.queryAnswer ? "border-red-500" : "border-[#d5a351]"
                  } rounded-md bg-black text-white focus:outline-none focus:ring-2 focus:ring-[#d5a351]`}
              />
              {errors.queryAnswer && <p className="text-red-500 text-sm">{errors.queryAnswer}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-4 font-semibold text-black bg-[#d5a351] rounded-md hover:bg-[#e3b56b] transition duration-300"
            >
              Sign up
            </button>
          </form>

          <p className="mt-5 text-sm text-gray-400">
            This site is protected by reCAPTCHA and the Google{" "}
            <a href="#" className="text-[#d5a351] hover:underline">
              Privacy Policy
            </a>{" "}
            &{" "}
            <a href="#" className="text-[#d5a351] hover:underline">
              Terms of Service
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
