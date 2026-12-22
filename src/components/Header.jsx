import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { logout } = useAuth();
  const { toggleTheme } = useTheme();

  return (
    <div className="header">
      <h3>Workspace</h3>
      <div>
        <button onClick={toggleTheme}>Theme</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}