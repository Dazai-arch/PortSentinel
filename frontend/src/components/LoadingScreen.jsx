import Logo from "./Logo.jsx";

const styles = `
@keyframes sweep { to { transform: rotate(360deg); } }
@keyframes ripple { from { transform: scale(.55); opacity: .8; } to { transform: scale(1.25); opacity: 0; } }
@keyframes slide { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
@media (prefers-reduced-motion: reduce) { .loader * { animation: none !important; } }
`;

export default function LoadingScreen() {
  return (
    <div className="loader relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-100 px-6 text-center dark:bg-[#0b0e1c]">
      <style>{styles}</style>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(45,212,191,0.18),transparent_55%)]" />

      <div className="relative flex h-64 w-64 items-center justify-center">
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute inset-0 rounded-full border border-teal-500/50"
            style={{ animation: `ripple 3s ${i}s ease-out infinite backwards` }} />
        ))}
        <span className="absolute inset-4 rounded-full border border-teal-500/30" />
        <span className="absolute inset-4 rounded-full bg-[conic-gradient(from_0deg,transparent_65%,rgba(45,212,191,0.55))]"
          style={{ animation: "sweep 2s linear infinite" }} />
        <span className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-[0_0_50px_rgba(45,212,191,0.35)] dark:bg-[#141830]">
          <Logo />
        </span>
      </div>

      <h1 className="relative mt-8 text-4xl font-bold tracking-tight">PortSentinel</h1>
      <p role="status" className="relative mt-2 text-slate-600 dark:text-slate-400">
        Loading your dashboard
      </p>
      <div className="relative mt-6 h-1 w-56 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-800">
        <span className="block h-full w-1/3 rounded-full bg-gradient-to-r from-teal-400 to-sky-400"
          style={{ animation: "slide 1.4s ease-in-out infinite" }} />
      </div>
    </div>
  );
}