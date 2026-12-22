import { createContext, useContext, useState, useMemo } from "react";

const ProjectContext = createContext();

export const useProjects = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    { id: 1, name: "AI Dashboard", status: "Active" },
    { id: 2, name: "CRM System", status: "Pending" },
  ]);

  // ✅ ADD PROJECT
  const addProject = (name) => {
    const newProject = {
      id: Date.now(),
      name,
      status: "Active",
    };

    setProjects((prev) => [...prev, newProject]);
  };

  // ✅ DELETE PROJECT (FIXED)
  const deleteProject = (id) => {
    setProjects((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      return updated;
    });
  };

  // ✅ UPDATE STATUS (FIXED)
  const updateStatus = (id, status) => {
    setProjects((prev) => {
      const updated = prev.map((p) =>
        p.id === id ? { ...p, status } : p
      );
      return updated;
    });
  };

  const value = useMemo(
    () => ({
      projects,
      addProject,
      deleteProject,
      updateStatus,
    }),
    [projects]
  );

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};