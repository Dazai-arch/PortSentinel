export default function Logo({ className = "h-28 w-28" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="PortSentinel logo">
      <path
        d="M60 8 104 24v32c0 28-18 46-44 56C34 102 16 84 16 56V24Z"
        className="fill-teal-600/10 stroke-teal-700 dark:fill-teal-300/10 dark:stroke-teal-300"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <rect x="32" y="46" width="56" height="26" rx="13" fill="none" strokeWidth="5"
        className="stroke-slate-900 dark:stroke-white" />
      {[45, 55, 65, 75].map((x, i) => (
        <circle key={x} cx={x} cy="59" r="3.5"
          className="fill-teal-700 motion-safe:animate-pulse dark:fill-teal-300"
          style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
    </svg>
  );
}