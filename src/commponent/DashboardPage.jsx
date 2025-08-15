import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const colors = {
  bg: "#1f2937",
  text: "#d5a351",
  pieColors: ["#d5a351", "#de9928", "#e39310"],
  bar1: "#d5a351",
  bar2: "#e3b56b",
  grid: "#444",
};

export default function DashboardPage() {
  const [users, setUsers] = useState([]);
  const [expos, setExpos] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [usersRes, exposRes] = await Promise.all([
          axios.get("http://localhost:3000/api/user/"),
          axios.get("http://localhost:3000/api/expo/"),
        ]);

        setUsers(usersRes.data.data);
        setExpos(exposRes.data.data);
        setRequests([]); // placeholder
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const roleCounts = users.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {});

  const userRolesData = {
    labels: Object.keys(roleCounts),
    datasets: [
      {
        label: "Users by Role",
        data: Object.values(roleCounts),
        backgroundColor: colors.pieColors,
        hoverOffset: 20,
      },
    ],
  };

  const expoLabels = expos.map((expo) => expo.title);
  const attendeeCounts = expos.map((expo) => expo.attendeeCount || 0);
  const exhibitorCounts = expos.map((expo) => expo.exhibitorCount || 0);

  const expoChartData = {
    labels: expoLabels,
    datasets: [
      {
        label: "Attendees",
        data: attendeeCounts,
        backgroundColor: colors.bar1,
      },
      {
        label: "Exhibitors",
        data: exhibitorCounts,
        backgroundColor: colors.bar2,
      },
    ],
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center ">
        <p className="text-xl font-semibold text-[#d5a351] animate-pulse">
          Loading dashboard data...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-7xl mx-auto text-[colors.text]">
      <h1 className="text-3xl font-bold mb-8 text-center text-[#d5a351]">
        Dashboard
      </h1>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
        {[
          { title: "Total Users", count: users.length },
          { title: "Total Expos", count: expos.length },
          { title: "Total Requests", count: requests.length },
        ].map(({ title, count }) => (
          <div
            key={title}
            className="bg-[#1f2937] rounded-lg shadow p-6 flex flex-col items-center transition-transform transform hover:scale-105"
          >
            <h2 className="text-gray-400 text-xs sm:text-sm uppercase mb-2 tracking-wide">
              {title}
            </h2>
            <p className="text-3xl sm:text-4xl font-semibold text-[#d5a351]">
              {count}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <section className="mb-12 ">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#d5a351]">
          Users by Role & Expo Stats
        </h2>

        <div className="flex flex-col md:flex-row gap-12 justify-center items-start">
          <div className="w-full md:w-1/2 bg-gray-800 shadow-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-center text-[#d5a351]">
              Users by Role
            </h3>
            <Pie
              data={userRolesData}
              options={{
                maintainAspectRatio: true,
                plugins: {
                  legend: {
                    labels: { color: colors.text, font: { size: 14 } },
                  },
                },
              }}
            />
          </div>

          <div className="w-full md:w-1/2 bg-gray-800 shadow-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-center text-[#d5a351]">
              Expo Attendees & Exhibitors
            </h3>
            <Bar
              data={expoChartData}
              options={{
                maintainAspectRatio: true,
                responsive: true,
                plugins: {
                  legend: {
                    position: "top",
                    labels: { color: colors.text },
                  },
                },
                scales: {
                  x: {
                    ticks: { color: colors.text },
                    grid: { color: colors.grid },
                  },
                  y: {
                    ticks: { color: colors.text },
                    grid: { color: colors.grid },
                  },
                },
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
