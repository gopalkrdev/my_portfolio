import { useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { PORTFOLIO_DATA, type ProjectCaseStudy } from './data/portfolioData';
import { SpaceCanvas3D } from './components/SpaceCanvas3D';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Journey } from './components/Journey';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { CommandPalette } from './components/CommandPalette';
import { AIAssistant } from './components/AIAssistant';
import { RecruiterSnapshot } from './components/RecruiterSnapshot';
import { useVoiceAssistant } from './hooks/useVoiceAssistant';

export function App() {
  const { profile } = PORTFOLIO_DATA;
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const {
    speechSupported,
    micSupported,
    isSpeaking,
    isListening,
    speak,
    stopSpeaking,
    startListening,
    stopListening,
  } = useVoiceAssistant();

  const toggleVoiceIntro = useCallback(() => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const introScript = `Hi, I am ${profile.name}, a Second-Year B.Tech Computer Science student at MIMIT Malout, Punjab. I build full-stack web applications, explore cybersecurity through projects like CyberKavach and Zero Trace, and actively participate in hackathons. Feel free to explore my projects or ask my AI assistant anything.`;
    speak(introScript);
  }, [isSpeaking, stopSpeaking, speak, profile.name]);

  useEffect(() => {
    fetch('/api/analytics/visit', { method: 'POST' }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <SpaceCanvas3D />

        <Navbar
          name={profile.name}
          monogram={profile.monogram}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenRecruiterBrief={() => setBriefOpen(true)}
        />

        <main style={{ position: 'relative', zIndex: 2 }}>
          <Hero
            speechSupported={speechSupported}
            isSpeaking={isSpeaking}
            onToggleVoiceIntro={toggleVoiceIntro}
          />
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <Skills />
          <div className="section-divider" />
          <FeaturedProjects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <div className="section-divider" />
          <ExperienceTimeline />
          <div className="section-divider" />
          <Journey />
          <Education />
          <div className="section-divider" />
          <Contact />
        </main>

        <Footer />
        <BackToTop />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setSelectedProject}
          onOpenAI={() => setAiOpen(true)}
          onToggleVoiceIntro={toggleVoiceIntro}
          onOpenRecruiterBrief={() => setBriefOpen(true)}
        />

        <RecruiterSnapshot
          open={briefOpen}
          onClose={() => setBriefOpen(false)}
          onOpenProject={setSelectedProject}
        />

        <AIAssistant
          open={aiOpen}
          onOpenChange={setAiOpen}
          speechSupported={speechSupported}
          micSupported={micSupported}
          isSpeaking={isSpeaking}
          isListening={isListening}
          onSpeak={speak}
          onStopSpeaking={stopSpeaking}
          onStartListening={startListening}
          onStopListening={stopListening}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
