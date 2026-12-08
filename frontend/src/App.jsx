import { useEffect, useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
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
      <button
        onClick={() => setDark(!dark)}
        className="fixed right-4 top-4 cursor-pointer rounded-md border border-slate-400 px-3 py-1 text-sm"
      >
        {dark ? "Use light theme" : "Use dark theme"}
      </button>
      {loading ? <LoadingScreen /> : <h1 className="p-8 text-3xl font-bold">Dashboard</h1>}
    </>
  );
}