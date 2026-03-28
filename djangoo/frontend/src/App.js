import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import axios from "axios";
import Login from "./pages/Login";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Chatbot from "./pages/Chatbot";
import Dashboard from "./pages/Dashboard";
import './theme.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check for existing token and set up authorization header
    const token = localStorage.getItem("token");
    if (token && user) {
      axios.defaults.headers.common['Authorization'] = `Token ${token}`;
    }

    if(theme === "dark") document.body.classList.add("dark");
    else document.body.classList.remove("dark");
  }, [theme, user]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  if (!user) return <Login setUser={setUser} theme={theme} />;

  return (
    <Router>
      <div className="container mt-3">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 rounded p-2">
          <Link className="navbar-brand" to="/">Task Manager</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/projects">Projects</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/tasks">Tasks</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/chatbot">Chatbot</Link></li>
            </ul>
            <button className="btn btn-outline-secondary me-2" onClick={()=>setTheme(theme==="light"?"dark":"light")}>
              {theme==="light" ? "Dark Mode" : "Light Mode"}
            </button>
            <span className="me-2 text-muted">Welcome, {user?.username} ({user?.role})</span>
            <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard theme={theme} user={user} />} />
          <Route path="/projects" element={<Projects theme={theme} user={user} />} />
          <Route path="/tasks" element={<Tasks theme={theme} user={user} />} />
          <Route path="/chatbot" element={<Chatbot theme={theme} user={user} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
