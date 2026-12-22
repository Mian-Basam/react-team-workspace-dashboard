import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <div className="sidebar">
      <h2>Workspace</h2>
      <p>{user?.role}</p>
      <button>Dashboard</button>
      <button>Projects</button>
      {user?.role === "admin" && <button>Admin Panel</button>}
    </div>
  );
}