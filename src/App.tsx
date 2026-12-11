import { useState, useEffect, useMemo } from 'react';
import { LEHITHA_PROFILE } from './data/profileData';
import { CAMERA_VIEWS } from './data/cameraData';
import { downloadResumeFile } from './utils/resumeDownload';
import { WebGLErrorBoundary } from './components/UI/WebGLErrorBoundary';
import { ThreeWorkshopCanvas } from './components/Workshop/ThreeWorkshopCanvas';
import { HeaderNav } from './components/Navigation/HeaderNav';
import { HeroOverlay } from './components/Hero/HeroOverlay';
import { StationDock } from './components/StationDock/StationDock';
import { ReaderView } from './components/Reader/ReaderView';
import { SlideOverShell } from './components/Pannels/SlideOverShell';
import type { CameraGoal } from './types/portfolio';

export default function App() {
  const profile = LEHITHA_PROFILE;

  const [hasEntered, setHasEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);
  const [cameraGoal, setCameraGoal] = useState<CameraGoal | null>(CAMERA_VIEWS.hero);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accessible2DMode, setAccessible2DMode] = useState(false);

  // Inject warm editorial Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Release camera goal lerp when user manually drags OrbitControls
  const handleManualOrbitStart = useMemo(
    () => () => {
      setCameraGoal(null);
    },
    []
  );

  // Enter workshop transition
  const handleEnterWorkshop = () => {
    setHasEntered(true);
    setActiveSection(null);
    setCameraGoal({ ...CAMERA_VIEWS.workshop, _ts: Date.now() });
  };

  // Navigate to a specific workshop station
  const handleSelectSection = useMemo(
    () => (sectionId: string) => {
      if (sectionId === 'home') {
        setActiveSection(null);
        setHasEntered(false);
        setCameraGoal({ ...CAMERA_VIEWS.hero, _ts: Date.now() });
        setMobileMenuOpen(false);
        return;
      }
      setHasEntered(true);
      setActiveSection(sectionId);
      const preset = CAMERA_VIEWS[sectionId] || CAMERA_VIEWS.workshop;
      setCameraGoal({ ...preset, _ts: Date.now() });
      setMobileMenuOpen(false);
    },
    []
  );

  // Reset camera back to full workshop diorama view
  const handleResetView = () => {
    setActiveSection(null);
    setHasEntered(true);
    setCameraGoal({ ...CAMERA_VIEWS.workshop, _ts: Date.now() });
  };

  const handleDownloadResume = () => {
    downloadResumeFile(profile);
  };

  return (
    <div
      className={`relative w-full h-screen min-h-screen min-h-[100dvh] overflow-hidden bg-[#EFE4D4] text-[#2C221E] ${
        accessible2DMode ? 'select-text' : 'select-none'
      }`}
      style={{
        width: '100%',
        minHeight: '100vh',
        boxSizing: 'border-box',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
    >
      {/* Subtle warm radial ambient backdrop behind 3D canvas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, #FAF3E8 0%, #EFE2D0 52%, #DFCBB2 100%)'
        }}
      />

      <HeaderNav
        hasEntered={hasEntered}
        activeSection={activeSection}
        accessible2DMode={accessible2DMode}
        mobileMenuOpen={mobileMenuOpen}
        onSelectSection={handleSelectSection}
        onResetView={handleResetView}
        onToggle2DMode={() => setAccessible2DMode((v) => !v)}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      {!accessible2DMode ? (
        <WebGLErrorBoundary
          fallback={
            <div className="w-full h-full flex items-center justify-center p-6">
              <div className="max-w-md bg-[#FAF5EE] border border-[#DFCBB2] rounded-2xl p-6 text-center shadow-lg">
                <h2 className="text-lg font-bold text-[#2C221E]">3D View Unavailable</h2>
                <p className="text-xs text-[#5C493E] mt-2">
                  Your browser disabled WebGL. Switching to the interactive editorial portfolio view.
                </p>
                <button
                  type="button"
                  onClick={() => setAccessible2DMode(true)}
                  className="mt-4 px-4 py-2 rounded-full bg-[#D96B27] text-white text-xs font-semibold"
                >
                  Open Portfolio Reader
                </button>
              </div>
            </div>
          }
        >
          <div className="w-full h-full">
            <ThreeWorkshopCanvas
              activeSection={activeSection}
              onSelectSection={handleSelectSection}
              hoveredStation={hoveredStation}
              setHoveredStation={setHoveredStation}
              hasEntered={hasEntered}
              cameraGoal={cameraGoal}
              onClearCameraGoal={handleManualOrbitStart}
            />
          </div>
        </WebGLErrorBoundary>
      ) : (
        <ReaderView profile={profile} onDownloadResume={handleDownloadResume} />
      )}

      <HeroOverlay
        visible={!hasEntered && !activeSection && !accessible2DMode}
        profile={profile}
        onEnterWorkshop={handleEnterWorkshop}
        onSelectSection={handleSelectSection}
        onDownloadResume={handleDownloadResume}
      />

      <StationDock
        visible={hasEntered && !accessible2DMode}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      <SlideOverShell
        activeSection={activeSection}
        profile={profile}
        onResetView={handleResetView}
        onSelectSection={handleSelectSection}
        onDownloadResume={handleDownloadResume}
      />
    </div>
  );
}