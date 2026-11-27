import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Headphones,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Package,
  PiggyBank,
  Plane,
  QrCode,
  Radar,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Star,
  Store,
  Truck,
  Users,
  Inbox,
} from 'lucide-react';
import type { Shipment, WorkspaceTab } from '../data/evadoData';
import { ResilientImage } from './ResilientImage';
import { TrackingResultPanel } from './TrackingResultPanel';

interface LandingPageProps {
  shipments: Shipment[];
  activeShipment: Shipment | null;
  trackingNotice: string | null;
  onTrackWaybill: (query: string) => void;
  onCloseTracking: () => void;
  onResolveCustoms: (waybill: string, bescRef: string) => void;
  onOpenWorkspace: (tab: WorkspaceTab) => void;
}

const FAQ_ITEMS = [
  {
    q: "Qu'est-ce que EVADO GROUPE ?",
    a: "EVADO GROUPE est un groupe spécialisé dans la logistique internationale et l'e-commerce assisté entre l'Afrique et l'Europe. Nous accompagnons la diaspora et les entreprises pour envoyer des colis de denrées et produits locaux, acheter sur les enseignes européennes et distribuer des marchandises en toute sécurité grâce à trois filiales synergiques : EVADO Express (transport international fret), AFRO RELAY (réseau de points relais en France) et ED FASHION (personal shopping & conciergerie).",
  },
  {
    q: 'Comment fonctionne le groupe et ses 3 filiales ?',
    a: "Un processus unifié en guichet unique : ED FASHION vous aide à commander en ligne (SHEIN, Amazon, Zara, IKEA) et prépare vos achats. EVADO Express assure l'acheminement aérien ou maritime sécurisé entre les continents. AFRO RELAY prend le relais dès l'atterrissage pour livrer vos colis dans l'un de nos commerces de proximité partenaires en France ou réexpédier directement chez votre destinataire.",
  },
  {
    q: 'Combien de temps prend la livraison ?',
    a: "Fret Aérien Afrique → Europe : 24h chrono pour une livraison ultra-rapide. E-commerce assisté (Europe → Afrique) : 2 semaines à 1 mois selon la disponibilité des marchands européens et le mode d'acheminement retenu. Chaque colis bénéficie d'une notification directe par SMS ou WhatsApp dès son arrivée.",
  },
  {
    q: "Pourquoi choisir EVADO plutôt qu'un transporteur traditionnel ?",
    a: "Les transporteurs traditionnels imposent souvent des frais de douane imprévus, refusent les denrées locales ou ne proposent aucun accompagnement en cas de difficulté d'achat. Chez EVADO Groupe, nous combinons la proximité avec la diaspora, des équipes humaines joignables 7j/7, des tarifs forfaitaires transparents sans surprise, et l'acceptation de paiements locaux (T-Money, Flooz, Wave, Orange Money) directement en monnaie locale.",
  },
];

