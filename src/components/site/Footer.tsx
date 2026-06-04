import { Link } from "@tanstack/react-router";
import { Twitter, Linkedin, Github, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-24">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_3fr]">
          <div>
            <Link to="/" className="flex items-center cursor-target">
              <img src="/logo.svg" alt="Avenor" className="h-10 w-auto" />
            </Link>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">Structured venture intelligence for founders and investors.</p>
          </div>
          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
            {[
              ["Features", "/"],
              ["Portfolio", "/portfolio"],
              ["Mentorship", "/mentorship/free-mentorship"],
              ["About", "/about"],
              ["Contact", "/connect"],
            ].map(([label, to]) => (
              <Link key={label} to={to} className="text-muted-foreground hover:text-foreground transition-colors cursor-target">{label}</Link>
            ))}
          </nav>
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Copyright */}
          <p className="text-xs text-muted-foreground">© 2026 Avenor. All rights reserved.</p>
          
          {/* Center: Built with love */}
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Built with <span className="text-black text-base">🖤</span> by 
            <a 
              href="https://gmitech.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-colors cursor-target font-large"
            >
              Gmitech.in
            </a>
          </p>
          
          {/* Right: Social Icons */}
          <div className="flex gap-3 text-muted-foreground">
            {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="hover:text-primary transition-colors cursor-target"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}