import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ dark, onToggle }) {
  const label = dark ? "Use light theme" : "Use dark theme";
  const Icon = dark ? Sun : Moon;
  return (
    <button onClick={onToggle} aria-label={label} title={label}
      className="fixed right-4 top-4 z-10 cursor-pointer rounded-full border border-slate-300 p-2 dark:border-slate-700">
      <Icon size={20} />
    </button>
  );
}