import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Login from "../components/Login";
import Projects from "./Projects";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return <Login />;

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main">
        <Header />
        <div className="content">
          <Projects />
        </div>
      </div>
    </div>
  );
}