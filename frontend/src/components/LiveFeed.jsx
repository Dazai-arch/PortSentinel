import { useState } from "react";
import { Search } from "lucide-react";

const SOURCES = ["All", "USB", "Network", "Security", "System"];

export default function LiveFeed({ feed }) {
  const [source, setSource] = useState("All");
  const [query, setQuery] = useState("");
  const text = query.trim().toLowerCase();

  const events = feed.filter(
    (e) =>
      (source === "All" || e.source === source) &&
      `${e.message} ${e.source} ${e.level} ${e.time}`.toLowerCase().includes(text)
  );

  return (
    <div className="relative h-[32rem] xl:col-span-2 xl:h-auto">
      <section className="absolute inset-0 flex flex-col rounded-xl border border-slate-300 bg-white p-3 dark:border-slate-800 dark:bg-[#141830]">
        <div className="flex items-baseline justify-between">
          <h2 className="font-bold">Live feed</h2>
          <span className="text-xs text-slate-500">{events.length} of {feed.length}</span>
        </div>

        <label className="mt-3 flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 focus-within:border-teal-500 dark:border-slate-700">
          <Search size={16} className="text-slate-500" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, e.g. TCP 5173" aria-label="Search events"
            className="w-full bg-transparent text-sm outline-none" />
        </label>

        <div className="my-3 flex flex-wrap gap-2 text-xs">
          {SOURCES.map((name) => (
            <button key={name} onClick={() => setSource(name)} aria-pressed={source === name}
              className={`cursor-pointer rounded-full border px-3 py-1 ${
                source === name ? "border-teal-500 bg-teal-500/20" : "border-slate-400/50"
              }`}>
              {name}
            </button>
          ))}
        </div>

        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-2 [scrollbar-color:#14b8a680_transparent] [scrollbar-width:thin]">
          {events.length === 0 && (
            <li className="py-8 text-center text-sm text-slate-500">
              {feed.length === 0 ? "No events yet" : "No events match your search"}
            </li>
          )}
          {events.map((e) => (
            <li key={e.id} className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700">
              <div className="flex gap-2 text-xs">
                <span className="text-sky-600 dark:text-sky-300">{e.level}</span>
                <span className="text-violet-600 dark:text-violet-300">{e.source}</span>
                <span className="ml-auto text-slate-500">{e.time}</span>
              </div>
              <p className="break-words text-sm font-semibold">{e.message}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}