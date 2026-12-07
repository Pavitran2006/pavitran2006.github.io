import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA, ProjectCaseStudy } from "../data/portfolioData";
import { GeoAttendanceMockup, UebaSecurityMockup } from "./WorkCardVisuals";

interface WorkSectionProps {
  onSelectStudy: (study: ProjectCaseStudy) => void;
}

type AcademicFilter = "All" | "Cybersecurity & Data" | "Full-Stack & IoT";

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectStudy }) => {
  const [activeFilter, setActiveFilter] = useState<AcademicFilter>("All");

  const categories: AcademicFilter[] = [
    "All",
    "Full-Stack & IoT",
    "Cybersecurity & Data",
  ];

  const academicStudies = PORTFOLIO_DATA.caseStudies.filter(
    (c) => c.kind === "academic"
  );

  // Put Smart Attendance (Cobalt) on left and UEBA (Dark Obsidian) on right
  const orderedStudies = [...academicStudies].sort((a, b) => {
    if (a.theme === "cobalt" && b.theme === "obsidian") return -1;
    if (a.theme === "obsidian" && b.theme === "cobalt") return 1;
    return 0;
  });

  const filtered =
    activeFilter === "All"
      ? orderedStudies
      : orderedStudies.filter((c) => c.category === activeFilter);

  return (
    <section id="work" className="bg-white py-16 sm:py-22">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider text-[#4B6BF5] mb-1.5">
              ACADEMIC PROJECTS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-[2.25rem] tracking-[-0.03em] text-[#141414]">
              Work I&apos;ve Done
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-xl">
              Academic software engineering builds across Java, GPS Geo-Fencing, ML
              anomaly detection, and distributed telemetry — click either card for the
              full architecture breakdown.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${activeFilter === cat
                  ? "bg-[#141414] text-white shadow-xs"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Two Academic Project Cards side-by-side without vertical gap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {filtered.map((study) => {
            const isCobalt = study.theme === "cobalt";
            return (
              <article
                key={study.id}
                onClick={() => onSelectStudy(study)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectStudy(study);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${study.title}`}
                className={`work-card group cursor-pointer rounded-2xl overflow-hidden flex flex-col px-7 pt-7 sm:px-8 sm:pt-8 shadow-sm hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFBF3C] ${isCobalt
                  ? "card-gradient-cobalt text-white"
                  : "card-dark-obsidian text-white border border-neutral-800"
                  }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display font-extrabold text-2xl sm:text-[1.75rem] tracking-tight text-white">
                      {study.title}
                    </h3>
                    <span className="p-1.5 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/90 font-medium">
                    <span className="font-bold text-white">
                      {study.subtitlePrefix}
                    </span>{" "}
                    — {study.shortDesc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/25 text-white/95 border border-white/15 backdrop-blur-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {isCobalt ? <GeoAttendanceMockup /> : <UebaSecurityMockup />}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
