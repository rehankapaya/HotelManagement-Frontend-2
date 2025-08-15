import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { UserContext } from "../../context/UserContext";

export default function EventDetails() {
  const {user} = useContext(UserContext)
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [name, setName] = useState(user?.name||"");
  const [email, setEmail] = useState(user?.email||"");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [feedbacks, setFeedbacks] = useState([]);
  const [loadingFeedbacks, setLoadingFeedbacks] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/expo/${id}`)
      .then((res) => {
        if (res.data.status) {
          setEvent(res.data.data);
        } else {
          setError("Event not found");
        }
      })
      .catch(() => setError("Failed to fetch event"))
      .finally(() => setLoading(false));
  }, [id]);

  const fetchFeedbacks = async () => {
    setLoadingFeedbacks(true);
    try {
      const res = await axios.get(`http://localhost:3000/api/feedback/${id}`);
      console.log(res)
      if (res.data.status) {
        setFeedbacks(res.data.data);
      } else {
        setFeedbacks([]);
      }
    } catch {
      setFeedbacks([]);
    } finally {
      setLoadingFeedbacks(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, [id]);

  const formattedDate = event ? new Date(event.date).toLocaleDateString() : "";

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post("http://localhost:3000/api/feedback/create", {
        name,
        email,
        message,
        eventId: id,
      });
      toast.success("Feedback submitted successfully!");
      setName("");
      setEmail("");
      setMessage("");
      fetchFeedbacks();
    } catch (err) {
      toast.error("Something went wrong. Try again!");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <p className="text-center py-32 text-gray-500 dark:text-gray-400 text-xl font-medium">
        Loading...
      </p>
    );
  if (error)
    return (
      <p className="text-center py-32 text-red-500 text-xl font-semibold">{error}</p>
    );
  if (!event) return null;

  return (
    <div >
        {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-[80vh] flex items-center">
        <div className="px-4 mx-auto max-w-screen-xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight leading-tight text-gray-900 md:text-6xl lg:text-7xl dark:text-white">
          {event.title}
           </h1>
          <p className="mb-8 text-lg font-medium text-gray-600 lg:text-xl sm:px-12 xl:px-44 dark:text-gray-400">
            Discover unforgettable event experiences tailored just for you.
         </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a  onClick={() => navigate(-1)}
              href="#"
              className="py-3 px-6 text-white bg-[#d5a351] hover:bg-[#e88c15] rounded-lg text-lg font-semibold transition duration-300"
            >
              Explore Events
            </a>
           
          </div>
        </div>
      </section>
     
      {/* Event Details */}
      <section className="bg-white dark:bg-gray-800 py-14 px-10 max-w-6xl mx-auto rounded-3xl shadow-2xl mt-20">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <img
            src={event.imgUrl}
            alt={event.title}
            className="rounded-3xl shadow-xl w-full lg:w-1/2 object-cover max-h-[400px]"
          />

          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-bold text-[#d5a351] dark:text-[#d5a351] tracking-wide">
              {event.title}
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {event.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 text-gray-700 dark:text-gray-400 font-semibold">
              <div>
                <p className="uppercase tracking-wide text-[#d5a351] mb-1 text-sm font-bold">
                  Date & Time
                </p>
                <p className="text-lg">{formattedDate}</p>
                <p className="text-lg">{event.time}</p>
              </div>
              <div>
                <p className="uppercase tracking-wide text-[#d5a351] mb-1 text-sm font-bold">
                  Location
                </p>
                <p className="text-lg">{event.location}</p>
              </div>
              <div>
                <p className="uppercase tracking-wide text-[#d5a351] mb-1 text-sm font-bold">
                  Speaker
                </p>
                <p className="text-lg">{event.speaker || "N/A"}</p>
              </div>
              <div>
                <p className="uppercase tracking-wide text-[#d5a351] mb-1 text-sm font-bold">
                  Booths Available
                </p>
                <p className="text-lg">{event.availableBoothCount || 0}</p>
              </div>
            </div>

            <div className="flex gap-12 text-gray-600 dark:text-gray-400 text-base mt-8 font-semibold">
              <p>
                <span className="text-[#d5a351] dark:text-[#d5a351]">
                  {event.attendeeCount}
                </span>{" "}
                Attendees
              </p>
              <p>
                <span className="text-[#d5a351] dark:text-[#d5a351]">
                  {event.exhibitorCount}
                </span>{" "}
                Exhibitors
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Feedback Form */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-10 flex flex-col">
          <h3 className="text-3xl font-bold text-[#d5a351] dark:text-[#d5a351] mb-8">
            Send Us Your Feedback
          </h3>
          <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-6 flex-1">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              required
              onChange={(e) => setName(e.target.value)}
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d5a351] dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d5a351] dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              value={message}
              required
              onChange={(e) => setMessage(e.target.value)}
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d5a351] dark:bg-gray-700 dark:border-gray-600 dark:text-white resize-none"
            ></textarea>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#d5a351] hover:bg-[#d5a351] text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitting ? "Sending..." : "Submit Feedback"}
            </button>
          </form>
        </div>

        {/* Feedback List */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-10 flex flex-col">
          <h3 className="text-3xl font-bold text-[#d5a351] dark:text-[#d5a351] mb-8">
            Feedbacks
          </h3>
          {loadingFeedbacks ? (
            <p className="text-center text-gray-500 dark:text-gray-400 text-lg mt-20">
              Loading feedbacks...
            </p>
          ) : feedbacks.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 text-lg mt-20">
              No feedbacks yet. Be the first!
            </p>
          ) : (
            <ul className="space-y-8 overflow-y-auto max-h-[420px] pr-2">
              {feedbacks.map((fb) => (
                <li
                  key={fb._id}
                  className="bg-yellow-50 dark:bg-yellow-900 p-6 rounded-2xl shadow-inner"
                >
                  <p className="mb-3 text-gray-800 dark:text-gray-200 text-lg leading-relaxed">
                    {fb.message}
                  </p>
                  <div className="flex justify-between text-sm font-semibold text-yellow-700 dark:text-yellow-300">
                    <span>— {fb.name}</span>
                    <span>{new Date(fb.createdAt).toLocaleString()}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
