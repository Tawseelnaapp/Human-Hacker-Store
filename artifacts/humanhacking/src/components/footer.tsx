export function Footer() {
  return (
    <footer className="bg-black py-12 px-6 border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 rounded bg-primary/10 border border-primary/50 flex items-center justify-center">
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>
            <span className="font-black text-lg tracking-tighter uppercase text-white font-mono">
              Human<span className="text-primary">Hacking</span>
            </span>
          </div>
          <p className="text-muted-foreground text-sm font-mono max-w-sm">
            Advanced biological optimization systems. <br/>
            Not evaluated by the FDA. Proceed at optimal capacity.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-mono uppercase text-sm font-bold tracking-widest mb-4">Systems</h4>
          <ul className="space-y-2 text-sm text-muted-foreground font-mono">
            <li><a href="#" className="hover:text-primary transition-colors">Neural</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Metabolic</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Physical</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-mono uppercase text-sm font-bold tracking-widest mb-4">Secure Link</h4>
          <ul className="space-y-2 text-sm text-muted-foreground font-mono">
            <li><a href="#" className="hover:text-primary transition-colors">Contact Lab</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground font-mono">
        <p>© {new Date().getFullYear()} HumanHacking.org. All rights reserved.</p>
        <p className="mt-2 md:mt-0">SYS_V: 1.0.4 // STATUS: OPTIMAL</p>
      </div>
    </footer>
  );
}
