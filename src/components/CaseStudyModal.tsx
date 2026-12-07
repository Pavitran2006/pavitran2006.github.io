import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  FolderGit2,
  Layers,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA, ProjectCaseStudy } from "../data/portfolioData";

interface CaseStudyModalProps {
  study: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectStudy: (study: ProjectCaseStudy) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  study,
  onClose,
  onSelectStudy,
}) => {
  const [activeStageId, setActiveStageId] = useState<string>("");

  useEffect(() => {
    if (study && study.architectureStages.length > 0) {
      setActiveStageId(study.architectureStages[0].id);
    }
  }, [study]);

  useEffect(() => {
    if (!study) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [study, onClose]);

  if (!study) return null;

  const allStudies = PORTFOLIO_DATA.caseStudies;
  const currentIdx = allStudies.findIndex((s) => s.id === study.id);
  const prevStudy =
    allStudies[(currentIdx - 1 + allStudies.length) % allStudies.length];
  const nextStudy = allStudies[(currentIdx + 1) % allStudies.length];

  const activeStage =
    study.architectureStages.find((s) => s.id === activeStageId) ??
    study.architectureStages[0];

  const bannerClass =
    study.theme === "sunset"
      ? "card-gradient-sunset"
      : study.theme === "cobalt"
        ? "card-gradient-cobalt"
        : "card-dark-obsidian";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Colored Banner */}
        <div className={`${bannerClass} text-white px-6 py-7 sm:px-9 sm:py-9 shrink-0`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-mono font-semibold">
                {study.kind === "internship" ? (
                  <Briefcase className="w-3.5 h-3.5 text-[#FFBF3C]" />
                ) : (
                  <FolderGit2 className="w-3.5 h-3.5 text-[#FFBF3C]" />
                )}
                <span>{study.organization}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-black/25 text-xs font-mono font-bold uppercase tracking-wide text-[#FFBF3C]">
                {study.kind === "internship" ? "Internship Project" : "Academic Project"}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="cursor-pointer p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2
            id="case-study-title"
            className="mt-4 font-display font-extrabold text-2xl sm:text-4xl tracking-tight"
          >
            {study.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-white/90 max-w-2xl">
            {study.shortDesc}
          </p>

          {/* Metadata strip */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-white/20 text-xs">
            <div>
              <div className="text-white/65 font-mono uppercase">Role</div>
              <div className="mt-0.5 font-bold text-sm">{study.role}</div>
            </div>
            <div>
              <div className="text-white/65 font-mono uppercase">Timeline</div>
              <div className="mt-0.5 font-bold text-sm">{study.timeframe}</div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-white/65 font-mono uppercase">Domain</div>
              <div className="mt-0.5 font-bold text-sm">{study.category}</div>
            </div>
          </div>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="modal-scroll overflow-y-auto px-6 py-7 sm:px-9 sm:py-8 space-y-8 text-[#141414]">
          {/* Overview + Problem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-5">
              <h3 className="font-display font-bold text-base mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#4B6BF5]" />
                Project Overview
              </h3>
              <p className="text-sm leading-relaxed text-neutral-700">
                {study.overview}
              </p>
            </div>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-5">
              <h3 className="font-display font-bold text-base mb-2 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-amber-700" />
                Problem Statement
              </h3>
              <p className="text-sm leading-relaxed text-neutral-700">
                {study.problemStatement}
              </p>
            </div>
          </div>

          {/* Interactive Architecture Flow */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-extrabold text-lg">
                Interactive System Architecture
              </h3>
              <span className="text-xs font-mono text-neutral-500">
                Click any stage to inspect its role
              </span>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                study.architectureStages.length === 5
                  ? "lg:grid-cols-5"
                  : "lg:grid-cols-4"
              } gap-3`}
            >
              {study.architectureStages.map((stage) => {
                const isSelected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`cursor-pointer text-left rounded-xl p-4 border transition-all ${isSelected
                      ? "bg-[#141414] text-white border-[#141414] shadow-md"
                      : "bg-white text-[#141414] border-neutral-200 hover:border-neutral-400"
                      }`}
                  >
                    <div
                      className={`font-mono text-[11px] font-bold ${isSelected ? "text-[#FFBF3C]" : "text-[#4B6BF5]"
                        }`}
                    >
                      STEP {stage.step}
                    </div>
                    <div className="mt-1 font-display font-bold text-sm">
                      {stage.label}
                    </div>
                    <div
                      className={`mt-1 text-[11px] font-mono ${isSelected ? "text-neutral-300" : "text-neutral-500"
                        }`}
                    >
                      {stage.tech}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active stage detail panel */}
            <div className="mt-3 rounded-xl bg-neutral-100 border border-neutral-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="inline-block font-mono text-[11px] font-bold uppercase text-[#4B6BF5]">
                  Stage {activeStage.step} · {activeStage.tech}
                </span>
                <p className="mt-1 text-sm text-neutral-800 leading-relaxed">
                  {activeStage.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Engineering Approach */}
          <div>
            <h3 className="font-display font-extrabold text-lg mb-3">
              Engineering Implementation
            </h3>
            <ul className="space-y-3">
              {study.engineeringApproach.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-neutral-200 p-4 bg-white"
                >
                  <span className="shrink-0 w-6 h-6 rounded-full bg-[#FFBF3C] text-[#141414] font-mono text-xs font-extrabold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Highlights & Tech Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display font-extrabold text-base mb-3">
                Key Highlights &amp; Outcomes
              </h3>
              <ul className="space-y-2.5">
                {[...study.highlights, ...study.outcomes].map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-extrabold text-base mb-3">
                Technologies Applied
              </h3>
              <div className="flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200 font-mono text-xs font-semibold text-neutral-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer switch between projects */}
        <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onSelectStudy(prevStudy)}
            className="cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-700 hover:text-[#141414] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{prevStudy.title}</span>
            <span className="sm:hidden">Previous</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-4 py-1.5 rounded-full bg-[#141414] text-white text-xs font-bold hover:bg-neutral-800 transition-colors"
          >
            Back to Portfolio
          </button>

          <button
            type="button"
            onClick={() => onSelectStudy(nextStudy)}
            className="cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-700 hover:text-[#141414] transition-colors"
          >
            <span className="hidden sm:inline">{nextStudy.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
