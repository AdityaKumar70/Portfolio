export default function Footer() {
  return (
    <footer className="py-10 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display font-extrabold text-xl">
          <span className="gradient-text">Aadi</span>
          <span className="text-ink-muted">.</span>
        </div>

        <div className="font-mono text-xs text-ink-muted text-center">
          Designed &amp; built with ✦ by Aditya Kumar · {new Date().getFullYear()}
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-glow opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-mint-glow" />
          </span>
          Open to opportunities
        </div>
      </div>
    </footer>
  );
}
