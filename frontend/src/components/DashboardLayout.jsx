import Logo from "./Logo.jsx";

const PAGES = [
  "Dashboard", "Port Discovery", "Port Health Checker", "USB Device Monitor",
  "Network Port Monitor", "Device Inventory", "Live Monitoring", "Security Analysis",
  "Network Scanner", "Event History", "Reports", "Recommendations",
  "Privacy Center", "Agent Management", "Settings",
];

export default function DashboardLayout({ page, onNavigate, children }) {
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-slate-200 p-4 md:w-60 md:shrink-0 md:border-b-0 md:border-r dark:border-slate-800">
        <div className="mb-4 flex items-center gap-2 text-lg font-bold">
          <Logo className="h-9 w-9" /> PortSentinel
        </div>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {PAGES.map((name) => (
            <button key={name} onClick={() => onNavigate(name)}
              aria-current={page === name ? "page" : undefined}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-2 text-left text-sm ${
                page === name
                  ? "bg-teal-700 text-white dark:bg-teal-300 dark:text-slate-950"
                  : "hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}>
              {name}
            </button>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-6 md:p-8">
        <h1 className="mb-6 pr-12 text-2xl font-bold">{page}</h1>
        {children}
      </main>
    </div>
  );
}