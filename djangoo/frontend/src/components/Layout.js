import React from "react";
import "../styles/Dashboard.css";

function Layout({ children }) {
  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">TaskFlow</h2>

        <ul>
          <li className="active">Dashboard</li>
          <li>Projects</li>
          <li>Tasks</li>
          <li>Analytics</li>
          <li>Chatbot</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        {/* Topbar */}
        <div className="topbar">
          <input placeholder="Search tasks, projects..." />
          <div className="profile">Admin</div>
        </div>

        <div className="content">{children}</div>
      </div>
    </div>
  );
}

export default Layout;
