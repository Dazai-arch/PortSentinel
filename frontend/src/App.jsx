import { useEffect, useState } from "react";
import DashboardLayout from "./components/DashboardLayout.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("Dashboard");
  const [dark, setDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Temporary delay. Replace with a real backend check later.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
      {loading ? (
        <LoadingScreen />
      ) : (
        <DashboardLayout page={page} onNavigate={setPage}>
          {page === "Dashboard" ? <Dashboard /> : <p>This page is not built yet.</p>}
        </DashboardLayout>
      )}
    </>
  );
}