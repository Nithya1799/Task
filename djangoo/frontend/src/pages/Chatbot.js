import React, { useState } from "react";
import "../styles/theme.css";

// Helper function to get CSRF token
const getCsrfToken = () => {
  // Try to get CSRF token from cookie
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'csrftoken') {
      return value;
    }
  }
  return '';
};

function Chatbot({ user }) {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/chatbot/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCsrfToken(),
        },
        credentials: "include",
        body: JSON.stringify({
          message: message
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setResponse(data.reply);
      } else {
        setResponse("Error: Could not get response from chatbot");
      }
    } catch (error) {
      setResponse("Error: Network error occurred");
    }
    setMessage("");
  };

  return (
    <div className="container mt-5">
      <h2>Chatbot</h2>
      <p className="text-muted">Welcome, {user?.username} ({user?.role})</p>

      <div className="card-custom card-black">
        <input
          className="form-control"
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="btn btn-light mt-2" onClick={handleSend}>
          Send
        </button>

        {response && (
          <div className="card-custom card-blue mt-3">
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chatbot;