export function LandingPage({
  shipments,
  activeShipment,
  trackingNotice,
  onTrackWaybill,
  onCloseTracking,
  onResolveCustoms,
  onOpenWorkspace,
}: LandingPageProps) {
  const [waybillQuery, setWaybillQuery] = useState('');
  const [journeyTab, setJourneyTab] = useState<1 | 2>(2);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactService, setContactService] = useState('EVADO Express · Envoi Afrique ↔ Europe');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    onTrackWaybill(waybillQuery || shipments[0].waybill);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    setContactSent(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* =========================================================================
          SECTION 1 : HERO SECTION (Carbon Dark #0B0F19)
         ========================================================================= */}
      <section
        id="accueil"
        className="relative w-full overflow-hidden bg-[#0B0F19] text-[#eef0ff] py-16 md:py-28"
      >
        {/* Atmospheric Glows & Logistics Coordinate Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-25" aria-hidden="true">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#f0a500] blur-[150px]" />
          <div className="absolute top-1/2 right-0 w-[28rem] h-[28rem] rounded-full bg-[#176587] blur-[160px]" />
          <svg className="w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="evado-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#evado-grid)" />
          </svg>
        </div>

        <div className="relative max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 flex flex-col gap-5">
              <div className="flex items-center gap-2 font-sora text-[13px] font-bold uppercase tracking-[0.08em] text-[#f0a500]">
                <Network className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Le Pont Logistique &amp; E-commerce Afrique ↔ Europe</span>
              </div>

              <h1 className="font-sora text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] tracking-[-0.03em] text-balance">
                Avec nous, achetez, envoyez et recevez en toute sérénité.
              </h1>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('calculator')}
                  className="inline-flex items-center justify-center gap-3 bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] font-bold text-[17px] px-8 py-4 rounded-2xl transition-all duration-150 shadow-[0_6px_28px_rgba(240,165,0,0.45)] hover:shadow-[0_10px_34px_rgba(240,165,0,0.6)] cursor-pointer"
                >
                  <Package className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>Expédier un colis</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('suivi')}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#111827] hover:bg-[#1e293b] text-white font-semibold text-[15px] px-6 py-4 rounded-2xl transition-colors border border-white/15 hover:border-[#f0a500]/60 cursor-pointer"
                >
                  <Radar className="w-5 h-5 text-[#f0a500] shrink-0" aria-hidden="true" />
                  <span>Suivre ma commande</span>
                </button>

                <a
                  href="https://wa.me/22899938918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-medium text-[15px] px-5 py-4 rounded-2xl transition-colors border border-white/10"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="p-4 rounded-xl bg-[#111827] border border-white/10">
                <p className="font-sora text-lg font-semibold text-[#f0a500]">24h Express</p>
                <p className="text-xs font-semibold text-[#dfe2f1] mt-0.5">
                  Fret Aérien Afrique → Europe
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#111827] border border-white/10">
                <p className="font-sora text-lg font-semibold text-white">100% Sécurisé</p>
                <p className="text-xs font-semibold text-[#dfe2f1] mt-0.5">
                  Suivi &amp; Traçabilité directe
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#111827] border border-white/10">
                <p className="font-sora text-lg font-semibold text-[#7bbce2] tabular-nums">
                  +50 Relais
                </p>
                <p className="text-xs font-semibold text-[#dfe2f1] mt-0.5">
                  Île-de-France &amp; France
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FLOATING TRACKING & WAYBILL QUICK BAR (#suivi)
         ========================================================================= */}
      <section id="suivi" className="relative -mt-8 z-30 w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xl border border-[#ebedfc]">
          <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-12 h-12 rounded-xl bg-[#f0a500]/20 flex items-center justify-center text-[#805600] shrink-0">
                <QrCode className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-sora text-lg font-semibold text-[#0B0F19]">
                  Suivre un colis ou un achat
                </h2>
                <p className="text-sm text-[#495f83]">
                  Saisissez votre numéro de bordereau / waybill EVADO
                </p>
              </div>
            </div>

            <form
              onSubmit={handleTrackSubmit}
              className="w-full md:flex-1 max-w-2xl flex flex-col sm:flex-row gap-2"
            >
              <div className="relative flex-1">
                <Search
                  className="w-5 h-5 text-[#847561] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="waybill-input" className="sr-only">
                  Numéro de bordereau EVADO
                </label>
                <input
                  id="waybill-input"
                  type="text"
                  value={waybillQuery}
                  onChange={(e) => setWaybillQuery(e.target.value)}
                  placeholder="Ex: EVA-2026-TG988"
                  className="w-full h-12 pl-10 pr-3 rounded-xl bg-[#F1F5F9] text-[#0B0F19] text-sm font-semibold uppercase tracking-wider focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f0a500]"
                />
              </div>

              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-[#f0a500] hover:bg-[#D99300] text-[#0B0F19] font-semibold text-sm transition-colors shadow-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Rechercher</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Quick Clickable Bordereaux */}
          <div className="mt-3 pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#495f83]">
            <span>Bordereaux actifs :</span>
            {shipments.map((s, idx) => (
              <span key={s.waybill} className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setWaybillQuery(s.waybill);
                    onTrackWaybill(s.waybill);
                  }}
                  className="waybill-code text-[11px] text-[#0B0F19] hover:text-[#805600] underline decoration-[#CBD5E1] underline-offset-4 cursor-pointer"
                >
                  {s.waybill}
                </button>
                {idx < shipments.length - 1 && (
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          {activeShipment && (
            <TrackingResultPanel
              shipment={activeShipment}
              notice={trackingNotice}
              onClose={onCloseTracking}
              onResolveCustoms={onResolveCustoms}
            />
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 : QUI SOMMES-NOUS ? (Mission, Diaspora & Valeurs)
         ========================================================================= */}
      <section className="w-full py-16 md:py-20 bg-[#faf8ff]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-lg bg-[#ebedfc] aspect-square">
                <ResilientImage
                  src="/src/assets/images/evado_diaspora_family_1795782946612.jpg"
                  alt="Réception chaleureuse d'un colis EVADO en famille"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/92 backdrop-blur-md">
                  <div className="flex items-center gap-3 text-[#0B0F19]">
                    <HeartHandshake className="w-7 h-7 text-[#f0a500] shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-sora text-base font-semibold leading-tight">
                        Proximité &amp; Humanité
                      </h3>
                      <p className="text-xs text-[#495f83] mt-0.5">
                        Plus qu&apos;un transporteur, votre lien direct avec ceux qui comptent.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5 order-1 lg:order-2">
              <div className="flex items-center gap-2 font-sora text-[13px] font-bold uppercase tracking-[0.08em] text-[#805600]">
                <span className="w-6 h-0.5 bg-[#f0a500]" aria-hidden="true" />
                <span>QUI SOMMES-NOUS ?</span>
              </div>

              <h2 className="font-sora text-3xl sm:text-4xl font-semibold text-[#0B0F19] leading-snug tracking-tight text-balance">
                Un pont logistique et digital entre l&apos;Afrique et la diaspora
              </h2>

              <p className="text-base sm:text-lg text-[#495f83] leading-relaxed">
                <strong className="text-[#0B0F19] font-semibold">EVADO GROUPE</strong> est un acteur de référence spécialisé dans la logistique internationale et l&apos;e-commerce entre l&apos;Afrique et l&apos;Europe. Nous accompagnons la diaspora, les familles et les entreprises pour envoyer des colis, acheter en ligne en Europe et distribuer des marchandises en toute sécurité.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#ebedfc] shrink-0 flex items-center justify-center text-[#805600]">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B0F19]">Proximité diaspora</h3>
                    <p className="text-xs text-[#495f83] mt-0.5">
                      Compréhension fine des réalités et besoins spécifiques des communautés.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#ebedfc] shrink-0 flex items-center justify-center text-[#805600]">
                    <Headphones className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B0F19]">Accompagnement dédié</h3>
                    <p className="text-xs text-[#495f83] mt-0.5">
                      Assistance WhatsApp réactive avec interlocuteurs à Lomé et Paris.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#ebedfc] shrink-0 flex items-center justify-center text-[#805600]">
                    <Smartphone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B0F19]">Solutions digitales</h3>
                    <p className="text-xs text-[#495f83] mt-0.5">
                      Suivi transparent, gestion dématérialisée et notifications par étape.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#ebedfc] shrink-0 flex items-center justify-center text-[#805600]">
                    <PiggyBank className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B0F19]">Coûts optimisés diaspora</h3>
                    <p className="text-xs text-[#495f83] mt-0.5">
                      Tarifs étudiés au plus juste au kilo ou au volume, sans frais cachés.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#e5e7f6] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#805600] shrink-0" aria-hidden="true" />
                  <span className="text-sm text-[#0B0F19] font-medium">
                    Réseau d&apos;acheminement certifié Afrique de l&apos;Ouest ↔ France
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('filiales')}
                  className="text-sm font-semibold text-[#805600] hover:text-[#0B0F19] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Voir l&apos;écosystème</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 : NOS 3 FILIALES SPÉCIALISÉES (#filiales)
         ========================================================================= */}
      <section id="filiales" className="w-full py-16 md:py-20 bg-[#F8FAFC] border-y border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-10">
          <div className="max-w-3xl flex flex-col gap-2">
            <span className="font-sora text-[13px] font-bold uppercase tracking-[0.08em] text-[#805600]">
              L&apos;OFFRE INTÉGRÉE
            </span>
            <h2 className="font-sora text-3xl sm:text-4xl font-semibold text-[#0B0F19] tracking-tight">
              Nos 3 Filiales Spécialisées — Un écosystème logistique complet
            </h2>
            <p className="text-base text-[#495f83]">
              Trois filiales spécialisées et complémentaires, un seul parcours fluide de bout en bout.
            </p>
          </div>

          <div className="flex flex-col gap-6 w-full">
            {/* Filiale 1 : EVADO EXPRESS */}
            <article className="bg-white rounded-2xl p-6 lg:p-8 shadow-xs hover:shadow-lg transition-shadow border border-[#ebedfc] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 lg:w-1/3">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#f0a500] text-[#5f3f00] text-xs font-semibold">
                    Transport International
                  </span>
                </div>
                <h3 className="font-sora text-2xl font-semibold text-[#0B0F19] mt-1">
                  EVADO EXPRESS
                </h3>
                <p className="text-sm text-[#495f83]">
                  Afrique ↔ Europe en fret express &amp; maritime
                </p>
                <p className="text-sm sm:text-base text-[#171b26] mt-1">
                  Collecte de vos colis et marchandises en Afrique (Lomé, Cotonou, Abidjan, etc.), acheminement sécurisé vers l&apos;Europe avec suivi en direct.
                </p>
              </div>

              <div className="lg:w-1/3">
                <div className="p-4 rounded-xl bg-[#ebedfc]">
                  <span className="text-xs text-[#805600] font-bold uppercase tracking-wider block mb-2.5">
                    Marchandises transportées :
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Pagnes Africains',
                      'Céréales & Farines',
                      'Vêtements',
                      'Tubercules',
                      'Denrées locales',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white text-xs font-medium text-[#0B0F19]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:w-1/4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('calculator')}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#F1F5F9] hover:bg-[#0B0F19] hover:text-white text-[#0B0F19] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Découvrir EVADO Express</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Filiale 2 : AFRO RELAY */}
            <article className="bg-white rounded-2xl p-6 lg:p-8 shadow-xs hover:shadow-lg transition-shadow border border-[#ebedfc] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 lg:w-1/3">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#bfd5ff] text-[#465c80] text-xs font-semibold">
                    Dernier Kilomètre
                  </span>
                </div>
                <h3 className="font-sora text-2xl font-semibold text-[#0B0F19] mt-1">
                  AFRO RELAY
                </h3>
                <p className="text-sm text-[#495f83]">
                  Distribution &amp; Points Relais Diaspora en France
                </p>
                <p className="text-sm sm:text-base text-[#171b26] mt-1">
                  Vos colis et marchandises livrés dans un commerce proche de chez vous grâce à notre réseau étendu de points relais partenaires en Île-de-France et partout en France.
                </p>
              </div>

              <div className="lg:w-1/3">
                <div className="p-4 rounded-xl bg-[#ebedfc] flex items-center gap-3">
                  <MapPin className="w-7 h-7 text-[#495f83] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B0F19]">
                      Réseau de commerces de proximité
                    </p>
                    <p className="text-xs text-[#495f83]">
                      Épiceries, boutiques et hubs partenaires
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('hubs')}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#F1F5F9] hover:bg-[#0B0F19] hover:text-white text-[#0B0F19] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Découvrir AFRO RELAY</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Filiale 3 : ED FASHION */}
            <article className="bg-white rounded-2xl p-6 lg:p-8 shadow-xs hover:shadow-lg transition-shadow border border-[#ebedfc] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 lg:w-1/3">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#ffddaf] text-[#281800] text-xs font-semibold">
                    Personal Shopping
                  </span>
                </div>
                <h3 className="font-sora text-2xl font-semibold text-[#0B0F19] mt-1">
                  ED FASHION
                </h3>
                <p className="text-sm text-[#495f83]">
                  E-commerce assisté &amp; Shopping en Europe
                </p>
                <p className="text-sm sm:text-base text-[#171b26] mt-1">
                  Achetez sur vos sites préférés en Europe (SHEIN, Zara, Amazon, IKEA, Nike) ou via nos personal shoppers en boutique physique. Nous expédions directement en Afrique.
                </p>
              </div>

              <div className="lg:w-1/3">
                <div className="p-4 rounded-xl bg-[#ebedfc]">
                  <span className="text-xs text-[#805600] font-bold uppercase tracking-wider block mb-2.5">
                    Plateformes &amp; Enseignes :
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['SHEIN', 'Zara', 'Amazon', 'IKEA', 'Nike'].map((brand) => (
                      <span
                        key={brand}
                        className="px-2.5 py-1 rounded-md bg-white text-xs font-medium text-[#0B0F19]"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:w-1/4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('concierge')}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#F1F5F9] hover:bg-[#0B0F19] hover:text-white text-[#0B0F19] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Découvrir ED FASHION</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 : COMMENT ÇA MARCHE ? (Double Parcours Interactif)
         ========================================================================= */}
      <section className="w-full py-16 md:py-20 bg-[#faf8ff]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-10">
          <div className="text-center max-w-4xl mx-auto flex flex-col items-center gap-2">
            <span className="font-sora text-[13px] font-bold uppercase tracking-[0.08em] text-[#805600]">
              PROCESSUS INTÉGRÉ
            </span>
            <h2 className="font-sora text-3xl sm:text-4xl font-semibold text-[#0B0F19]">
              Comment ça marche ?
            </h2>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex justify-center">
            <div className="inline-flex flex-col sm:flex-row p-1.5 rounded-2xl bg-[#ebedfc] gap-2">
              <button
                type="button"
                onClick={() => setJourneyTab(1)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
                  journeyTab === 1
                    ? 'bg-white text-[#0B0F19] shadow-xs'
                    : 'text-[#495f83] hover:text-[#0B0F19]'
                }`}
              >
                <Package className="w-4 h-4 text-[#f0a500] shrink-0" aria-hidden="true" />
                <span>Parcours 1 : Envoi de Colis (Collecte → Distribution)</span>
              </button>

              <button
                type="button"
                onClick={() => setJourneyTab(2)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
                  journeyTab === 2
                    ? 'bg-white text-[#0B0F19] shadow-xs'
                    : 'text-[#495f83] hover:text-[#0B0F19]'
                }`}
              >
                <ShoppingCart className="w-4 h-4 text-[#805600] shrink-0" aria-hidden="true" />
                <span>Parcours 2 : Shopping en Ligne (Achat → Livraison)</span>
              </button>
            </div>
          </div>

          {journeyTab === 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#f0a500] text-[#5f3f00] font-sora text-base font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    Dépôt ou Récupération
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Vous déposez votre colis dans notre agence principale à Lomé (Agoè Cacaveli) ou, en France, dans nos entrepôts et points relais partenaires.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#805600] inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lomé • Île-de-France</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#ebedfc] text-[#0B0F19] font-sora text-base font-bold flex items-center justify-center">
                    2
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    Pesée &amp; Emballage
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Nos agents contrôlent le contenu, procèdent à l&apos;emballage renforcé adapté aux normes aéroportuaires et maritimes, puis génèrent le bordereau de traçabilité.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#495f83] inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Contrôle qualité &amp; sécurité</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#ebedfc] text-[#0B0F19] font-sora text-base font-bold flex items-center justify-center">
                    3
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    EVADO Express
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Acheminement par fret aérien prioritaire ou conteneur maritime. Dédouanement complet et transit accéléré entre l&apos;Afrique et l&apos;Europe.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#805600] inline-flex items-center gap-1">
                  <Plane className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>24h en express</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#ebedfc] text-[#0B0F19] font-sora text-base font-bold flex items-center justify-center">
                    4
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    AFRO RELAY &amp; Retrait
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Mise à disposition immédiate en point relais de proximité en France ou remise en agence locale à Lomé. Alerte automatique envoyée au destinataire.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#176587] inline-flex items-center gap-1">
                  <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Remise sur preuve d&apos;identité</span>
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#f0a500] text-[#5f3f00] font-sora text-base font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    Achat Assisté ED Fashion
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Sélectionnez vos articles sur SHEIN, Zara, Amazon, IKEA ou demandez un personal shopping en boutique à Paris. Vous réglez avec vos moyens de paiement locaux en Afrique.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#805600]">
                  T-Money, Flooz, Wave acceptés
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#ebedfc] text-[#0B0F19] font-sora text-base font-bold flex items-center justify-center">
                    2
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    Entrepôt France
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Vos colis arrivent sur notre plateforme logistique en région parisienne. Nous vérifions la conformité et regroupons toutes vos commandes pour diminuer le fret.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#495f83] inline-flex items-center gap-1">
                  <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Consolidation &amp; économie</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#ebedfc] text-[#0B0F19] font-sora text-base font-bold flex items-center justify-center">
                    3
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    Envol vers l&apos;Afrique
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    EVADO Express prend en charge le vol cargo direct vers Lomé, Cotonou, Abidjan, Ouagadougou, Bamako ou Accra avec gestion douanière intégrée.
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#805600]">
                  2 semaines à 1 mois selon formule
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-full bg-[#ebedfc] text-[#0B0F19] font-sora text-base font-bold flex items-center justify-center">
                    4
                  </span>
                  <h3 className="font-sora text-lg font-semibold text-[#0B0F19]">
                    Livraison en Agence
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Vous retirez facilement votre paquet dans l&apos;agence EVADO de votre ville ou demandez une livraison locale par coursier à domicile.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-center pt-2">
            <button
              type="button"
              onClick={() => onOpenWorkspace(journeyTab === 1 ? 'calculator' : 'concierge')}
              className="inline-flex items-center gap-2 bg-[#f0a500] hover:bg-[#D99300] text-[#0B0F19] font-semibold text-sm px-8 py-3.5 rounded-xl transition-colors shadow-md cursor-pointer"
            >
              <span>Démarrer un envoi maintenant</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 : TÉMOIGNAGES & PARTENAIRES
         ========================================================================= */}
      <section className="w-full py-16 md:py-20 bg-[#f2f3ff]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <h2 className="font-sora text-3xl sm:text-4xl font-semibold text-[#0B0F19] tracking-tight">
                Ils font confiance à EVADO Groupe chaque semaine
              </h2>
              <div className="rounded-2xl overflow-hidden shadow-md bg-[#ebedfc] aspect-video">
                <ResilientImage
                  src="/src/assets/images/evado_courier_handover_1795782946159.jpg"
                  alt="Livreur EVADO remettant un colis scellé à une cliente"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="p-6 rounded-2xl bg-white shadow-sm flex flex-col gap-3">
                <p className="font-sora text-base sm:text-lg font-medium text-[#0B0F19] italic leading-relaxed">
                  « Service parfait ! Mes colis de denrées locales et pagnes sont toujours bien emballés et livrés rapidement en France sans aucune détérioration. »
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[#ebedfc]">
                  <div>
                    <span className="font-sora text-base font-semibold text-[#0B0F19] block">
                      Koffi A.
                    </span>
                    <span className="text-xs font-semibold text-[#495f83]">
                      Expéditeur régulier • Lomé, Togo
                    </span>
                  </div>
                  <div className="flex text-[#f0a500]" aria-label="5 étoiles sur 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white shadow-sm flex flex-col gap-3">
                <p className="font-sora text-base sm:text-lg font-medium text-[#0B0F19] italic leading-relaxed">
                  « Je peux enfin commander sur SHEIN, Zara et Amazon sans stress depuis mon canapé. Ed Fashion s&apos;est occupé de tout l&apos;achat et du transport jusqu&apos;ici. Merci mille fois ! »
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[#ebedfc]">
                  <div>
                    <span className="font-sora text-base font-semibold text-[#0B0F19] block">
                      Marie D.
                    </span>
                    <span className="text-xs font-semibold text-[#495f83]">
                      Acheteuse E-commerce • Abidjan, Côte d&apos;Ivoire
                    </span>
                  </div>
                  <div className="flex text-[#f0a500]" aria-label="5 étoiles sur 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white shadow-xs flex flex-col gap-4">
            <span className="font-sora text-xs font-bold uppercase tracking-[0.08em] text-[#495f83]">
              NOS PARTENAIRES DE ROUTAGE &amp; TRANSIT
            </span>
            <div className="flex items-center justify-center py-2">
              <div className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-4 px-6 py-4 rounded-2xl bg-[#F1F5F9] border border-[#ebedfc]">
                <div className="w-12 h-12 rounded-xl bg-[#f0a500]/20 flex items-center justify-center text-[#805600] shrink-0">
                  <Truck className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sora text-lg font-bold text-[#0B0F19]">
                      Chronopost
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#f0a500] text-[#5f3f00] text-[11px] font-bold uppercase tracking-wider">
                      Partenaire Exclusif
                    </span>
                  </div>
                  <p className="text-sm text-[#495f83] mt-0.5">
                    Réseau d&apos;acheminement express &amp; distribution prioritaire France &amp; Europe
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 : GRILLE TARIFAIRE & FAQ (#tarifs)
         ========================================================================= */}
      <section className="w-full py-16 md:py-20 bg-[#faf8ff]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-12">
          <div id="tarifs" className="w-full space-y-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-sora text-3xl sm:text-4xl font-semibold text-[#0B0F19]">
                Grille Tarifaire Détaillée EVADO Groupe
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Card 1: EVADO Express */}
              <div className="bg-white rounded-2xl p-6 shadow-xs hover:shadow-lg transition-shadow border border-[#ebedfc] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#f0a500] text-[#5f3f00] text-xs font-semibold">
                      EVADO Express
                    </span>
                    <Plane className="w-5 h-5 text-[#805600]" aria-hidden="true" />
                  </div>
                  <h3 className="font-sora text-xl font-semibold text-[#0B0F19]">
                    Fret Aérien &amp; Maritime
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Liaison directe Afrique ↔ Europe avec dédouanement inclus.
                  </p>

                  <div className="flex flex-col gap-2 pt-3 border-t border-[#ebedfc]">
                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Fret Aérien Express
                        </span>
                        <span className="text-xs text-[#495f83]">Colis livrés en 24h</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#805600] block">
                          6 500 FCFA
                        </span>
                        <span className="text-[11px] text-[#495f83]">soit ~10 € / kg</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Fret Maritime / Groupage
                        </span>
                        <span className="text-xs text-[#495f83]">Gros volumes &amp; déménagement</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#0B0F19] block">
                          2 500 FCFA
                        </span>
                        <span className="text-[11px] text-[#495f83]">dès ~3,80 € / kg</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Plis &amp; Documents urgents
                        </span>
                        <span className="text-xs text-[#495f83]">Courrier garanti sous 48h-72h</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#0B0F19] block">
                          15 000 FCFA
                        </span>
                        <span className="text-[11px] text-[#495f83]">forfait (~23 €)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: AFRO RELAY */}
              <div className="bg-white rounded-2xl p-6 shadow-xs hover:shadow-lg transition-shadow border border-[#ebedfc] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#bfd5ff] text-[#465c80] text-xs font-semibold">
                      AFRO RELAY
                    </span>
                    <Store className="w-5 h-5 text-[#495f83]" aria-hidden="true" />
                  </div>
                  <h3 className="font-sora text-xl font-semibold text-[#0B0F19]">
                    Distribution &amp; Relais France
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Retrait en commerce partenaire et acheminement dernier kilomètre.
                  </p>

                  <div className="flex flex-col gap-2 pt-3 border-t border-[#ebedfc]">
                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Retrait en Point Relais
                        </span>
                        <span className="text-xs text-[#495f83]">Réseau commerces partenaires</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#495f83] block">
                          OFFERT *
                        </span>
                        <span className="text-[11px] text-[#495f83]">ou dès 3 € / colis</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Livraison Domicile ÎDF
                        </span>
                        <span className="text-xs text-[#495f83]">Paris &amp; banlieue directe</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#0B0F19] block">
                          dès 7 €
                        </span>
                        <span className="text-[11px] text-[#495f83]">~4 600 FCFA</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Réexpédition France / EU
                        </span>
                        <span className="text-xs text-[#495f83]">Via Colissimo / Chronopost</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#0B0F19] block">
                          dès 5 €
                        </span>
                        <span className="text-[11px] text-[#495f83]">+ affranchissement</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: ED FASHION */}
              <div className="bg-white rounded-2xl p-6 shadow-xs hover:shadow-lg transition-shadow border border-[#ebedfc] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#ffddaf] text-[#281800] text-xs font-semibold">
                      ED FASHION
                    </span>
                    <ShoppingBag className="w-5 h-5 text-[#495f83]" aria-hidden="true" />
                  </div>
                  <h3 className="font-sora text-xl font-semibold text-[#0B0F19]">
                    Conciergerie E-commerce
                  </h3>
                  <p className="text-sm text-[#495f83]">
                    Achetez sur SHEIN, Zara, Amazon et réglez en Afrique en monnaie locale.
                  </p>

                  <div className="flex flex-col gap-2 pt-3 border-t border-[#ebedfc]">
                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Gestion d&apos;Achat Assisté
                        </span>
                        <span className="text-xs text-[#495f83]">Passation &amp; vérification panier</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#805600] block">
                          10%
                        </span>
                        <span className="text-[11px] text-[#495f83]">du panier (min. 5 000 F / 8 €)</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Regroupement Entrepôt
                        </span>
                        <span className="text-xs text-[#495f83]">Consolidation jusqu&apos;à 3 colis</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#176587] block">
                          GRATUIT
                        </span>
                        <span className="text-[11px] text-[#495f83]">Économie fret assurée</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F1F5F9] flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#0B0F19] block">
                          Personal Shopper Paris
                        </span>
                        <span className="text-xs text-[#495f83]">Visite boutiques physiques</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-sora text-base font-bold text-[#0B0F19] block">
                          15 € / h
                        </span>
                        <span className="text-[11px] text-[#495f83]">ou forfait sur devis</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => onOpenWorkspace('calculator')}
                className="px-6 py-3 rounded-xl bg-[#0B0F19] hover:bg-[#1e293b] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Simuler votre tarif exact (FCFA / €)</span>
                <ArrowRight className="w-4 h-4 text-[#f0a500]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="flex flex-col gap-3 max-w-5xl mx-auto w-full">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-sora text-base sm:text-lg font-semibold text-[#0B0F19]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#495f83] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-[#495f83] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 : CONTACT & AGENCES (#contact)
         ========================================================================= */}
      <section id="contact" className="w-full py-16 md:py-20 bg-[#0B0F19] text-[#eef0ff]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Agency Details */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="font-sora text-[13px] font-bold uppercase tracking-[0.08em] text-[#f0a500]">
                  NOTRE PRÉSENCE LOCALE
                </span>
                <h2 className="font-sora text-3xl sm:text-4xl font-semibold text-white">
                  Contactez nos agences
                </h2>
                <p className="text-sm sm:text-base text-[#dfe2f1]">
                  Nos équipes vous accueillent et vous répondent rapidement pour organiser vos envois et achats internationaux.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#111827] border border-white/10 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-[#f0a500]">
                  <Building2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-sora text-lg font-semibold text-white">
                    Siège Togo (Lomé)
                  </h3>
                </div>
                <p className="text-sm text-[#dfe2f1]">
                  Agoè Cacaveli, à côté du Lycée Cacaveli, non loin du CEET de Cacaveli, Lomé — Togo.
                </p>
                <div className="flex items-center gap-2 text-[#f0a500] text-xs font-semibold pt-1">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Lundi - Samedi : 08h00 - 18h00 GMT</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#111827] border border-white/10 flex flex-col gap-1 tabular-nums">
                  <span className="text-xs font-semibold text-[#f0a500] uppercase">
                    WhatsApp Direct
                  </span>
                  <a
                    href="https://wa.me/22899938918"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sora text-base font-semibold text-white hover:text-[#f0a500] transition-colors"
                  >
                    +228 99 93 89 18
                  </a>
                  <a
                    href="https://wa.me/33753806318"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#dfe2f1] hover:text-[#f0a500] transition-colors"
                  >
                    +33 7 53 80 63 18 (FR)
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-[#111827] border border-white/10 flex flex-col gap-1 tabular-nums">
                  <span className="text-xs font-semibold text-[#f0a500] uppercase">
                    Lignes Fixes / Appels
                  </span>
                  <span className="font-sora text-base font-semibold text-white">
                    +228 71 67 88 73
                  </span>
                  <span className="text-xs text-[#dfe2f1]">
                    +33 9 72 16 24 32 (FR)
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#111827] border border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-[#f0a500] shrink-0" aria-hidden="true" />
                  <span className="text-sm text-white font-medium truncate">
                    evado.togo@gmail.com
                  </span>
                </div>
                <a
                  href="mailto:evado.togo@gmail.com"
                  className="text-xs font-semibold text-[#f0a500] hover:underline shrink-0"
                >
                  Écrire
                </a>
              </div>

              <div className="rounded-xl overflow-hidden border border-white/10 h-44 w-full">
                <ResilientImage
                  src="/src/assets/images/relay_hub_desk_1795709605111.jpg"
                  alt="Agence et hub logistique EVADO Groupe"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Interactive Quote & Contact Form (Completes the 12-col grid) */}
            <div className="lg:col-span-7 bg-[#111827] rounded-2xl border border-white/10 p-6 sm:p-8">
              {contactSent ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#f0a500]/20 text-[#f0a500] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-sora text-2xl font-bold text-white">
                    Demande transmise à nos équipes
                  </h3>
                  <p className="text-sm text-[#dfe2f1] max-w-md mx-auto">
                    Un conseiller EVADO à Lomé ou Paris vous recontactera sous 30 minutes via WhatsApp ({contactPhone}) concernant {contactService}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSent(false);
                      setContactMsg('');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#f0a500] text-[#0B0F19] text-sm font-bold cursor-pointer"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-sora text-xl font-semibold text-white">
                      Organiser un enlèvement ou demander un devis
                    </h3>
                    <p className="text-xs sm:text-sm text-[#dfe2f1]/80 mt-1">
                      Réponse rapide garantie sur WhatsApp ou par téléphone.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ct-name" className="block text-xs font-semibold text-[#dfe2f1] mb-1.5">
                        Nom &amp; Prénom
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Ex: Koffi Agbeko"
                        className="w-full h-12 px-3.5 rounded-xl bg-[#0B0F19] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#f0a500]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ct-phone" className="block text-xs font-semibold text-[#dfe2f1] mb-1.5">
                        Téléphone / WhatsApp
                      </label>
                      <input
                        id="ct-phone"
                        type="tel"
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="Ex: +228 99 93 89 18"
                        className="w-full h-12 px-3.5 rounded-xl bg-[#0B0F19] border border-white/15 text-sm text-white tabular-nums placeholder:text-white/40 focus:outline-none focus:border-[#f0a500]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ct-service" className="block text-xs font-semibold text-[#dfe2f1] mb-1.5">
                      Filiale / Service concerné
                    </label>
                    <select
                      id="ct-service"
                      value={contactService}
                      onChange={(e) => setContactService(e.target.value)}
                      className="w-full h-12 px-3.5 rounded-xl bg-[#0B0F19] border border-white/15 text-sm text-white focus:outline-none focus:border-[#f0a500]"
                    >
                      <option value="EVADO Express · Envoi Afrique ↔ Europe">
                        EVADO Express · Envoi Afrique ↔ Europe
                      </option>
                      <option value="AFRO RELAY · Dépôt ou Retrait France">
                        AFRO RELAY · Dépôt ou Retrait France
                      </option>
                      <option value="ED FASHION · Achat Assisté Europe">
                        ED FASHION · Achat Assisté Europe (SHEIN, Zara, Amazon...)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ct-msg" className="block text-xs font-semibold text-[#dfe2f1] mb-1.5">
                      Détails du colis ou liens produits
                    </label>
                    <textarea
                      id="ct-msg"
                      rows={4}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Indiquez le poids estimé, la ville de destination ou vos liens d'articles..."
                      className="w-full p-3.5 rounded-xl bg-[#0B0F19] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#f0a500]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Envoyer ma demande à l&apos;agence</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
