import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = ({ user }) => {
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  
  const fetchDashboard = () => {
    console.log("Fetching dashboard with user:", user);
    axios.get("http://127.0.0.1:8000/api/dashboard/")
      .then((res) => {
        console.log("Dashboard API response status:", res.status);
        console.log("Dashboard API response:", res.data);
        setTotalProjects(res.data.total_projects);
        setTotalTasks(res.data.total_tasks);
        setCompletedCount(res.data.completed_tasks);
        setPendingCount(res.data.pending_tasks);
      })
      .catch((err) => {
        console.error("Dashboard error:", err);
        // Set default values on error
        setTotalProjects(0);
        setTotalTasks(0);
        setCompletedCount(0);
        setPendingCount(0);
      });
  };

  
  useEffect(() => {
    fetchDashboard();
    
    
    const handleTaskCreated = () => {
      fetchDashboard();
    };
    
    const handleProjectCreated = () => {
      fetchDashboard();
    };
    
    window.addEventListener('taskCreated', handleTaskCreated);
    window.addEventListener('projectCreated', handleProjectCreated);
    
    return () => {
      window.removeEventListener('taskCreated', handleTaskCreated);
      window.removeEventListener('projectCreated', handleProjectCreated);
    };
  }, []); // fetchDashboard is stable, no need to include it

  const pieData = [
    { name: "Completed", value: completedCount },
    { name: "Pending", value: pendingCount },
  ];

  const barData = [
    { name: "Projects", value: totalProjects },
    { name: "Tasks", value: totalTasks },
    { name: "Completed", value: completedCount },
    { name: "Pending", value: pendingCount },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Welcome back, {user?.username} 👋</h1>
      <p style={{ color: "#666", marginBottom: "30px" }}>Role: <strong>{user?.role}</strong></p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div style={cardStyle("#7c3aed")}>
          <h2>{totalProjects}</h2>
          <p>Total Projects</p>
        </div>

        <div style={cardStyle("#2563eb")}>
          <h2>{totalTasks}</h2>
          <p>Total Tasks</p>
        </div>

        <div style={cardStyle("#16a34a")}>
          <h2>{completedCount}</h2>
          <p>Completed</p>
        </div>

        <div style={cardStyle("#dc2626")}>
          <h2>{pendingCount}</h2>
          <p>Pending</p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "50px",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        
        <div style={{ width: "45%", height: 350 }}>
          <h3>Task Status</h3>

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={110}
                innerRadius={60}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={index === 0 ? "#16a34a" : "#dc2626"}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ width: "45%", height: 350 }}>
          <h3>Overview</h3>

          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};


const cardStyle = (bgColor) => ({
  background: bgColor,
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  width: "220px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
});

export default Dashboard;