import { useState } from 'react';
import { X } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { ServiceWorkspaceModal } from './components/ServiceWorkspaceModal';
import { TopNav } from './components/TopNav';
import {
  INITIAL_SHIPMENTS,
  type Shipment,
  type WorkspaceTab,
} from './data/evadoData';

type LegalDocKey = 'mentions' | 'privacy' | 'cgt' | null;

const LEGAL_DOCS: Record<Exclude<LegalDocKey, null>, { title: string; body: string }> = {
  mentions: {
    title: 'Mentions Légales — EVADO Groupe S.A.R.L.',
    body: 'EVADO Groupe S.A.R.L. — Siège Social : Agoè Cacaveli, Lomé, Togo. Plateforme de coordination Europe : Île-de-France, France. Contact : contact@evadogroupe.com · +228 99 93 89 18 / +33 7 53 80 63 18.',
  },
  privacy: {
    title: 'Politique de Confidentialité',
    body: 'Les données collectées lors de l\'enregistrement d\'un bordereau (noms, téléphones pour alertes SMS/WhatsApp, contenu déclaré) sont utilisées exclusivement pour le suivi, le dédouanement et la remise sécurisée de vos colis entre l\'Afrique et l\'Europe.',
  },
  cgt: {
    title: 'Conditions Générales de Transport',
    body: 'Tout envoi confié à EVADO Express, AFRO RELAY ou ED FASHION fait l\'objet d\'une pesée contradictoire et d\'un contrôle de conformité. Les marchandises prohibées par le transport aérien ou maritime international sont strictement exclues.',
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState('accueil');
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);
  const [activeWaybill, setActiveWaybill] = useState<string | null>(null);
  const [trackingNotice, setTrackingNotice] = useState<string | null>(null);

  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('calculator');
  const [legalModal, setLegalModal] = useState<LegalDocKey>(null);

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTrackWaybill = (query: string) => {
    const normalized = query.trim().toUpperCase();
    const exact = shipments.find((s) => s.waybill.toUpperCase() === normalized);
    const partial = shipments.find((s) =>
      s.waybill.toUpperCase().includes(normalized)
    );

    if (exact) {
      setActiveWaybill(exact.waybill);
      setTrackingNotice(null);
    } else if (partial) {
      setActiveWaybill(partial.waybill);
      setTrackingNotice(null);
    } else {
      setActiveWaybill(shipments[0].waybill);
      setTrackingNotice(
        `Le bordereau « ${normalized} » n'a pas été trouvé. Affichage de l'exemple actif ${shipments[0].waybill}.`
      );
    }
  };

  const handleCreateShipment = (newShipment: Shipment) => {
    setShipments((prev) => [newShipment, ...prev]);
    setActiveWaybill(newShipment.waybill);
    setTrackingNotice(`Nouveau bordereau ${newShipment.waybill} créé et actif.`);
    const el = document.getElementById('suivi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResolveCustoms = (waybill: string, bescRef: string) => {
    setShipments((prev) =>
      prev.map((s) => {
        if (s.waybill !== waybill) return s;
        return {
          ...s,
          status: 'in_transit',
          eta: 'Validé · Mise à disposition sous 24h',
          customsNote: undefined,
          checkpoints: s.checkpoints.map((cp) => {
            if (!cp.isException) return cp;
            return {
              ...cp,
              label: 'Douane Validée',
              completed: true,
              isException: false,
              timestamp: 'Validé à l\'instant',
              detail: `Dossier débloqué avec la référence ${bescRef}. Acheminement vers l'agence.`,
            };
          }),
        };
      })
    );
    setTrackingNotice(`Validation douanière confirmée pour ${waybill} (${bescRef}).`);
  };

  const handleOpenWorkspace = (tab: WorkspaceTab) => {
    setWorkspaceTab(tab);
    setWorkspaceOpen(true);
  };

  const activeShipment =
    shipments.find((s) => s.waybill === activeWaybill) || null;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8ff] text-[#171b26]">
      <TopNav
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onOpenExpedition={() => handleOpenWorkspace('calculator')}
      />

      <main className="flex-1">
        <LandingPage
          shipments={shipments}
          activeShipment={activeShipment}
          trackingNotice={trackingNotice}
          onTrackWaybill={handleTrackWaybill}
          onCloseTracking={() => {
            setActiveWaybill(null);
            setTrackingNotice(null);
          }}
          onResolveCustoms={handleResolveCustoms}
          onOpenWorkspace={handleOpenWorkspace}
        />
      </main>

      {/* Footer matching code_c0347df8.html */}
      <footer className="w-full bg-[#0B0F19] text-[#eef0ff] pt-16 pb-12 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#2c303b]">
            <div className="flex flex-col gap-4">
              <div className="flex items-center">
                <img
                  src="/assets/aistudio/logo_evado_extrait_9c2999cf.png"
                  alt="EVADO Groupe"
                  className="h-9 w-auto object-contain bg-white px-2.5 py-1 rounded-lg"
                />
              </div>
              <p className="text-sm text-[#dfe2f1] leading-relaxed">
                Acteur panafricain et européen de référence dans le fret multimodal, le transport express, le transit douanier et le e-commerce transfrontalier entre l&apos;Europe et l&apos;Afrique de l&apos;Ouest.
              </p>
              <p className="text-xs font-semibold text-[#f0a500]">
                Opérations en direct : Lomé · Paris · Lyon
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-sora text-base font-semibold text-white">
                Nos Filiales &amp; Pôles
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-[#dfe2f1]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenWorkspace('calculator')}
                    className="hover:text-[#f0a500] text-left transition-colors cursor-pointer"
                  >
                    EVADO Express — Fret Aérien &amp; Maritime
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenWorkspace('hubs')}
                    className="hover:text-[#f0a500] text-left transition-colors cursor-pointer"
                  >
                    AFRO RELAY — Points Relais &amp; Dernier Kilomètre
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenWorkspace('concierge')}
                    className="hover:text-[#f0a500] text-left transition-colors cursor-pointer"
                  >
                    ED FASHION — Conciergerie &amp; Shopping Europe
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('tarifs')}
                    className="hover:text-[#f0a500] text-left transition-colors cursor-pointer"
                  >
                    Grille Tarifaire &amp; Délais d&apos;expédition
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('suivi')}
                    className="hover:text-[#f0a500] text-left transition-colors cursor-pointer"
                  >
                    Suivi en direct de bordereau / waybill
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-sora text-base font-semibold text-white">
                Bureaux &amp; Hubs
              </h3>
              <div className="flex flex-col gap-4 text-sm text-[#dfe2f1]">
                <div className="flex flex-col">
                  <span className="font-semibold text-white">Hub Principal Togo (Lomé)</span>
                  <span>Agoè Cacaveli, face station Sanol, Lomé - Togo</span>
                  <span className="tabular-nums">Tél : +228 99 93 89 18</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-white">
                    Hub Europe &amp; Coordination France
                  </span>
                  <span>Plateforme logistique Île-de-France, France</span>
                  <span className="tabular-nums">Tél : +33 7 53 80 63 18</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-sora text-base font-semibold text-white">
                Canal WhatsApp Direct
              </h3>
              <p className="text-sm text-[#dfe2f1]">
                Assistance réactive 7j/7 pour vos cotations de fret, enlèvements à domicile et réclamations de colis.
              </p>
              <a
                href="https://wa.me/22899938918"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#f0a500] hover:bg-[#D99300] text-[#0B0F19] font-bold text-sm px-4 py-2.5 rounded-lg transition-colors shadow-[0_2px_8px_rgba(240,165,0,0.35)]"
              >
                Échanger sur WhatsApp
              </a>
              <div className="flex flex-col gap-1 text-xs text-[#dfe2f1] pt-1">
                <span>Email : contact@evadogroupe.com</span>
                <span>Du Lundi au Samedi : 08h00 - 19h00 GMT</span>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#dfe2f1]">
            <p>© 2026 EVADO Groupe S.A.R.L. Tous droits réservés. Connexion logistique Europe - Afrique.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('mentions')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Mentions Légales
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Politique de Confidentialité
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('cgt')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Conditions Générales de Transport
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ServiceWorkspaceModal
        open={workspaceOpen}
        initialTab={workspaceTab}
        onClose={() => setWorkspaceOpen(false)}
        onCreateShipment={handleCreateShipment}
      />

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F19]/65 backdrop-blur-xs"
        >
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-sora text-base font-bold text-[#0B0F19]">
                {LEGAL_DOCS[legalModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fermer"
                className="w-8 h-8 rounded-lg hover:bg-[#F1F5F9] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#495f83] leading-relaxed">
              {LEGAL_DOCS[legalModal].body}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="w-full h-10 rounded-xl bg-[#0B0F19] text-white text-xs font-bold cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
