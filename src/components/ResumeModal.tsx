import React, { useEffect } from "react";
import { Download, ExternalLink, Mail, MapPin, Phone, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const { profile, education, certifications, achievements } = PORTFOLIO_DATA;

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="bg-[#141414] text-white px-6 py-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display font-extrabold text-lg sm:text-xl"
            >
              {profile.name} — Resume
            </h2>
            <p className="text-xs text-neutral-400">
              B.E. Computer Science &amp; Engineering · Entry-Level Software Developer
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.resumePdfPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={profile.resumePdfPath}
              download="Pavitran_N_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFBF3C] hover:bg-[#f5b42e] text-[#141414] text-xs font-extrabold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="cursor-pointer p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean Formatted Resume Sheet */}
        <div className="modal-scroll overflow-y-auto p-6 sm:p-10 space-y-6 text-[#141414]">
          {/* Header */}
          <div className="border-b border-neutral-200 pb-5">
            <h3 className="font-display font-extrabold text-3xl tracking-tight">
              {profile.name}
            </h3>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-neutral-700">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#4B6BF5]"
              >
                <Mail className="w-3.5 h-3.5" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                {profile.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {profile.location}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono text-[#4B6BF5]">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {profile.linkedinHandle}
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {profile.githubHandle}
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Professional Summary
            </h4>
            <p className="text-sm leading-relaxed text-neutral-800">
              {profile.summary}
            </p>
          </div>

          {/* Education */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
              Education
            </h4>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <div>
                    <span className="font-bold">{edu.institution}</span>
                    <span className="text-neutral-600">
                      {" "}
                      — {edu.degree} ({edu.scoreLabel}: {edu.scoreValue})
                    </span>
                  </div>
                  <span className="font-mono text-xs text-neutral-500 shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Technical Skills
            </h4>
            <div className="text-sm space-y-1.5 text-neutral-800">
              <p>
                <strong>Programming Languages:</strong> Java, SQL
              </p>
              <p>
                <strong>Databases:</strong> MySQL, PostgreSQL
              </p>
              <p>
                <strong>Web Development:</strong> HTML, CSS, JavaScript, React.js
              </p>
              <p>
                <strong>Frameworks / Tools:</strong> FastAPI, Tailwind CSS, Spring
                Boot, Apache Kafka, Elasticsearch, Redis, Logstash/Fluentd
              </p>
            </div>
          </div>

          {/* Internship Experience */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Internship Experience
            </h4>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm font-bold">
              <span>Infosys Springboard 6.0 — AI Intern</span>
              <span className="font-mono text-xs font-normal text-neutral-500">
                Nov 2025 – Jan 2026
              </span>
            </div>
            <ul className="mt-1.5 list-disc pl-5 text-sm text-neutral-700 space-y-1">
              <li>
                Developed a Finance Insight NER model using NLP to extract revenue
                and financial information from large company financial reports.
              </li>
              <li>
                Processed and analyzed financial datasets to identify and structure
                key business metrics from unstructured text.
              </li>
            </ul>
          </div>

          {/* Academic Projects */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
              Academic Projects
            </h4>
            <div className="space-y-4">
              <div>
                <div className="font-bold text-sm">
                  User and Entity Behavior Analytics Project (Blockchain &amp;
                  Cybersecurity)
                </div>
                <ul className="mt-1 list-disc pl-5 text-sm text-neutral-700 space-y-1">
                  <li>
                    Developed a UEBA system using Java, React.js, and Tailwind CSS
                    for user activity monitoring.
                  </li>
                  <li>
                    Implemented anomaly detection using machine learning techniques,
                    including Isolation Forest and Autoencoders.
                  </li>
                  <li>
                    Enabled risk scoring using PostgreSQL, Elasticsearch, Redis,
                    Apache Kafka, and Logstash/Fluentd.
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-bold text-sm">
                  Smart Attendance System Using Geo-Location System
                </div>
                <ul className="mt-1 list-disc pl-5 text-sm text-neutral-700 space-y-1">
                  <li>
                    Developed a smart attendance system using HTML, CSS, JavaScript,
                    GPS, Geo-Location APIs, and Java for automated attendance
                    tracking.
                  </li>
                  <li>
                    Implemented Java-based backend logic, Geo-Fencing, and MySQL to
                    validate user location and securely store attendance records.
                  </li>
                  <li>
                    Integrated real-time location verification to prevent proxy
                    attendance and improve accuracy.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications, Achievements & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Certifications
              </h4>
              <ul className="list-disc pl-5 text-sm text-neutral-700 space-y-1">
                {certifications.map((c) => (
                  <li key={c.id}>
                    {c.issuer} – {c.title}
                    {c.badge ? ` (${c.badge})` : ""}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                  Achievements
                </h4>
                <ul className="list-disc pl-5 text-sm text-neutral-700 space-y-1">
                  {achievements.map((a) => (
                    <li key={a.title}>
                      {a.title} – {a.subtitle}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                  Languages
                </h4>
                <p className="text-sm text-neutral-800">
                  {profile.languages.join(", ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
