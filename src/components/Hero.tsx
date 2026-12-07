import React from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { Navbar } from "./Navbar";
import { HeroPinkStarburst } from "./SparkleIcon";

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { profile, brandMarks } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFC03D] text-[#141414]"
    >
      {/* Signature pink asymmetrical starburst */}
      <HeroPinkStarburst />

      {/* Top navigation integrated inside the golden hero */}
      <Navbar onOpenResume={onOpenResume} />

      {/* Main hero grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-7">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#141414]/85 mb-2.5">
              {profile.overline}
            </p>

            <h1 className="font-display font-extrabold text-[3.35rem] sm:text-[4.75rem] lg:text-[5.6rem] tracking-[-0.045em] leading-[0.94] text-[#141414] mb-6">
              {profile.name}
            </h1>

            <p className="font-display font-bold text-lg sm:text-[1.35rem] leading-[1.38] text-[#141414] max-w-xl mb-6">
              {profile.tagline}
            </p>

            {/* Credentials / Internship strip matching reference logo row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 mb-9">
              <span className="text-sm sm:text-[15px] font-bold text-[#141414]">
                {profile.experienceHeadline}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {brandMarks.map((brand) => (
                  <span
                    key={brand.name}
                    title={brand.role}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#141414]/25 bg-white/35 backdrop-blur-[2px] text-xs font-extrabold tracking-tight text-[#141414]"
                  >
                    <span>{brand.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Primary CTA link + subtle location pill */}
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#141414] hover:opacity-75 transition-opacity"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414]/80">
                <MapPin className="w-3.5 h-3.5" />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Right Tilted Portrait Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-[250px] sm:w-[295px] lg:w-[325px]">
              {/* Cobalt blue offset backing square echoing Jon Rodz's blue portrait block */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#4B6BF5] rounded-md rotate-[5.5deg] translate-x-3.5 translate-y-3.5 shadow-lg"
              />

              {/* Tilted portrait frame */}
              <div className="relative bg-white p-2 sm:p-2.5 rounded-md rotate-[3deg] hover:rotate-0 transition-transform duration-500 shadow-[0_20px_45px_-12px_rgba(20,20,20,0.32)] border-2 border-[#141414]/10">
                <div className="relative aspect-[4/4.25] w-full overflow-hidden rounded-[3px] bg-gradient-to-b from-[#EFF4FF] to-[#DBE6FF]">
                  <img
                    src={profile.portraitPath}
                    alt="Pavitran N portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Subtle authentic student caption strip at bottom edge */}
                <div className="pt-2 pb-0.5 px-1 flex items-center justify-between text-[11px] font-bold text-[#141414]">
                  <span className="font-mono uppercase tracking-wider text-[#4B6BF5]">
                    B.E. CSE · &apos;27
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#141414]/75">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Java · AI · Security
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
