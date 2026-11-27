import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Documents", href: "#documents" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background-50/85 backdrop-blur-md border-b border-background-200"
          : "bg-transparent"
      }`}
    >
      <div className="w-full px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 cursor-pointer group">
          <div className="w-9 h-9 flex items-center justify-center clip-hexagon bg-primary-500 text-background-50">
            <i className="ri-box-3-line text-lg"></i>
          </div>
          <div className="leading-tight">
            <div className="font-heading text-[15px] font-semibold text-foreground-950 tracking-tight">
              innodisk ID Verification
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-foreground-500">
              Industrial Design / Service Portal
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm text-foreground-700 hover:text-foreground-950 rounded-md hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-background-200 bg-background-50">
            <span className="relative w-2 h-2 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-accent-500 status-dot"></span>
            </span>
            <span className="text-[11px] font-mono uppercase tracking-widest text-accent-700">
              Operational
            </span>
          </div>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary-500 text-background-50 text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            提交需求
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>

        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-md border border-background-200 text-foreground-800 cursor-pointer"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="menu"
        >
          <i className={`text-lg ${mobileOpen ? "ri-close-line" : "ri-menu-line"}`}></i>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-background-200 bg-background-50">
          <div className="px-6 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="px-2 py-2 text-sm text-foreground-800 hover:bg-background-100 rounded-md cursor-pointer"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#services"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary-500 text-background-50 text-sm font-medium cursor-pointer whitespace-nowrap"
            >
              提交需求 <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}