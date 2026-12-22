import { useProjects } from "../context/ProjectContext";
import { useNotification } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Projects() {
  const { projects, addProject, deleteProject, updateStatus } = useProjects();
  const { addNotification } = useNotification();
  const { user } = useAuth();

  const [search, setSearch] = useState("");
  const [newProject, setNewProject] = useState("");
  const [showForm, setShowForm] = useState(false);

  // ✅ Filter projects safely
  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Add project handler
  const handleAdd = () => {
    if (!newProject.trim()) {
      addNotification("Enter project name", "error");
      return;
    }

    addProject(newProject);
    addNotification(`Project ${newProject} created`);

    setNewProject("");
    setShowForm(false);
  };

  return (
    <div className="projects-container">
      {/* ===== HEADER ===== */}
      <div className="projects-header">
        <h2>Projects</h2>

        {user?.role !== "member" && (
          <button
            className="add-btn"
            onClick={() => setShowForm((prev) => !prev)}
          >
            + New Project
          </button>
        )}
      </div>

      {/* ===== CREATE FORM ===== */}
      {showForm && (
        <div className="project-form">
          <input
            placeholder="Enter project name..."
            value={newProject}
            onChange={(e) => setNewProject(e.target.value)}
          />

          <button
            className="create-btn"
            onClick={handleAdd}
            disabled={!newProject.trim()} // ✅ prevents empty submit
          >
            Create
          </button>
        </div>
      )}

      {/* ===== SEARCH ===== */}
      <input
        className="search-input"
        placeholder="🔍 Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ===== EMPTY STATE ===== */}
      {filtered.length === 0 && (
        <p className="empty">No projects yet 🚀</p>
      )}

      {/* ===== PROJECT GRID ===== */}
      <div className="project-grid">
        {filtered.map((p) => (
          <div key={p.id} className="project-card">
            {/* HEADER */}
            <div className="card-header">
              <h3>{p.name}</h3>

              <span
                className={`status ${
                  p.status?.toLowerCase() || "active"
                }`}
              >
                {p.status || "Active"}
              </span>
            </div>

            {/* ACTIONS */}
            {user?.role !== "member" && (
              <div className="card-actions">
                <button
                  className="complete-btn"
                  onClick={() => {
                    updateStatus(p.id, "Completed");
                    addNotification(`${p.name} marked completed`);
                  }}
                >
                  ✔ Complete
                </button>

                <button
                  className="delete-btn"
                  onClick={() => {
                    const confirmDelete = window.confirm(
                      `Delete project "${p.name}"?`
                    );

                    if (!confirmDelete) return;

                    deleteProject(p.id);
                    addNotification("Project deleted", "error");
                  }}
                >
                  🗑 Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}