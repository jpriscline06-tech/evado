import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  CORRIDOR_HUBS,
  CURRENCY_RATES,
  RELAY_HUBS,
  RETAIL_PARTNERS,
  type CurrencyCode,
  type DivisionType,
  type Shipment,
  type WorkspaceTab,
} from '../data/evadoData';

interface ServiceWorkspaceModalProps {
  open: boolean;
  initialTab: WorkspaceTab;
  onClose: () => void;
  onCreateShipment: (shipment: Shipment) => void;
}

type FreightMode = 'air_express' | 'sea_groupage' | 'docs_urgent';

const FREIGHT_MODES: Record<
  FreightMode,
  { label: string; division: DivisionType; rateEurPerKg: number; flatEur: number; delay: string }
> = {
  air_express: {
    label: 'Fret Aérien Express (24h)',
    division: 'EVADO Express · Fret Aérien',
    rateEurPerKg: 10,
    flatEur: 0,
    delay: '24h Afrique ↔ Europe',
  },
  sea_groupage: {
    label: 'Fret Maritime / Groupage',
    division: 'EVADO Express · Fret Maritime',
    rateEurPerKg: 3.8,
    flatEur: 0,
    delay: '2 à 4 semaines',
  },
  docs_urgent: {
    label: 'Plis & Documents Urgents',
    division: 'EVADO Express · Fret Aérien',
    rateEurPerKg: 0,
    flatEur: 23,
    delay: '48h – 72h garanti',
  },
};

