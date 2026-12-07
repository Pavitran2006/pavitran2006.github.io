import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./SparkleIcon";
import { PORTFOLIO_DATA } from "../data/portfolioData";

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Internship", href: "#internship" },
    { label: "About", href: "#about" },
    { label: "Journal", href: "#journal" },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="relative z-20 w-full">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-6 sm:px-10 pt-7 pb-4 flex items-center justify-between"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#141414] font-display font-extrabold text-lg tracking-tight hover:opacity-85 transition-opacity"
        >
          <BrandMark />
          <span>{PORTFOLIO_DATA.profile.name}</span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden sm:flex items-center gap-8 text-[15px] font-medium text-[#141414]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 hover:opacity-70 transition-opacity after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#141414] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="cursor-pointer relative py-1 hover:opacity-70 transition-opacity after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#141414] hover:after:w-full after:transition-all after:duration-200"
          >
            Resume
          </button>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="sm:hidden p-2 -mr-2 rounded-lg text-[#141414] hover:bg-black/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="sm:hidden mx-6 mb-4 rounded-2xl bg-[#141414] text-white p-5 shadow-xl">
          <div className="flex flex-col gap-3 text-base font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="py-2 px-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="text-left py-2 px-3 rounded-lg bg-[#FFBF3C] text-[#141414] font-bold cursor-pointer"
            >
              Resume &amp; Download PDF
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
