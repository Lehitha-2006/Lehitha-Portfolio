import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Eye, X, Menu } from 'lucide-react';
import { NAV_ITEMS } from '../../data/profileData';

interface HeaderNavProps {
  hasEntered: boolean;
  activeSection: string | null;
  accessible2DMode: boolean;
  mobileMenuOpen: boolean;
  onSelectSection: (sectionId: string) => void;
  onResetView: () => void;
  onToggle2DMode: () => void;
  onToggleMobileMenu: () => void;
}

export function HeaderNav({
  hasEntered,
  activeSection,
  accessible2DMode,
  mobileMenuOpen,
  onSelectSection,
  onResetView,
  onToggle2DMode,
  onToggleMobileMenu
}: HeaderNavProps) {
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3.5 pointer-events-none sm:px-7 ${
          accessible2DMode ? 'border-b border-[#DFCBB2] bg-[#EFE4D4]/95 backdrop-blur-md' : ''
        }`}
      >
        {/* Studio Brand Monogram */}
        <div className="pointer-events-auto flex items-center gap-2.5 bg-[#FAF5EE]/85 backdrop-blur-md border border-[#DFCBB2] px-4 py-2 rounded-full shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D96B27]" />
          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="text-xs sm:text-sm font-bold tracking-tight text-[#2C221E] hover:text-[#D96B27] transition-colors"
          >
            Addagarla Lehitha&rsquo;s Workshop
          </button>
        </div>

        {/* Desktop Navigation Pills */}
        {!accessible2DMode && (
          <nav
            aria-label="Workshop Sections"
            className="pointer-events-auto hidden lg:flex items-center gap-1 bg-[#FAF5EE]/85 backdrop-blur-md border border-[#DFCBB2] p-1.5 rounded-full shadow-sm"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.id === 'home' && !hasEntered && !activeSection) || activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#D96B27] text-white shadow-sm'
                      : 'text-[#4A3B32] hover:bg-[#EFE4D4] hover:text-[#2C221E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Utility Controls: Reset View, 2D Accessible Toggle, Mobile Menu */}
        <div className="pointer-events-auto flex items-center gap-2">
          {hasEntered && !accessible2DMode && (
            <button
              type="button"
              onClick={onResetView}
              className="flex items-center gap-1.5 bg-[#FAF5EE]/90 hover:bg-[#2C221E] text-[#2C221E] hover:text-[#FAF5EE] backdrop-blur-md border border-[#DFCBB2] px-3 py-2 rounded-full text-xs font-semibold shadow-sm transition-all"
              title="Reset 3D Workshop Camera"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset View</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggle2DMode}
            className="flex items-center gap-1.5 bg-[#FAF5EE]/90 hover:bg-[#EFE4D4] text-[#4A3B32] backdrop-blur-md border border-[#DFCBB2] px-3 py-2 rounded-full text-xs font-semibold shadow-sm transition-all"
            title="Switch between Interactive 3D Workshop and Classic Reader View"
          >
            <Eye className="w-3.5 h-3.5 text-[#D96B27]" />
            <span className="hidden sm:inline">{accessible2DMode ? '3D Studio' : 'Reader View'}</span>
          </button>

          {!accessible2DMode && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Open Navigation Menu"
              className="lg:hidden bg-[#FAF5EE]/90 backdrop-blur-md border border-[#DFCBB2] p-2 rounded-full text-[#2C221E] shadow-sm"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile Dropdown Navigation Drawer */}
      <AnimatePresence>
        {!accessible2DMode && mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-16 right-4 left-4 z-50 lg:hidden bg-[#FAF5EE]/95 backdrop-blur-xl border border-[#DFCBB2] rounded-2xl p-4 shadow-xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all ${
                    activeSection === item.id
                      ? 'bg-[#D96B27] text-white'
                      : 'bg-[#F3E9DC] text-[#2C221E] hover:bg-[#E7D7C1]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}