export function ServiceWorkspaceModal({
  open,
  initialTab,
  onClose,
  onCreateShipment,
}: ServiceWorkspaceModalProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialTab);
  const [lastSyncedTab, setLastSyncedTab] = useState<WorkspaceTab>(initialTab);

  if (initialTab !== lastSyncedTab) {
    setLastSyncedTab(initialTab);
    setActiveTab(initialTab);
  }

  // Tab 1: Calculator & Expedition state
  const [originCode, setOriginCode] = useState('LFW');
  const [destCode, setDestCode] = useState('CDG');
  const [freightMode, setFreightMode] = useState<FreightMode>('air_express');
  const [weightKg, setWeightKg] = useState(12);
  const [currency, setCurrency] = useState<CurrencyCode>('XOF');
  const [shipperName, setShipperName] = useState('');
  const [consigneeName, setConsigneeName] = useState('');
  const [consigneePhone, setConsigneePhone] = useState('');
  const [cargoLabel, setCargoLabel] = useState('Pagnes Africains & Denrées locales');

  // Tab 2: AFRO RELAY state
  const [selectedHubId, setSelectedHubId] = useState(RELAY_HUBS[1].id);
  const [selectedSlot, setSelectedSlot] = useState(RELAY_HUBS[1].activeSlots[0]);
  const [relayName, setRelayName] = useState('');
  const [relayParcels, setRelayParcels] = useState(2);
  const [relayPass, setRelayPass] = useState<string | null>(null);

  // Tab 3: ED FASHION Concierge state
  const [storeName, setStoreName] = useState(RETAIL_PARTNERS[0].name);
  const [articleTitle, setArticleTitle] = useState('');
  const [articlePriceEur, setArticlePriceEur] = useState(65);
  const [articleWeightKg, setArticleWeightKg] = useState(1.2);
  const [cart, setCart] = useState([
    { id: 'c1', store: 'SHEIN', title: 'Ensemble Tailleur & Accessoires', priceEur: 58, weightKg: 1.4 },
    { id: 'c2', store: 'Zara', title: 'Robe Lin & Sandales', priceEur: 84, weightKg: 1.1 },
  ]);
  const [conciergeClient, setConciergeClient] = useState('');
  const [conciergePhone, setConciergePhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('T-Money / Flooz');

  if (!open) return null;

  const modeCfg = FREIGHT_MODES[freightMode];
  const freightTotalEur =
    freightMode === 'docs_urgent'
      ? modeCfg.flatEur
      : Math.max(10, Math.round(weightKg * modeCfg.rateEurPerKg * 100) / 100);

  const formatMoney = (eur: number, cur: CurrencyCode = currency) => {
    const info = CURRENCY_RATES[cur];
    const val = eur * info.rate;
    if (cur === 'EUR') return `${val.toFixed(2).replace('.', ',')} €`;
    return `${Math.round(val).toLocaleString('fr-FR')} ${info.symbol}`;
  };

  const handleBookExpedition = (e: FormEvent) => {
    e.preventDefault();
    if (!shipperName.trim() || !consigneeName.trim() || !consigneePhone.trim()) return;
    const orig = CORRIDOR_HUBS.find((h) => h.code === originCode) || CORRIDOR_HUBS[0];
    const dest = CORRIDOR_HUBS.find((h) => h.code === destCode) || CORRIDOR_HUBS[1];
    const code = Math.floor(100 + Math.random() * 899);
    const waybill = `EVA-2026-${dest.code.slice(0, 2)}${code}`;

    onCreateShipment({
      waybill,
      division: modeCfg.division,
      status: 'in_transit',
      originCode: orig.code,
      originCity: orig.city,
      destinationCode: dest.code,
      destinationCity: dest.city,
      carrierRef: freightMode === 'sea_groupage' ? 'MSC-9142B Conteneur' : 'AF-861 Cargo Express',
      weightKg,
      volumeM3: Math.max(0.05, Math.round(weightKg * 0.008 * 100) / 100),
      eta: `Estimation : ${modeCfg.delay}`,
      shipperName: shipperName.trim(),
      consigneeName: consigneeName.trim(),
      consigneePhone: consigneePhone.trim(),
      checkpoints: [
        {
          id: 'c1',
          label: 'Bordereau enregistré',
          location: orig.city,
          timestamp: 'À l\'instant',
          completed: true,
          detail: `Expédition ${modeCfg.label} enregistrée (${formatMoney(freightTotalEur, 'XOF')}).`,
        },
        {
          id: 'c2',
          label: 'Pesée & Emballage',
          location: `Agence ${orig.city}`,
          timestamp: 'En attente de dépôt',
          completed: false,
          detail: 'Contrôle qualité et étiquetage sécurisé.',
        },
        {
          id: 'c3',
          label: 'Transit International',
          location: `${orig.code} → ${dest.code}`,
          timestamp: modeCfg.delay,
          completed: false,
          detail: 'Acheminement avec suivi en direct.',
        },
      ],
      manifest: [
        {
          sku: `EVA-${code}`,
          description: cargoLabel.trim() || 'Colis standard diaspora',
          hsCode: '9999.00',
          pieces: Math.max(1, Math.ceil(weightKg / 15)),
          weightKg,
          declaredEur: Math.round(weightKg * 20),
        },
      ],
    });
    onClose();
  };

  const activeHub = RELAY_HUBS.find((h) => h.id === selectedHubId) || RELAY_HUBS[0];

  const handleRelayReserve = (e: FormEvent) => {
    e.preventDefault();
    if (!relayName.trim()) return;
    const rand = Math.floor(1000 + Math.random() * 8999);
    setRelayPass(`REL-${activeHub.code}-${rand}`);
  };

  const cartSubtotalEur = cart.reduce((s, i) => s + i.priceEur, 0);
  const cartWeightKg = Math.round(cart.reduce((s, i) => s + i.weightKg, 0) * 10) / 10;
  const edFeeEur = Math.max(8, Math.round(cartSubtotalEur * 0.1 * 100) / 100);
  const edFreightEur = cart.length > 0 ? Math.round(cartWeightKg * 10 * 100) / 100 : 0;
  const edTotalEur = Math.round((cartSubtotalEur + edFeeEur + edFreightEur) * 100) / 100;

  const handleAddArticle = (e: FormEvent) => {
    e.preventDefault();
    if (!articleTitle.trim()) return;
    setCart((prev) => [
      ...prev,
      {
        id: `art-${Date.now()}`,
        store: storeName,
        title: articleTitle.trim(),
        priceEur: Math.max(1, articlePriceEur),
        weightKg: Math.max(0.2, articleWeightKg),
      },
    ]);
    setArticleTitle('');
  };

  const handleConciergeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !conciergeClient.trim() || !conciergePhone.trim()) return;
    const code = Math.floor(100 + Math.random() * 899);
    const waybill = `EVA-2026-ED${code}`;
    onCreateShipment({
      waybill,
      division: 'ED FASHION · E-commerce Assisté',
      status: 'in_transit',
      originCode: 'CDG',
      originCity: 'Paris (Entrepôt France)',
      destinationCode: 'LFW',
      destinationCity: 'Lomé / Agence Locale',
      carrierRef: 'AF-702 Freighter',
      weightKg: cartWeightKg,
      volumeM3: 0.08,
      eta: '2 à 3 semaines (Achat + Regroupement + Vol)',
      shipperName: `ED Fashion (${paymentMethod})`,
      consigneeName: conciergeClient.trim(),
      consigneePhone: conciergePhone.trim(),
      checkpoints: [
        {
          id: 'c1',
          label: 'Achat Assisté ED Fashion',
          location: 'Paris Procurement Desk',
          timestamp: 'À l\'instant',
          completed: true,
          detail: `${cart.length} article(s) commandé(s) — Règlement ${paymentMethod}.`,
        },
        {
          id: 'c2',
          label: 'Regroupement Entrepôt France',
          location: 'Plateforme Île-de-France',
          timestamp: 'Consolidation gratuite',
          completed: false,
          detail: 'Réception et regroupement jusqu\'à 3 colis.',
        },
        {
          id: 'c3',
          label: 'Envol vers l\'Afrique',
          location: 'Paris → Agence EVADO',
          timestamp: 'Planifié',
          completed: false,
          detail: 'Livraison avec gestion douanière intégrée.',
        },
      ],
      manifest: cart.map((item, i) => ({
        sku: `EDF-${i + 1}`,
        description: `${item.store} : ${item.title}`,
        hsCode: '6204.62',
        pieces: 1,
        weightKg: item.weightKg,
        declaredEur: item.priceEur,
      })),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Espace Opérations EVADO Groupe"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F19]/75 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-4xl bg-[#faf8ff] rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header & Tab Switcher */}
        <div className="bg-[#0B0F19] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/logo_evado_extrait_9c2999cf.png"
              alt="EVADO Groupe"
              className="h-8 w-auto object-contain bg-white px-2 py-0.5 rounded-md"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {(
              [
                { id: 'calculator', label: 'Expédier & Tarifs', icon: Package },
                { id: 'hubs', label: 'Points Relais', icon: MapPin },
                { id: 'concierge', label: 'ED Fashion Achat', icon: ShoppingBag },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#f0a500] text-[#0B0F19]'
                      : 'bg-[#111827] text-white/80 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="ml-2 w-9 h-9 rounded-lg bg-[#111827] hover:bg-white/15 flex items-center justify-center text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'calculator' && (
            <form onSubmit={handleBookExpedition} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#514533] mb-1.5">
                      Point de Départ
                    </label>
                    <select
                      value={originCode}
                      onChange={(e) => setOriginCode(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm font-medium text-[#171b26]"
                    >
                      {CORRIDOR_HUBS.map((h) => (
                        <option key={h.code} value={h.code}>
                          {h.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#514533] mb-1.5">
                      Destination
                    </label>
                    <select
                      value={destCode}
                      onChange={(e) => setDestCode(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm font-medium text-[#171b26]"
                    >
                      {CORRIDOR_HUBS.map((h) => (
                        <option key={h.code} value={h.code}>
                          {h.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(Object.keys(FREIGHT_MODES) as FreightMode[]).map((key) => {
                    const active = freightMode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFreightMode(key)}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B0F19] border-[#0B0F19] text-white'
                            : 'bg-white border-[#E2E8F0] text-[#171b26]'
                        }`}
                      >
                        <p className="text-xs font-bold">{FREIGHT_MODES[key].label}</p>
                        <p className={`text-[11px] mt-1 ${active ? 'text-[#f0a500]' : 'text-[#495f83]'}`}>
                          {FREIGHT_MODES[key].delay}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#514533] mb-1.5">
                      Poids estimé (kg)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5000}
                      step={0.5}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm font-semibold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#514533] mb-1.5">
                      Devise d'affichage
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                      className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm font-semibold"
                    >
                      <option value="XOF">FCFA (XOF)</option>
                      <option value="EUR">Euro (€)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0]">
                  <input
                    type="text"
                    required
                    value={shipperName}
                    onChange={(e) => setShipperName(e.target.value)}
                    placeholder="Nom de l'expéditeur"
                    className="h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={consigneeName}
                    onChange={(e) => setConsigneeName(e.target.value)}
                    placeholder="Nom du destinataire"
                    className="h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                  />
                  <input
                    type="tel"
                    required
                    value={consigneePhone}
                    onChange={(e) => setConsigneePhone(e.target.value)}
                    placeholder="Téléphone / WhatsApp destinataire"
                    className="h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm tabular-nums"
                  />
                  <input
                    type="text"
                    value={cargoLabel}
                    onChange={(e) => setCargoLabel(e.target.value)}
                    placeholder="Contenu (pagnes, denrées, effets...)"
                    className="h-11 px-3 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0B0F19] text-white rounded-2xl p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#f0a500]">
                    Estimation Transparente
                  </p>
                  <h3 className="font-sora text-xl font-bold">
                    {originCode} → {destCode}
                  </h3>
                  <dl className="space-y-2.5 text-sm tabular-nums pt-3 border-t border-white/10">
                    <div className="flex justify-between">
                      <dt className="text-white/70">Formule</dt>
                      <dd className="font-semibold">{modeCfg.label}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/70">Poids facturé</dt>
                      <dd className="font-semibold">{weightKg.toFixed(1)} kg</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/70">Dédouanement</dt>
                      <dd className="font-semibold text-[#f0a500]">Inclus</dd>
                    </div>
                  </dl>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs text-white/70">Total estimé</p>
                    <p className="font-sora text-3xl font-bold text-[#f0a500] tabular-nums mt-1">
                      {formatMoney(freightTotalEur)}
                    </p>
                    <p className="text-xs text-white/60 tabular-nums mt-0.5">
                      soit {formatMoney(freightTotalEur, currency === 'EUR' ? 'XOF' : 'EUR')}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Créer le bordereau EVADO</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {activeTab === 'hubs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RELAY_HUBS.map((hub) => {
                  const selected = hub.id === activeHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => {
                        setSelectedHubId(hub.id);
                        setSelectedSlot(hub.activeSlots[0]);
                        setRelayPass(null);
                      }}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-white border-[#f0a500] ring-2 ring-[#f0a500]/30'
                          : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-[#176587]">{hub.region}</span>
                        <span className="waybill-code text-[#0B0F19]">{hub.code}</span>
                      </div>
                      <p className="font-sora text-sm font-bold text-[#0B0F19] mt-1.5">
                        {hub.name}
                      </p>
                      <p className="text-xs text-[#495f83] mt-1">{hub.address}</p>
                      <p className="text-xs font-semibold text-[#805600] mt-2">{hub.hours}</p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
                <h3 className="font-sora text-base font-bold text-[#0B0F19]">
                  Réserver un dépôt / retrait · {activeHub.city}
                </h3>
                <p className="text-xs text-[#495f83]">{activeHub.nextCutoff}</p>

                {relayPass ? (
                  <div className="rounded-xl bg-[#ECFDF5] border border-[#047857]/20 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#047857] text-sm font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Créneau confirmé</span>
                    </div>
                    <p className="waybill-code text-base text-[#0B0F19]">{relayPass}</p>
                    <p className="text-xs text-[#495f83]">
                      {activeHub.name} · {selectedSlot} · {relayParcels} colis
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleRelayReserve} className="space-y-3">
                    <div className="space-y-1.5">
                      {activeHub.activeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`w-full h-10 px-3 rounded-lg border text-xs font-semibold text-left cursor-pointer ${
                            selectedSlot === slot
                              ? 'bg-[#0B0F19] border-[#0B0F19] text-white'
                              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#171b26]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      required
                      value={relayName}
                      onChange={(e) => setRelayName(e.target.value)}
                      placeholder="Votre nom complet"
                      className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] text-sm"
                    />
                    <div className="flex items-center gap-3">
                      <label className="text-xs font-semibold text-[#514533]">Nombre de colis :</label>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={relayParcels}
                        onChange={(e) => setRelayParcels(Math.max(1, Number(e.target.value) || 1))}
                        className="w-24 h-10 px-3 rounded-xl border border-[#CBD5E1] text-sm font-semibold tabular-nums"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full h-11 rounded-xl bg-[#f0a500] hover:bg-[#ffba44] text-[#0B0F19] text-sm font-bold cursor-pointer"
                    >
                      Confirmer mon passage
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {activeTab === 'concierge' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {RETAIL_PARTNERS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setStoreName(p.name)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        storeName === p.name
                          ? 'bg-[#0B0F19] border-[#0B0F19] text-white'
                          : 'bg-white border-[#E2E8F0] text-[#171b26]'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleAddArticle} className="bg-white p-4 rounded-xl border border-[#E2E8F0] space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={articleTitle}
                      onChange={(e) => setArticleTitle(e.target.value)}
                      placeholder={`Article ou lien ${storeName}`}
                      className="sm:col-span-2 h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min={1}
                        value={articlePriceEur}
                        onChange={(e) => setArticlePriceEur(Math.max(1, Number(e.target.value) || 1))}
                        className="w-full h-10 px-2.5 rounded-lg border border-[#CBD5E1] text-sm tabular-nums"
                        aria-label="Prix en EUR"
                      />
                      <span className="self-center text-xs font-semibold text-[#495f83]">€</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#495f83]">
                      <span>Poids est. (kg) :</span>
                      <input
                        type="number"
                        min={0.2}
                        step={0.1}
                        value={articleWeightKg}
                        onChange={(e) => setArticleWeightKg(Math.max(0.2, Number(e.target.value) || 0.2))}
                        className="w-20 h-9 px-2 rounded-lg border border-[#CBD5E1] text-xs font-semibold tabular-nums"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-9 px-4 rounded-lg bg-[#0B0F19] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Ajouter au panier</span>
                    </button>
                  </div>
                </form>

                <div className="bg-white rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
                  {cart.map((item) => (
                    <div key={item.id} className="px-4 py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#805600]">{item.store} · {item.weightKg.toFixed(1)} kg</p>
                        <p className="text-sm font-semibold text-[#0B0F19] truncate">{item.title}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-bold tabular-nums">{item.priceEur} €</span>
                        <button
                          type="button"
                          onClick={() => setCart((prev) => prev.filter((c) => c.id !== item.id))}
                          aria-label={`Supprimer ${item.title}`}
                          className="p-1.5 text-[#64748B] hover:text-[#E30613] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleConciergeSubmit} className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4">
                <h3 className="font-sora text-base font-bold text-[#0B0F19]">
                  Devis ED Fashion (Regroupement Gratuit)
                </h3>
                <dl className="space-y-2 text-xs tabular-nums">
                  <div className="flex justify-between">
                    <dt className="text-[#495f83]">Panier boutiques EU</dt>
                    <dd className="font-semibold">{formatMoney(cartSubtotalEur, 'EUR')}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#495f83]">Commission achat assisté (10%, min 8€)</dt>
                    <dd className="font-semibold">{formatMoney(edFeeEur, 'EUR')}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#495f83]">Fret Aérien ({cartWeightKg.toFixed(1)} kg)</dt>
                    <dd className="font-semibold">{formatMoney(edFreightEur, 'EUR')}</dd>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E2E8F0] text-sm">
                    <dt className="font-bold text-[#0B0F19]">Total tout compris</dt>
                    <dd className="font-sora font-bold text-[#805600]">{formatMoney(edTotalEur, 'XOF')}</dd>
                  </div>
                </dl>

                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-xs font-semibold"
                >
                  <option value="T-Money / Flooz">Paiement local : T-Money / Flooz</option>
                  <option value="Wave / Orange Money">Paiement local : Wave / Orange Money</option>
                  <option value="Carte / Virement">Carte / Virement SEPA</option>
                </select>

                <input
                  type="text"
                  required
                  value={conciergeClient}
                  onChange={(e) => setConciergeClient(e.target.value)}
                  placeholder="Votre nom complet"
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                />
                <input
                  type="tel"
                  required
                  value={conciergePhone}
                  onChange={(e) => setConciergePhone(e.target.value)}
                  placeholder="Numéro WhatsApp (+228 / +225...)"
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm tabular-nums"
                />

                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full h-11 rounded-xl bg-[#f0a500] hover:bg-[#ffba44] disabled:opacity-50 text-[#0B0F19] text-sm font-bold cursor-pointer"
                >
                  Valider ma commande ED Fashion
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
