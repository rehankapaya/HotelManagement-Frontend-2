import React, { useState, useEffect } from "react";
import axios from "axios";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Analytics() {
  const [expoData, setExpoData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/expo")
      .then((response) => {
        if (response.data.status) {
          setExpoData(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching data", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const eventTitles = expoData.map((event) => event.title);
  const attendeeCountData = expoData.map((event) => event.attendeeCount || 0);
  const exhibitorCountData = expoData.map((event) => event.exhibitorCount || 0);

  // Updated colors for dark + yellow theme
  const attendeeBarChart = {
    labels: eventTitles,
    datasets: [
      {
        label: "Attendees",
        data: attendeeCountData,
        backgroundColor: "rgba(202, 138, 4, 0.5)", // yellow-600 with transparency
        borderColor: "rgba(202, 138, 4, 1)",       // yellow-600 solid
        borderWidth: 1,
      },
    ],
  };

  const exhibitorBarChart = {
    labels: eventTitles,
    datasets: [
      {
        label: "Exhibitors",
        data: exhibitorCountData,
        backgroundColor: "rgba(202, 138, 4, 0.3)", // lighter yellow transparent
        borderColor: "rgba(202, 138, 4, 0.7)",
        borderWidth: 1,
      },
    ],
  };

  const totalAttendees = attendeeCountData.reduce((a, b) => a + b, 0);
  const totalExhibitors = exhibitorCountData.reduce((a, b) => a + b, 0);

  const donutData = {
    labels: ["Attendees", "Exhibitors"],
    datasets: [
      {
        data: [totalAttendees, totalExhibitors],
        backgroundColor: ["#CA8A04", "#F59E0B"], // yellow shades (#ca8a04 = yellow-700, #f59e0b = yellow-500)
        hoverBackgroundColor: ["#A16207", "#B45309"], // darker yellows for hover
      },
    ],
  };

  if (loading) {
    return <div className="text-center text-xl mt-10 text-[#d5a351]">Loading...</div>;
  }

  return (
    <div className="min-h-screen  p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#d5a351] mb-10">
          Expo Analytics Dashboard
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Bar Chart - Attendees */}
          <div className="bg-gray-800 shadow-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-[#d5a351]">Attendee Count</h3>
            <Bar
              data={attendeeBarChart}
              options={{
                plugins: {
                  legend: {
                    labels: { color: "#FBBF24" }, // [#d5a351] legend text
                  },
                },
                scales: {
                  x: {
                    ticks: { color: "#FBBF24" },
                    grid: { color: "rgba(255,255,255,0.1)" },
                  },
                  y: {
                    ticks: { color: "#FBBF24" },
                    grid: { color: "rgba(255,255,255,0.1)" },
                  },
                },
              }}
            />
          </div>

          {/* Bar Chart - Exhibitors */}
          <div className="bg-gray-800 shadow-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-[#d5a351]">Exhibitor Count</h3>
            <Bar
              data={exhibitorBarChart}
              options={{
                plugins: {
                  legend: {
                    labels: { color: "#FBBF24" },
                  },
                },
                scales: {
                  x: {
                    ticks: { color: "#FBBF24" },
                    grid: { color: "rgba(255,255,255,0.1)" },
                  },
                  y: {
                    ticks: { color: "#FBBF24" },
                    grid: { color: "rgba(255,255,255,0.1)" },
                  },
                },
              }}
            />
          </div>

          {/* Doughnut Chart - Total Summary */}
          <div className="col-span-1 md:col-span-2 bg-gray-800 shadow-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-[#d5a351]">Overall Distribution</h3>
            <div className="max-w-sm mx-auto">
              <Doughnut
                data={donutData}
                options={{
                  plugins: {
                    legend: {
                      labels: { color: "#FBBF24" },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
