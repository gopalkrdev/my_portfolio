import { lazy, Suspense, useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { PORTFOLIO_DATA, type ProjectCaseStudy } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ServicesSection } from './components/ServicesSection';
import { Skills } from './components/Skills';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Journey } from './components/Journey';
import { Education } from './components/Education';
import { ArticlesSection, type ArticleItem } from './components/ArticlesSection';
import { CommunityWall, type GuestbookEntry } from './components/CommunityWall';
import { GitHubPulse } from './components/GitHubPulse';
import { BeyondTheCode } from './components/BeyondTheCode';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { AIAssistant } from './components/AIAssistant';
import { useVoiceAssistant } from './hooks/useVoiceAssistant';

const SpaceCanvas3D = lazy(() =>
  import('./components/SpaceCanvas3D').then((m) => ({ default: m.SpaceCanvas3D }))
);
const TechOrbit3D = lazy(() =>
  import('./components/TechOrbit3D').then((m) => ({ default: m.TechOrbit3D }))
);
const Models3DLab = lazy(() =>
  import('./components/Models3DLab').then((m) => ({ default: m.Models3DLab }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const DeveloperTerminal = lazy(() =>
  import('./components/DeveloperTerminal').then((m) => ({ default: m.DeveloperTerminal }))
);
const RecruiterSnapshot = lazy(() =>
  import('./components/RecruiterSnapshot').then((m) => ({ default: m.RecruiterSnapshot }))
);
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function App() {
  const { profile } = PORTFOLIO_DATA;
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gk_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [webglReady] = useState<boolean>(() => detectWebGL());
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const [dynamicProjects, setDynamicProjects] = useState<ProjectCaseStudy[]>([]);
  const [dynamicArticles, setDynamicArticles] = useState<ArticleItem[]>([]);
  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>([]);
  const [cloudConnected, setCloudConnected] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('gk_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const fetchDynamicContent = useCallback(async () => {
    try {
      const [projRes, artRes, gbRes] = await Promise.all([
        fetch('/api/projects').then((r) => r.json()).catch(() => ({})),
        fetch('/api/articles').then((r) => r.json()).catch(() => ({})),
        fetch('/api/guestbook').then((r) => r.json()).catch(() => ({})),
      ]);
      if (Array.isArray(projRes?.projects)) setDynamicProjects(projRes.projects);
      if (Array.isArray(artRes?.articles)) setDynamicArticles(artRes.articles);
      if (Array.isArray(gbRes?.entries)) setGuestbookEntries(gbRes.entries);
      setCloudConnected(Boolean(projRes?.cloud || artRes?.cloud || gbRes?.cloud));
    } catch {
      // Ignore offline/local errors
    }
  }, []);

  useEffect(() => {
    fetchDynamicContent();
    fetch('/api/analytics/visit', { method: 'POST' }).catch(() => undefined);
  }, [fetchDynamicContent]);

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
    const introScript = `Hi, I am ${profile.name}, a Second-Year B.Tech Computer Science student at MIMIT Malout, Punjab. I build full-stack web applications, explore cybersecurity through projects like PassiveShield and CyberKavach, and actively participate in hackathons. Feel free to explore my projects or ask my AI assistant anything.`;
    speak(introScript);
  }, [isSpeaking, stopSpeaking, speak, profile.name]);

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
        <CustomCursor />
        {theme === 'dark' && webglReady && (
          <Suspense fallback={null}>
            <SpaceCanvas3D />
          </Suspense>
        )}

        <Navbar
          name={profile.name}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenRecruiterBrief={() => setBriefOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main style={{ position: 'relative', zIndex: 2 }}>
          <div className="band-hero">
            <Hero
              speechSupported={speechSupported}
              isSpeaking={isSpeaking}
              onToggleVoiceIntro={toggleVoiceIntro}
              onOpenResume={() => setResumeOpen(true)}
            />
          </div>
          <div className="section-divider" />
          <div className="band-about">
            <About />
          </div>
          <div className="section-divider" />
          <div className="band-focus">
            <ServicesSection />
          </div>
          <div className="section-divider" />
          <div className="band-skills">
            <Skills />
          </div>
          {webglReady && (
            <>
              <div className="section-divider" />
              <div className="band-orbit">
                <Suspense fallback={null}>
                  <TechOrbit3D theme={theme} />
                </Suspense>
              </div>
              <div className="section-divider" />
              <div className="band-models">
                <Suspense fallback={null}>
                  <Models3DLab theme={theme} />
                </Suspense>
              </div>
            </>
          )}
          <div className="section-divider" />
          <div className="band-projects">
            <FeaturedProjects
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
              dynamicProjects={dynamicProjects}
            />
          </div>
          <div className="section-divider" />
          <div className="band-achievements">
            <ExperienceTimeline />
          </div>
          <div className="section-divider" />
          <div className="band-journey">
            <Journey />
            <Education />
          </div>
          <div className="section-divider" />
          <div className="band-beyond">
            <BeyondTheCode
              onOpenTerminal={() => setTerminalOpen(true)}
              onOpenAI={() => setAiOpen(true)}
            />
          </div>
          <div className="section-divider" />
          <div className="band-articles">
            <ArticlesSection dynamicArticles={dynamicArticles} />
          </div>
          <div className="section-divider" />
          <div className="band-github">
            <GitHubPulse />
          </div>
          <div className="section-divider" />
          <div className="band-community">
            <CommunityWall
              entries={guestbookEntries}
              cloudConnected={cloudConnected}
              onAddEntry={(entry) => setGuestbookEntries((prev) => [entry, ...prev])}
            />
          </div>
          <div className="section-divider" />
          <div className="band-contact">
            <Contact />
          </div>
        </main>

        <Footer onOpenAdmin={() => setAdminOpen(true)} />
        <BackToTop />

        <Suspense fallback={null}>
          {paletteOpen && (
            <CommandPalette
              open={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onSelectProject={setSelectedProject}
              onOpenAI={() => setAiOpen(true)}
              onToggleVoiceIntro={toggleVoiceIntro}
              onOpenRecruiterBrief={() => setBriefOpen(true)}
              onOpenAdmin={() => setAdminOpen(true)}
              onOpenTerminal={() => setTerminalOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
            />
          )}

          {resumeOpen && (
            <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
          )}

          {terminalOpen && (
            <DeveloperTerminal
              open={terminalOpen}
              onClose={() => setTerminalOpen(false)}
              onSelectProject={setSelectedProject}
            />
          )}

          {briefOpen && (
            <RecruiterSnapshot
              open={briefOpen}
              onClose={() => setBriefOpen(false)}
              onOpenProject={setSelectedProject}
            />
          )}

          {adminOpen && (
            <AdminDashboard
              open={adminOpen}
              onClose={() => setAdminOpen(false)}
              dynamicProjects={dynamicProjects}
              dynamicArticles={dynamicArticles}
              onRefreshData={fetchDynamicContent}
            />
          )}
        </Suspense>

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
