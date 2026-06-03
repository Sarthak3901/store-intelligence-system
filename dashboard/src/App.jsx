import { useEffect, useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [data, setData] = useState({
    uniqueVisitors: 0,
    currentOccupancy: 0,
    queueSize: 0,
  });

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const loadData = () => {
      fetch("http://localhost:8081/api/analytics")
        .then((res) => res.json())
        .then((json) => setData(json))
        .catch((err) => console.error(err));

      fetch("http://localhost:8081/api/alerts")
        .then((res) => res.json())
        .then((json) => setAlerts(json))
        .catch((err) => console.error(err));
    };

    loadData();

    const interval = setInterval(loadData, 5000);

    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: ["1", "2", "3", "4", "5"],
    datasets: [
      {
        label: "Visitors",
        data: [
          Math.max(data.uniqueVisitors - 20, 0),
          Math.max(data.uniqueVisitors - 15, 0),
          Math.max(data.uniqueVisitors - 10, 0),
          Math.max(data.uniqueVisitors - 5, 0),
          data.uniqueVisitors,
        ],
      },
    ],
  };

  const cardStyle = {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <h1>Store Intelligence Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3>Unique Visitors</h3>
          <h1>{data.uniqueVisitors}</h1>
        </div>

        <div style={cardStyle}>
          <h3>Current Occupancy</h3>
          <h1>{data.currentOccupancy}</h1>
        </div>

        <div style={cardStyle}>
          <h3>Queue Size</h3>
          <h1>{data.queueSize}</h1>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Visitor Trend</h2>
        <Line data={chartData} />
      </div>

      <div
        style={{
          marginTop: "30px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Active Alerts</h2>

        {alerts.length === 0 ? (
          <p>No active alerts</p>
        ) : (
          alerts.map((alert, index) => (
            <div
              key={index}
              style={{
                padding: "12px",
                marginTop: "10px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              ⚠ {alert.type} ({alert.severity})
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;