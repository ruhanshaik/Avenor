import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import FundingModal from "./FundingModal";

const mentorshipLinks = [
  { to: "/mentorship/free-mentorship", label: "Free Mentorship" },
  { to: "/mentorship/video-feedback", label: "Video Feedback" },
  { to: "/mentorship/knowledge-library", label: "Knowledge Library" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [modal, setModal] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="relative mx-auto flex h-14 md:h-16 max-w-7xl items-center px-4">

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground">
            <Link
              to="/about"
              className="hover:text-primary transition-colors cursor-target"
            >
              About
            </Link>

            <Link
              to="/portfolio"
              className="hover:text-primary transition-colors cursor-target"
            >
              Portfolio
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-target">
                Mentorship
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              <div
                className={`absolute left-0 top-full pt-2 transition-all duration-200 ${
                  open
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-1"
                }`}
              >
                <div className="w-56 rounded-xl border border-border bg-card shadow-[var(--shadow-lift)] p-2">
                  {mentorshipLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="block px-3 py-2 rounded-md text-sm hover:bg-secondary transition-colors cursor-target"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/connect"
              className="hover:text-primary transition-colors cursor-target"
            >
              Connect.in
            </Link>
          </nav>
          

          {/* Center Logo */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center z-50"
          >
            <img
              src="/logo.svg"
              alt="Avenor"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Right Side */}
          <div className="ml-auto hidden md:flex items-center gap-3">
            <button
              onClick={() => setModal(true)}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-[var(--primary-hover)] transition-colors font-medium text-sm cursor-target"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden ml-auto cursor-target"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobile && (
        <div className="fixed inset-0 z-[60] bg-background animate-fade-up">

          {/* Mobile Header */}
          <div className="relative flex h-14 items-center px-4 border-b border-border">

            <Link
              to="/"
              className="absolute left-1/2 -translate-x-1/2 flex items-center"
            >
              <img
                src="/logo.svg"
                alt="Avenor"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <button
              className="ml-auto cursor-target"
              onClick={() => setMobile(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="p-5 flex flex-col gap-4 text-base font-medium">

            <Link
              to="/about"
              onClick={() => setMobile(false)}
              className="cursor-target"
            >
              About
            </Link>

            <Link
              to="/portfolio"
              onClick={() => setMobile(false)}
              className="cursor-target"
            >
              Portfolio
            </Link>

            {mentorshipLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobile(false)}
                className="pl-4 text-sm text-muted-foreground cursor-target"
              >
                {l.label}
              </Link>
            ))}

            <Link
              to="/connect"
              onClick={() => setMobile(false)}
              className="cursor-target"
            >
              Connect.in
            </Link>

            <div className="h-px bg-border my-2" />

            <button
              onClick={() => {
                setMobile(false);
                setModal(true);
              }}
              className="mt-2 px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm cursor-target"
            >
              Let's Talk
            </button>

          </nav>
        </div>
      )}

      <FundingModal
        open={modal}
        onClose={() => setModal(false)}
      />
    </>
  );
}