import { Link } from "wouter";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded bg-primary/10 border border-primary/50 flex items-center justify-center group-hover:bg-primary transition-colors">
            <div className="w-3 h-3 bg-primary rounded-full group-hover:bg-black transition-colors" />
          </div>
          <span className="font-black text-xl tracking-tighter uppercase text-white font-mono">
            Human<span className="text-primary">Hacking</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-mono uppercase tracking-widest text-muted-foreground">
          <a href="#science" className="hover:text-primary transition-colors">Protocol</a>
          <a href="#products" className="hover:text-primary transition-colors">Inventory</a>
        </div>

        <a 
          href="#products" 
          className="hidden md:inline-flex px-4 py-2 bg-white/5 border border-white/10 hover:border-primary text-white font-mono text-xs uppercase tracking-widest hover:text-primary hover:bg-primary/5 transition-all"
        >
          Initialize
        </a>
      </div>
    </nav>
  );
}
