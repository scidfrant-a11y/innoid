export default function Footer() {
  return (
    <footer className="bg-background-200 border-t border-background-300">
      <div className="w-full px-6 md:px-10 max-w-[1400px] mx-auto py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs font-mono text-foreground-500">
            © 2026 FORMLAB Studio · All rights reserved.
          </div>
          <div className="flex items-center gap-5 text-xs text-foreground-600">
            <a href="#" className="hover:text-foreground-950 cursor-pointer">Privacy</a>
            <a href="#" className="hover:text-foreground-950 cursor-pointer">Terms</a>
            <a href="#" className="hover:text-foreground-950 cursor-pointer">NDA Template</a>
            <div className="flex items-center gap-2">
              <span className="relative w-1.5 h-1.5 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500 status-dot"></span>
              </span>
              <span className="font-mono uppercase tracking-widest text-accent-700 text-[10px]">
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}