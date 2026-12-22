import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import { NotificationProvider } from "../context/NotificationContext";
import { ProjectProvider } from "../context/ProjectContext";

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>
          <ProjectProvider>{children}</ProjectProvider>
        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}