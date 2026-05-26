import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-mono font-bold text-lg tracking-tighter flex items-center gap-2">
            <span className="size-3 bg-primary rounded-full" style={{ animation: "pulse-dot 1.6s ease-in-out infinite" }} />
            CAMPUS_CONNECT
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-mono text-muted-foreground">
            <Link to="/feed" className="hover:text-primary transition-colors">/FEED</Link>
            <Link to="/notes" className="hover:text-primary transition-colors">/NOTES</Link>
            <Link to="/events" className="hover:text-primary transition-colors">/EVENTS</Link>
            <Link to="/lost-found" className="hover:text-primary transition-colors">/LOST</Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-mono text-muted-foreground px-4 py-2 hover:text-foreground transition-colors">LOG_IN</Link>
          <Link to="/signup" className="text-sm font-mono bg-primary text-primary-foreground px-5 py-2 font-bold hover:bg-foreground transition-all">
            JOIN_NOW
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            UPGRADE<br />YOUR_CAMPUS
          </h2>
          <Link
            to="/signup"
            className="px-10 py-5 bg-foreground text-background font-black font-mono text-lg hover:bg-primary transition-colors"
          >
            INITIALIZE_NOW_
          </Link>
        </div>
        <div className="flex flex-col md:flex-row justify-between border-t border-border pt-8 gap-4">
          <p className="font-mono text-[10px] text-muted-foreground">© 2026 CAMPUS_CONNECT // ALL RIGHTS RESERVED</p>
          <div className="flex gap-8 font-mono text-[10px] text-muted-foreground">
            <a href="#" className="hover:text-foreground">GITHUB</a>
            <a href="#" className="hover:text-foreground">DISCORD</a>
            <a href="#" className="hover:text-foreground">CHANGELOG</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
