const INTERFACES = ["USB", "Ethernet", "HDMI / DisplayPort", "Bluetooth", "Audio"];

function Panel({ title, children }) {
  return (
    <section className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function Dashboard() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <Panel title="Port health">
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {INTERFACES.map((name) => (
              <li key={name} className="flex justify-between py-2">
                <span>{name}</span>
                <span className="text-slate-500 dark:text-slate-400">Not tested</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel title="Recent events">
        <p className="text-sm">No events yet. Start the monitoring agent to see them.</p>
      </Panel>
      <Panel title="Alerts">
        <p className="text-sm">No alerts. Monitoring has not started.</p>
      </Panel>
    </div>
  );
}