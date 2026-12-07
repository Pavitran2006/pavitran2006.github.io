import React from "react";
import { ArrowRight, Briefcase, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA, ProjectCaseStudy } from "../data/portfolioData";
import { FinanceNerMockup } from "./WorkCardVisuals";

interface InternshipSectionProps {
  onSelectStudy: (study: ProjectCaseStudy) => void;
}

export const InternshipSection: React.FC<InternshipSectionProps> = ({
  onSelectStudy,
}) => {
  const internshipStudy = PORTFOLIO_DATA.caseStudies.find(
    (c) => c.kind === "internship"
  );

  if (!internshipStudy) return null;

  return (
    <section
      id="internship"
      className="bg-[#FAFAFA] border-t border-neutral-200/80 py-16 sm:py-22"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#EC4899]">
              <Briefcase className="w-4 h-4" />
              INTERNSHIP EXPERIENCE
            </div>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-[2.25rem] tracking-[-0.03em] text-[#141414]">
              {internshipStudy.organization} — {internshipStudy.role}
            </h2>
          </div>

          <span className="inline-flex items-center self-start md:self-auto px-3.5 py-1.5 rounded-full bg-[#FFBF3C]/30 border border-[#FFBF3C] font-mono text-xs font-extrabold text-[#141414]">
            {internshipStudy.timeframe}
          </span>
        </div>

        {/* Two-Column Internship Showcase: items-center + no justify-between so card has zero vertical gap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Detailed Internship Breakdown */}
          <div className="lg:col-span-6 rounded-2xl bg-white border border-neutral-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-pink-700 font-mono text-[11px] font-bold uppercase tracking-wider">
                Industry Internship · AI &amp; NLP
              </span>

              <h3 className="mt-4 font-display font-extrabold text-2xl text-[#141414]">
                Extracting structured financial intelligence from raw corporate filings.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                {internshipStudy.overview}
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Key Internship Contributions
                </div>
                {internshipStudy.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-neutral-800 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {internshipStudy.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-neutral-100 border border-neutral-200 font-mono text-[11px] font-semibold text-neutral-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectStudy(internshipStudy)}
                className="cursor-pointer group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-neutral-800 text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                <span>Open Case Study</span>
                <ArrowRight className="w-4 h-4 text-[#FFBF3C] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right: Compact Finance Insight NER Sunset Card (zero artificial vertical gap) */}
          <article
            onClick={() => onSelectStudy(internshipStudy)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectStudy(internshipStudy);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open case study for ${internshipStudy.title}`}
            className="lg:col-span-6 work-card group cursor-pointer rounded-2xl card-gradient-sunset text-white overflow-hidden flex flex-col px-7 pt-7 sm:px-8 sm:pt-8 shadow-sm hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFBF3C]"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display font-extrabold text-2xl sm:text-[1.75rem] tracking-tight text-white">
                  {internshipStudy.title}
                </h3>
                <span className="p-1.5 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-white/90 font-medium">
                <span className="font-bold text-white">
                  {internshipStudy.subtitlePrefix}
                </span>{" "}
                — {internshipStudy.shortDesc}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {internshipStudy.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/25 text-white/95 border border-white/15 backdrop-blur-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <FinanceNerMockup />
          </article>
        </div>
      </div>
    </section>
  );
};

