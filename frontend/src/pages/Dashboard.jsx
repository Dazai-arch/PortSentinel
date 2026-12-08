import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import LiveFeed from "../components/LiveFeed.jsx";
import SystemInfo from "../components/SystemInfo.jsx";

const STATS = [
  ["CPU load", "cpu", "border-t-cyan-400"],
  ["Memory", "memory", "border-t-violet-400"],
  ["Listening ports", "ports", "border-t-sky-400"],
  ["USB events", "usb", "border-t-amber-400"],
  ["Alerts", "alerts", "border-t-rose-400"],
  ["Agent", "agent", "border-t-slate-400"],
];

const CHARTS = [
  ["CPU load (%)", "cpu", "#22d3ee"],
  ["Memory (%)", "memory", "#a78bfa"],
  ["USB events", "usb", "#fbbf24"],
  ["Listening ports", "ports", "#38bdf8"],
];

const card = "rounded-xl border border-slate-300 bg-white p-3 dark:border-slate-800 dark:bg-[#141830]";

// Pass real values from the backend. Nothing is shown until they arrive.
export default function Dashboard({ stats = {}, series = [], feed = [], system = [] }) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">PortSentinel Core</h1>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {STATS.map(([label, key, accent]) => (
          <div key={label} className={`${card} border-t-2 ${accent}`}>
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-xl font-bold">{stats[key] ?? "—"}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <div className="grid content-start gap-3 md:grid-cols-2 xl:col-span-3">
          {CHARTS.map(([title, key, color]) => (
            <section key={key} className={`${card} min-w-0`}>
              <h2 className="mb-2 text-sm font-semibold">{title}</h2>
              {!series.some((point) => point[key] != null) ? (
                <p className="flex h-40 items-center justify-center text-sm text-slate-500">No data yet</p>
              ) : (
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={series}>
                    <XAxis dataKey="time" fontSize={11} stroke="#94a3b8" />
                    <YAxis width={28} fontSize={11} stroke="#94a3b8" allowDecimals={false} />
                    <Tooltip contentStyle={{ background: "#0f172a", border: 0, color: "#fff" }} />
                    <Area type="monotone" dataKey={key} stroke={color} fill={color} fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </section>
          ))}
        </div>

        <LiveFeed feed={feed} />
      </div>

      <SystemInfo cards={system} />
    </div>
  );
}