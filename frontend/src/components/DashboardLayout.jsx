import Logo from "./Logo.jsx";

const MAIN = ["Dashboard", "Port Discovery", "USB Device Monitor", "Network Port Monitor",
  "Live Monitoring", "Security Analysis", "Reports"];
const MORE = ["Port Health Checker", "Device Inventory", "Network Scanner", "Event History",
  "Recommendations", "Privacy Center", "Agent Management", "Settings"];

export default function DashboardLayout({ page, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0b0e1c]">
      <header className="flex min-h-16 flex-wrap items-center gap-2 border-b border-slate-300 py-2 pl-4 pr-16 dark:border-slate-800">
        <div className="mr-3 flex items-center gap-2 font-bold">
          <Logo className="h-8 w-8" /> PortSentinel
        </div>
        <nav className="flex flex-wrap items-center gap-1 text-sm">
          {MAIN.map((name) => (
            <button key={name} onClick={() => onNavigate(name)}
              aria-current={page === name ? "page" : undefined}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 ${
                page === name ? "border-teal-500 bg-teal-500/15 font-semibold" : "border-transparent"
              }`}>
              {name}
            </button>
          ))}
          <select aria-label="More pages" value={MORE.includes(page) ? page : ""}
            onChange={(e) => onNavigate(e.target.value)}
            className="rounded-lg bg-slate-100 px-2 py-1.5 dark:bg-[#0b0e1c]">
            <option value="" disabled>More</option>
            {MORE.map((name) => <option key={name}>{name}</option>)}
          </select>
        </nav>
      </header>
      <main className="p-4">
        {page !== "Dashboard" && <h1 className="mb-4 text-2xl font-bold">{page}</h1>}
        {children}
      </main>
    </div>
  );
}