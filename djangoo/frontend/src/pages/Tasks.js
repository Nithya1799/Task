import React, { useState, useEffect } from "react";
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

function Tasks({ user }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [projects, setProjects] = useState([]);
  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);

  // Fetch projects for selection
  useEffect(() => {
    if (user?.role !== 'intern') {
      fetch("http://127.0.0.1:8000/api/projects/")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setProjects(data);
          } else if (data && typeof data === 'object' && data.results) {
            setProjects(data.results);
          } else if (data && typeof data === 'object') {
            setProjects([data]);
          }
        })
        .catch((err) => console.error("Error fetching projects:", err));
    }
  }, [user]);

  // Fetch interns for assignment (Manager/Admin only)
  useEffect(() => {
    if (user?.role !== 'intern') {
      fetch("http://127.0.0.1:8000/api/users/?role=intern")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setInterns(data);
          } else if (data && typeof data === 'object' && data.results) {
            setInterns(data.results);
          } else if (data && typeof data === 'object') {
            setInterns([data]);
          }
        })
        .catch((err) => console.error("Error fetching interns:", err));
    }
  }, [user]);

  // Fetch tasks for Intern view
  useEffect(() => {
    if (user?.role === 'intern') {
      fetch(`http://127.0.0.1:8000/api/tasks/?assigned_to=${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setTasks(data);
          } else if (data && typeof data === 'object' && data.results) {
            setTasks(data.results);
          } else if (data && typeof data === 'object') {
            setTasks([data]);
          }
        })
        .catch((err) => console.error("Error fetching tasks:", err));
    }
  }, [user]);

  // Handle task status update for Interns
  const handleStatusUpdate = async (taskId, newStatus) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/tasks/${taskId}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCsrfToken(),
        },
        credentials: "include",
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      if (response.ok) {
        // Refresh the task list
        fetch(`http://127.0.0.1:8000/api/tasks/?assigned_to=${user.id}`)
          .then((res) => res.json())
          .then((data) => {
            if (Array.isArray(data)) {
              setTasks(data);
            } else if (data && typeof data === 'object' && data.results) {
              setTasks(data.results);
            } else if (data && typeof data === 'object') {
              setTasks([data]);
            }
          });
      } else {
        alert("Error updating task status");
      }
    } catch (error) {
      console.error("Error updating task status:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setMessage("Please enter a task title");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/tasks/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCsrfToken(),
        },
        credentials: "include",
        body: JSON.stringify({
          title,
          description: description.trim(),
          project: projectId,
          assigned_to: assignedTo,
        }),
      });

      if (response.ok) {
        setTitle("");
        setDescription("");
        setMessage("Task created successfully!");
        
        
        window.dispatchEvent(new CustomEvent('taskCreated'));
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || "Failed to create task");
      }
    } catch (error) {
      setMessage("Error creating task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Tasks</h2>
      <p className="text-muted">Welcome, {user?.username} ({user?.role})</p>

      {user?.role === 'intern' && (
        <div className="alert alert-info" role="alert">
          Intern View: You can view and update the status of tasks assigned to you. Only Managers and Admins can create new tasks.
        </div>
      )}
      
      {user?.role === 'manager' && (
        <div className="alert alert-success" role="alert">
          Manager View: You can create tasks and assign them to interns.
        </div>
      )}

      <div className="card-custom card-purple p-4">
        <h5>Create Task</h5>
        {message && (
          <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-danger'}`} role="alert">
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Task Title *</label>
            <input 
              type="text" 
              className="form-control" 
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
          </div>
          {user?.role !== 'intern' && (
            <div className="mb-3">
              <label htmlFor="project" className="form-label">Project</label>
              <select 
                className="form-control" 
                id="project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                required
              >
                <option value="">Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          {user?.role !== 'intern' && (
            <div className="mb-3">
              <label htmlFor="assignedTo" className="form-label">Assign To</label>
              <select 
                className="form-control" 
                id="assignedTo"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
              >
                <option value="">Select an intern</option>
                {interns.map((intern) => (
                  <option key={intern.id} value={intern.id}>
                    {intern.username} ({intern.first_name} {intern.last_name})
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea 
              className="form-control" 
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description (optional)"
              rows="4"
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-light"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Add Task'}
          </button>
        </form>
      </div>

      {/* Intern Task List */}
      {user?.role === 'intern' && tasks.length > 0 && (
        <div className="card-custom card-blue p-4 mt-4">
          <h5>Your Assigned Tasks</h5>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.title}</td>
                    <td>{task.project?.name || 'N/A'}</td>
                    <td>
                      <span className={`badge ${
                        task.status === 'completed' ? 'bg-success' : 
                        task.status === 'in_progress' ? 'bg-warning' : 'bg-secondary'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td>
                      {task.status !== 'completed' && (
                        <button 
                          className="btn btn-success btn-sm"
                          onClick={() => handleStatusUpdate(task.id, 'completed')}
                        >
                          Mark Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;