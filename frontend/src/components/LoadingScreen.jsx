import Logo from "./Logo.jsx";

export default function LoadingScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <Logo />
      <h1 className="text-4xl font-bold tracking-tight">PortSentinel</h1>
      <p role="status" className="text-slate-600 dark:text-slate-400">
        Starting local monitoring
      </p>
    </div>
  );
}