import AppProviders from "./providers/AppProviders";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <AppProviders>
      <Dashboard />
    </AppProviders>
  );
}