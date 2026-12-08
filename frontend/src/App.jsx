import { useEffect, useState } from "react";
import DashboardLayout from "./components/DashboardLayout.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import useMonitor from "./hooks/useMonitor.js";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const { ready, stats, series, feed, system } = useMonitor();
  const [page, setPage] = useState("Dashboard");
  const [dark, setDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
      {!ready ? (
        <LoadingScreen />
      ) : (
        <DashboardLayout page={page} onNavigate={setPage}>
          {page === "Dashboard" ? (
            <Dashboard stats={stats} series={series} feed={feed} system={system} />
          ) : (
            <p>This page is not built yet.</p>
          )}
        </DashboardLayout>
      )}
    </>
  );
}