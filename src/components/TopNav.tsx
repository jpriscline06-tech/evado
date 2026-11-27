import { useState } from 'react';
import { Menu, Truck, X } from 'lucide-react';

interface TopNavProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenExpedition: () => void;
}

const NAV_LINKS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'filiales', label: 'Services' },
  { id: 'tarifs', label: 'Tarifs' },
  { id: 'contact', label: 'Contact' },
];

export function TopNav({
  activeSection,
  onNavigateSection,
  onOpenExpedition,
}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    onNavigateSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-[#faf8ff]/92 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-[#ebedfc]">
      <div className="max-w-[1280px] mx-auto h-20 px-6 md:px-12 lg:px-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('accueil');
          }}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a500] rounded-sm"
        >
          <img
            src="/assets/aistudio/logo_evado_extrait_9c2999cf.png"
            alt="EVADO Groupe"
            className="h-10 w-auto object-contain mix-blend-multiply"
          />
        </a>

        {/* Zone 2: 4 concise single-line French nav links */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`text-sm transition-colors whitespace-nowrap shrink-0 py-1 ${
                  isActive
                    ? 'text-[#805600] font-bold'
                    : 'text-[#514533] font-semibold hover:text-[#0B0F19]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenExpedition}
            className="hidden sm:inline-flex items-center gap-2 bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] font-bold text-[15px] px-5 py-2.5 rounded-full transition-all duration-150 shadow-[0_4px_16px_rgba(240,165,0,0.4)] hover:shadow-[0_6px_20px_rgba(240,165,0,0.55)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Truck className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Expédier un colis</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E2E8F0] bg-white text-[#0B0F19] hover:bg-[#F1F5F9] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#ebedfc] bg-[#faf8ff] px-6 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="block px-3 py-3 rounded-lg text-sm font-semibold text-[#171b26] hover:bg-[#ebedfc]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenExpedition();
              }}
              className="w-full h-11 rounded-full bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Truck className="w-4 h-4" aria-hidden="true" />
              <span>Expédier un colis</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
