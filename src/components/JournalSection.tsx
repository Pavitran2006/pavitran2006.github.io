import React, { useEffect, useState } from "react";
import { ArrowRight, BookText, CheckCircle2, Clock, X } from "lucide-react";
import { JournalEntry, PORTFOLIO_DATA } from "../data/portfolioData";

export const JournalSection: React.FC = () => {
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    if (!activeEntry) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveEntry(null);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activeEntry]);

  return (
    <section id="journal" className="bg-white py-16 sm:py-22 border-t border-neutral-200/70">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#EC4899]">
              <BookText className="w-4 h-4" />
              ENGINEERING JOURNAL
            </div>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-[2.25rem] tracking-tight text-[#141414]">
              Technical Notes &amp; Learnings
            </h2>
          </div>
          <p className="text-sm text-neutral-600 max-w-md">
            Deep-dive architecture reflections from my AI internship and academic
            cybersecurity &amp; Java backend systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.journalEntries.map((entry) => (
            <article
              key={entry.id}
              onClick={() => setActiveEntry(entry)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveEntry(entry);
                }
              }}
              role="button"
              tabIndex={0}
              className="group cursor-pointer rounded-2xl bg-neutral-50 hover:bg-white border border-neutral-200 hover:border-[#141414] p-6 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFBF3C]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: `${entry.accentColor}20`, color: entry.accentColor }}
                    className="px-2.5 py-1 rounded-full font-mono text-[11px] font-bold"
                  >
                    {entry.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-500">
                    <Clock className="w-3 h-3" />
                    {entry.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-display font-extrabold text-lg sm:text-xl leading-snug text-[#141414] group-hover:text-[#4B6BF5] transition-colors">
                  {entry.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {entry.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#141414]">
                <span>{entry.date}</span>
                <span className="inline-flex items-center gap-1.5 group-hover:text-[#4B6BF5]">
                  Read Note
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setActiveEntry(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FFC03D] px-6 py-6 sm:px-8 sm:py-7 flex items-start justify-between gap-4 shrink-0">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#141414]/80">
                  <span>{activeEntry.tag}</span>
                  <span>·</span>
                  <span>{activeEntry.date}</span>
                  <span>·</span>
                  <span>{activeEntry.readTime}</span>
                </div>
                <h3
                  id="journal-modal-title"
                  className="mt-2 font-display font-extrabold text-xl sm:text-3xl tracking-tight text-[#141414]"
                >
                  {activeEntry.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveEntry(null)}
                aria-label="Close journal article"
                className="cursor-pointer p-2 rounded-full bg-black/10 hover:bg-black/20 text-[#141414] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="modal-scroll overflow-y-auto px-6 py-7 sm:px-8 space-y-6">
              {activeEntry.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="font-display font-extrabold text-lg text-[#141414] mb-2">
                    {sec.heading}
                  </h4>
                  <div className="space-y-3">
                    {sec.body.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] leading-relaxed text-neutral-700"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-5">
                <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-[#141414] mb-3">
                  Key Engineering Takeaways
                </h4>
                <ul className="space-y-2">
                  {activeEntry.keyTakeaways.map((takeaway) => (
                    <li
                      key={takeaway}
                      className="flex items-start gap-2.5 text-sm text-neutral-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
