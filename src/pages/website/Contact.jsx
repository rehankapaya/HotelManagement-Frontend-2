import React, { useRef } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import emailjs from "@emailjs/browser";

const ContactPage = () => {
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "saddar@1996",        // Replace with your EmailJS Service ID
      "template_dq61crp",   // Replace with your EmailJS Template ID
      form.current,
      "BsNPghq4pOx83A-xK"   // Replace with your EmailJS Public Key
    ).then(
      (result) => {
        console.log(result.text);
        toast.success("Message sent successfully!");
        e.target.reset();
      },
      (error) => {
        console.log(error.text);
        toast.error("Failed to send message.");
      }
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-[80vh] flex items-center">
        <div className="px-4 mx-auto max-w-screen-xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight leading-tight text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
            Contact Us
          </h1>
          <p className="mb-8 text-lg font-medium text-gray-600 lg:text-xl sm:px-12 xl:px-44 dark:text-gray-400">
            Have a question, suggestion, or business inquiry? Reach out — we’d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white text-white py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
        <div className="w-full md:w-[40%] bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 border border-[#d5a351] rounded-2xl p-6 shadow-lg">
  <h2 className="text-4xl font-bold text-[#d5a351] mb-8">Get in Touch</h2>

  <div className="space-y-8">
    <div className="flex items-start gap-4">
      <div className="bg-[#d5a351] p-3 rounded-full">
        <MdEmail className="text-white text-xl" />
      </div>
      <div>
        <h4 className="text-lg font-semibold text-[#d5a351]">Email</h4>
        <p className="text-gray-300 text-sm">
          <a href="mailto:info@eventsphere.com" className="hover:underline">
            info@eventsphere.com
          </a>
        </p>
      </div>
    </div>

    <div className="flex items-start gap-4">
      <div className="bg-[#d5a351] p-3 rounded-full">
        <MdPhone className="text-white text-xl" />
      </div>
      <div>
        <h4 className="text-lg font-semibold text-[#d5a351]">Phone</h4>
        <p className="text-gray-300 text-sm">
          <a href="tel:+15551234567" className="hover:underline">
            +1 (555) 123-4567
          </a>
        </p>
      </div>
    </div>

    <div className="flex items-start gap-4">
      <div className="bg-[#d5a351] p-3 rounded-full">
        <MdLocationOn className="text-white text-xl" />
      </div>
      <div>
        <h4 className="text-lg font-semibold text-[#d5a351]">Address</h4>
        <p className="text-gray-300 text-sm">
          123 Event Lane,<br />
          Innovation City, Techland
        </p>
      </div>
    </div>
  </div>
</div>


          {/* Contact Form */}
          <div className="w-full md:w-[70%] bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-700">
            <h2 className="mb-4 text-4xl tracking-tight font-bold text-[#d5a351] text-center">
              Contact Us
            </h2>
            <p className="mb-8 lg:mb-12 font-light text-center text-gray-300 sm:text-xl">
              Have a question, suggestion, or business inquiry? Reach out — we’d love to hear from you.
            </p>

            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm font-medium">First Name</label>
                  <input type="text" name="first_name" required placeholder="John"
                    className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium">Last Name</label>
                  <input type="text" name="last_name" required placeholder="Doe"
                    className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
              </div>

              {/* Email and Phone in one row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm font-medium">Your Email</label>
                  <input type="email" name="email" required placeholder="you@example.com"
                    className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium">Phone</label>
                  <input type="text" name="phone" required placeholder="+1 123 456 7890"
                    className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">Subject</label>
                <input type="text" name="subject" required placeholder="Subject of your message"
                  className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg block w-full p-2.5" />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">Message</label>
                <textarea name="message" rows="6" required placeholder="Type your message..."
                  className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg block w-full p-2.5" />
              </div>

              <button type="submit"
                className="py-3 px-6 text-sm font-medium text-white bg-[#d5a351] hover:bg-[#b3620b] rounded-lg focus:outline-none focus:ring-4 focus:ring-[#b3620b]">
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
};

export default ContactPage;
