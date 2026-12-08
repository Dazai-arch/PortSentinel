export default function SystemInfo({ cards }) {
  const box = "rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-[#141830]";
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">System information</h2>
      {cards.length === 0 ? (
        <p className={`${box} text-sm text-slate-500`}>No system information yet</p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className={box}>
              <h3 className="mb-2 font-semibold text-teal-700 dark:text-teal-300">{c.title}</h3>
              <dl className="space-y-1 text-sm">
                {c.rows.map(([label, value], i) => (
                  <div key={i} className="flex justify-between gap-4">
                    <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
                    <dd className="min-w-0 break-words text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}