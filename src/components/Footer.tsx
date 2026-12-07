import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { BrandMark, FooterPinkStarburst } from "./SparkleIcon";

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const { profile } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#FFC03D] text-[#141414] pt-16 pb-12 sm:pt-20 sm:pb-14">
      <FooterPinkStarburst />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] text-[#FFBF3C] font-mono text-[11px] font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {profile.availabilityStatus}
            </span>

            <h2 className="mt-5 font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.03] text-[#141414]">
              Let&apos;s build dependable software &amp; AI systems together.
            </h2>

            <p className="mt-4 text-sm sm:text-base font-medium text-[#141414]/85 max-w-xl">
              Seeking entry-level Software Developer roles and engineering
              opportunities where Java, SQL, AI/NLP, and clean architecture make
              an impact.
            </p>

            {/* Primary Contact Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#141414] hover:bg-neutral-800 text-white text-sm font-bold transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4 text-[#FFBF3C]" />
                <span>{profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/80 hover:bg-white text-[#141414] text-sm font-bold transition-colors border border-[#141414]/15"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#4B6BF5] hover:bg-[#3f5ce0] text-white text-sm font-bold transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Resume PDF</span>
              </button>
            </div>
          </div>

          {/* Direct Links Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-[#141414]/10 p-6 shadow-md space-y-3.5 text-sm">
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-amber-50 transition-colors font-semibold"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#4B6BF5]" />
                  Phone
                </span>
                <span className="font-mono text-xs sm:text-sm">
                  {profile.phone}
                </span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-amber-50 transition-colors font-semibold"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#4B6BF5]" />
                  LinkedIn
                </span>
                <span className="font-mono text-xs sm:text-sm">
                  {profile.linkedinHandle}
                </span>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-amber-50 transition-colors font-semibold"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#4B6BF5]" />
                  GitHub
                </span>
                <span className="font-mono text-xs sm:text-sm">
                  {profile.githubHandle}
                </span>
              </a>

              <div className="flex items-center justify-between p-2.5 rounded-xl text-neutral-700 font-semibold">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#EC4899]" />
                  Based In
                </span>
                <span className="text-xs sm:text-sm">{profile.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-[#141414]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#141414]/80">
          <div className="inline-flex items-center gap-2">
            <BrandMark size="sm" />
            <span>{profile.name} · B.E. Computer Science &amp; Engineering</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#work" className="hover:underline">
              Work
            </a>
            <a href="#internship" className="hover:underline">
              Internship
            </a>
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#journal" className="hover:underline">
              Journal
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer hover:underline"
            >
              Resume
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
