import React, { useState } from "react";
import {
  Award,
  BookOpen,
  Code2,
  GraduationCap,
  Languages,
  Medal,
  User,
} from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export const AboutSection: React.FC = () => {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>("all");
  const { profile, education, skillGroups, certifications, achievements } =
    PORTFOLIO_DATA;

  const visibleSkillGroups =
    selectedSkillGroup === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.id === selectedSkillGroup);

  return (
    <section
      id="about"
      className="bg-white border-t border-neutral-200/80 py-16 sm:py-22"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-20">
        {/* 1. Profile Summary Card */}
        <div className="rounded-2xl bg-[#FAFAFA] border border-neutral-200 p-7 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFBF3C]/30 text-[#141414] font-mono text-xs font-bold">
                <User className="w-3.5 h-3.5" />
                ABOUT ME
              </span>

              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-[2.2rem] tracking-tight text-[#141414]">
                Engineering reliable backends, AI extraction pipelines &amp;
                secure applications.
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-700 max-w-3xl">
                {profile.summary}
              </p>
            </div>

            {/* Key Quick Facts Grid */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-white border border-neutral-200 p-4">
                <div className="text-[11px] font-mono uppercase text-neutral-500">
                  Degree
                </div>
                <div className="mt-1 font-display font-extrabold text-base text-[#141414]">
                  B.E. CSE (&apos;27)
                </div>
              </div>
              <div className="rounded-xl bg-white border border-neutral-200 p-4">
                <div className="text-[11px] font-mono uppercase text-neutral-500">
                  CGPA
                </div>
                <div className="mt-1 font-display font-extrabold text-base text-[#4B6BF5]">
                  7.82 / 10
                </div>
              </div>
              <div className="rounded-xl bg-white border border-neutral-200 p-4">
                <div className="text-[11px] font-mono uppercase text-neutral-500">
                  Location
                </div>
                <div className="mt-1 font-display font-extrabold text-base text-[#141414]">
                  Erode, TN
                </div>
              </div>
              <div className="rounded-xl bg-white border border-neutral-200 p-4">
                <div className="text-[11px] font-mono uppercase text-neutral-500">
                  Languages
                </div>
                <div className="mt-1 font-display font-extrabold text-base text-[#141414]">
                  4 Spoken
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Technical Skills & Engineering Stack */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#4B6BF5]">
                <Code2 className="w-4 h-4" />
                TECHNICAL ARSENAL
              </div>
              <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#141414]">
                Skills &amp; Engineering Tools
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedSkillGroup("all")}
                className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${selectedSkillGroup === "all"
                  ? "bg-[#141414] text-white"
                  : "bg-neutral-100 border border-neutral-200 text-neutral-700 hover:border-neutral-400"
                  }`}
              >
                All Categories
              </button>
              {skillGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedSkillGroup(group.id)}
                  className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${selectedSkillGroup === group.id
                    ? "bg-[#141414] text-white"
                    : "bg-neutral-100 border border-neutral-200 text-neutral-700 hover:border-neutral-400"
                    }`}
                >
                  {group.title.split(" & ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 ${visibleSkillGroups.length > 1 ? "md:grid-cols-2" : ""
              } gap-6`}
          >
            {visibleSkillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl bg-[#FAFAFA] border border-neutral-200 p-6 sm:p-7 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="font-display font-extrabold text-lg text-[#141414]">
                    {group.title}
                  </h3>
                  <span
                    style={{ backgroundColor: group.accent }}
                    className="w-3 h-3 rounded-full shrink-0"
                  />
                </div>
                <p className="text-xs text-neutral-500 mb-5">
                  {group.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl bg-white border border-neutral-200/90 px-3.5 py-2.5 hover:border-neutral-400 transition-colors"
                    >
                      <div className="font-display font-bold text-sm text-[#141414]">
                        {skill.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-neutral-500 leading-snug">
                        {skill.context}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Education Timeline */}
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#4B6BF5]">
            <GraduationCap className="w-4 h-4" />
            ACADEMIC JOURNEY
          </div>
          <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#141414] mb-7">
            Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className={`rounded-2xl p-6 border transition-shadow hover:shadow-md ${edu.current
                  ? "bg-[#FFBF3C]/18 border-[#FFBF3C] shadow-xs"
                  : "bg-[#FAFAFA] border-neutral-200"
                  }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-neutral-600">
                    {edu.period}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${edu.current
                      ? "bg-[#141414] text-[#FFBF3C]"
                      : "bg-white border border-neutral-200 text-neutral-800"
                      }`}
                  >
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>

                <h3 className="mt-4 font-display font-extrabold text-lg text-[#141414]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#4B6BF5]">
                  {edu.degree}
                </p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-neutral-600">
                  {edu.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#141414] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Certifications & Beyond Code */}
        <div className="space-y-12">
          {/* Certifications */}
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#EC4899]">
              <Award className="w-4 h-4" />
              VERIFIED CREDENTIALS
            </div>
            <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#141414] mb-7">
              Certifications
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl bg-[#FAFAFA] border border-neutral-200 p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  <div
                    style={{ backgroundColor: cert.accentColor }}
                    className="absolute top-0 left-0 right-0 h-1.5"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wide text-neutral-500">
                      {cert.issuer}
                    </span>
                    {cert.badge ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#4B6BF5] text-white text-[11px] font-bold">
                        {cert.badge}
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-neutral-200 text-neutral-700 text-[11px] font-semibold">
                        {cert.category}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display font-extrabold text-lg text-[#141414]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements + Languages */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 rounded-2xl bg-[#FAFAFA] border border-neutral-200 p-6 sm:p-8 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#141414]">
                <Medal className="w-4 h-4 text-[#FFBF3C]" />
                ACHIEVEMENTS &amp; DISCIPLINE
              </div>
              <h3 className="mt-2 font-display font-extrabold text-2xl text-[#141414] mb-5">
                Beyond the Code Editor
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-xl bg-white border border-neutral-200 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFBF3C]/30 text-[#141414] text-[10px] font-bold uppercase tracking-wide">
                        {ach.badge}
                      </span>
                      <h4 className="mt-2.5 font-display font-extrabold text-base text-[#141414]">
                        {ach.title}
                      </h4>
                      <div className="mt-0.5 text-xs font-semibold text-[#4B6BF5]">
                        {ach.subtitle}
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages card */}
            <div className="lg:col-span-4 rounded-2xl bg-[#4B6BF5] text-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-white/80">
                  <Languages className="w-4 h-4" />
                  COMMUNICATION
                </div>
                <h3 className="mt-2 font-display font-extrabold text-2xl">
                  Languages Spoken
                </h3>
                <p className="mt-2 text-sm text-white/85 leading-relaxed">
                  Multilingual fluency enabling clear collaboration across
                  diverse academic and engineering teams.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {profile.languages.map((lang) => (
                  <div
                    key={lang}
                    className="rounded-xl bg-white/15 border border-white/20 px-3.5 py-2.5 flex items-center gap-2 font-display font-bold text-sm"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#FFBF3C]" />
                    <span>{lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
