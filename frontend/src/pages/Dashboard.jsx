import { useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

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
export default function Dashboard({ stats = {}, series = [], feed = [] }) {
  const [source, setSource] = useState("All");
  const events = feed.filter((e) => source === "All" || e.source === source);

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

        <section className={`${card} xl:col-span-2`}>
          <h2 className="font-bold">Live feed</h2>
          <div className="my-3 flex flex-wrap gap-2 text-xs">
            {["All", "USB", "Network", "Security", "System"].map((name) => (
              <button key={name} onClick={() => setSource(name)} aria-pressed={source === name}
                className={`cursor-pointer rounded-full border px-3 py-1 ${
                  source === name ? "border-teal-500 bg-teal-500/20" : "border-slate-400/50"
                }`}>
                {name}
              </button>
            ))}
          </div>
          {events.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No events yet</p>}
          <ul className="space-y-2">
            {events.map(({ id, level, source: from, message, time }) => (
              <li key={id} className="rounded-lg border border-slate-300 p-3 dark:border-slate-700">
                <div className="mb-1 flex gap-2 text-xs">
                  <span className={level === "Medium" ? "text-amber-600 dark:text-amber-300" : "text-sky-600 dark:text-sky-300"}>{level}</span>
                  <span className="text-violet-600 dark:text-violet-300">{from}</span>
                  <span className="ml-auto text-slate-500">{time}</span>
                </div>
                <p className="text-sm font-semibold">{message}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}