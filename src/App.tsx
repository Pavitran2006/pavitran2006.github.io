import { useState } from "react";
import { ProjectCaseStudy } from "./data/portfolioData";
import { Hero } from "./components/Hero";
import { WorkSection } from "./components/WorkSection";
import { InternshipSection } from "./components/InternshipSection";
import { JournalSection } from "./components/JournalSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { ResumeModal } from "./components/ResumeModal";

export function App() {
  const [selectedStudy, setSelectedStudy] = useState<ProjectCaseStudy | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  const openStudy = (study: ProjectCaseStudy) => {
    setResumeOpen(false);
    setSelectedStudy(study);
  };

  const openResume = () => {
    setSelectedStudy(null);
    setResumeOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#141414] flex flex-col">
      <main className="flex-1">
        <Hero onOpenResume={openResume} />
        <WorkSection onSelectStudy={openStudy} />
        <InternshipSection onSelectStudy={openStudy} />
        <AboutSection />
        <JournalSection />
      </main>

      <Footer onOpenResume={openResume} />

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onSelectStudy={openStudy}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
