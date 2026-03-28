import React, { useState, useEffect } from "react";
import axios from "axios";

function Projects({ user }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [projects, setProjects] = useState([]);


  const fetchProjects = () => {
    console.log("Fetching projects with user:", user);
    axios.get("http://127.0.0.1:8000/api/projects/")
      .then((res) => {
        console.log("Projects API response status:", res.status);
        console.log("Projects API response:", res.data);
        console.log("Data type:", typeof res.data);
        console.log("Is array:", Array.isArray(res.data));
        
        // Handle both array and single object responses
        if (Array.isArray(res.data)) {
          console.log("Setting projects array:", res.data);
          setProjects(res.data);
        } else if (res.data && typeof res.data === 'object' && res.data.results) {
          // Handle paginated response
          console.log("Setting projects from results:", res.data.results);
          setProjects(res.data.results);
        } else if (res.data && typeof res.data === 'object') {
          // If it's a single object, convert to array
          console.log("Setting single project:", res.data);
          setProjects([res.data]);
        } else {
          console.log("No projects found, setting empty array");
          setProjects([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setProjects([]);
      });
  };

  useEffect(() => {
    fetchProjects();
  }, []); // fetchProjects is stable, no need to include it


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/projects/", {
        name: name,
        description: description,
      });

      if (res.status === 201) {
        setName("");
        setDescription("");
        fetchProjects(); 
        
        // Trigger dashboard refresh
        window.dispatchEvent(new CustomEvent('projectCreated'));
      } else {
        alert("Error adding project");
      }
    } catch (error) {
      console.error(error);
      alert("Error adding project");
    }
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }
    
    try {
      console.log(`Attempting to delete project with ID: ${id}`);
      const response = await axios.delete(`http://127.0.0.1:8000/api/projects/${id}/`);
      console.log("Delete response:", response);
      
      if (response.status === 204) {
        alert("Project deleted successfully!");
        fetchProjects();
      } else {
        alert("Failed to delete project. Please try again.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      console.error("Error response:", error.response);
      console.error("Error status:", error.response?.status);
      console.error("Error data:", error.response?.data);
      
      if (error.response?.status === 403) {
        alert("You don't have permission to delete this project.");
      } else if (error.response?.status === 404) {
        alert("Project not found.");
      } else if (error.response?.status === 401) {
        alert("Authentication required. Please login again.");
      } else {
        alert("Error deleting project. Please check the console for details.");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Projects</h2>
      <p className="text-muted">Welcome, {user?.username} ({user?.role})</p>

      {user?.role === 'intern' && (
        <div className="alert alert-info" role="alert">
          As an Intern, you can view projects assigned to you. Only Managers and Admins can create new projects.
        </div>
      )}
      
      {user?.role === 'manager' && (
        <div className="alert alert-success" role="alert">
          Manager View: You can create projects and manage all projects you've created.
        </div>
      )}

      {user?.role !== 'intern' && (
        <div className="card p-3 mb-4 shadow">
          <h5>Create Project</h5>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Project Name"
              className="form-control mb-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              placeholder="Description"
              className="form-control mb-2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit" className="btn btn-primary">
              Add Project
            </button>
          </form>
        </div>
      )}

      <div className="row">
        {projects.length === 0 ? (
          <p>No projects available</p>
        ) : (
          projects.map((project) => (
            <div className="col-md-4 mb-3" key={project.id}>
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5 className="card-title">{project.name}</h5>
                  <p className="card-text">{project.description}</p>

                  <button 
                    className="btn btn-success btn-sm me-2"
                    onClick={() => {
                      // Navigate to project details or show more info
                      alert(`Project Details:\nName: ${project.name}\nDescription: ${project.description}\nID: ${project.id}`);
                    }}
                  >
                    View
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Projects;