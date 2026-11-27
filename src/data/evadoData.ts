export type WorkspaceTab = 'calculator' | 'hubs' | 'concierge';

export type ShipmentStatus = 'in_transit' | 'delivered' | 'customs_action';

export type DivisionType =
  | 'EVADO Express · Fret Aérien'
  | 'EVADO Express · Fret Maritime'
  | 'AFRO RELAY · Points Relais'
  | 'ED FASHION · E-commerce Assisté';

export interface ShipmentCheckpoint {
  id: string;
  label: string;
  location: string;
  timestamp: string;
  completed: boolean;
  isException?: boolean;
  detail: string;
}

export interface ManifestLineItem {
  sku: string;
  description: string;
  hsCode: string;
  pieces: number;
  weightKg: number;
  declaredEur: number;
}

export interface Shipment {
  waybill: string;
  division: DivisionType;
  status: ShipmentStatus;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  carrierRef: string;
  weightKg: number;
  volumeM3: number;
  eta: string;
  shipperName: string;
  consigneeName: string;
  consigneePhone: string;
  customsNote?: string;
  checkpoints: ShipmentCheckpoint[];
  manifest: ManifestLineItem[];
}

export interface HubLocation {
  id: string;
  code: string;
  name: string;
  city: string;
  country: string;
  region: 'Afrique' | 'France & Europe';
  address: string;
  hours: string;
  nextCutoff: string;
  phone: string;
  services: string[];
  activeSlots: string[];
}

export interface RetailPartner {
  id: string;
  name: string;
  domain: string;
  category: string;
  avgProcessingDays: string;
}

export type CurrencyCode = 'XOF' | 'EUR' | 'XAF';

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  XOF: { symbol: 'FCFA', rate: 655.96, label: 'FCFA (XOF)' },
  EUR: { symbol: '€', rate: 1, label: 'EUR (€)' },
  XAF: { symbol: 'FCFA', rate: 655.96, label: 'FCFA (XAF)' },
};

export const CORRIDOR_HUBS = [
  { code: 'LFW', city: 'Lomé', label: 'Lomé · Siège Agoè Cacaveli (Togo)' },
  { code: 'CDG', city: 'Paris / ÎDF', label: 'Paris & Île-de-France · Plateforme Roissy / Relais' },
  { code: 'ABJ', city: 'Abidjan', label: 'Abidjan · Zone 4 & Port Bouët (Côte d\'Ivoire)' },
  { code: 'COO', city: 'Cotonou', label: 'Cotonou · Agence Akpakpa (Bénin)' },
  { code: 'DKR', city: 'Dakar', label: 'Dakar · Plateau (Sénégal)' },
  { code: 'LYN', city: 'Lyon', label: 'Lyon · Relais Partenaire Rhône-Alpes (France)' },
];

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    waybill: 'EVA-2026-TG988',
    division: 'EVADO Express · Fret Aérien',
    status: 'in_transit',
    originCode: 'LFW',
    originCity: 'Lomé',
    destinationCode: 'CDG',
    destinationCity: 'Paris',
    carrierRef: 'AF-861 Cargo Express',
    weightKg: 24.5,
    volumeM3: 0.16,
    eta: 'Livraison prévue 24h · Paris Relais Voltaire',
    shipperName: 'Koffi Agbeko',
    consigneeName: 'Afiwa Mensah',
    consigneePhone: '+33 7 53 80 63 18',
    checkpoints: [
      {
        id: 'c1',
        label: 'Dépôt en Agence',
        location: 'Lomé Agoè Cacaveli (TG)',
        timestamp: '26 Nov · 09:30 GMT',
        completed: true,
        detail: '2 cartons de pagnes Wax & denrées séchées pesés, filmés et scellés.',
      },
      {
        id: 'c2',
        label: 'Contrôle & Emballage Renforcé',
        location: 'Hub Aéroportuaire Lomé Gnassingbé',
        timestamp: '26 Nov · 15:10 GMT',
        completed: true,
        detail: 'Contrôle phytosanitaire validé et bordereau EVADO émis.',
      },
      {
        id: 'c3',
        label: 'En Vol vers Paris',
        location: 'LFW → CDG (AF-861)',
        timestamp: '27 Nov · 01:40 GMT',
        completed: true,
        detail: 'Colis embarqué en fret prioritaire 24h.',
      },
      {
        id: 'c4',
        label: 'Acheminement AFRO RELAY',
        location: 'Paris République / Chronopost',
        timestamp: 'Est. 27 Nov · 16:00 CET',
        completed: false,
        detail: 'Mise à disposition en commerce partenaire ou livraison ÎDF.',
      },
    ],
    manifest: [
      {
        sku: 'EVA-PAG-01',
        description: 'Pagnes Africains Wax & Tissus Traditionnels',
        hsCode: '5208.52',
        pieces: 1,
        weightKg: 14.0,
        declaredEur: 280,
      },
      {
        sku: 'EVA-DEN-04',
        description: 'Farines, épices & denrées locales séchées sous vide',
        hsCode: '1106.20',
        pieces: 1,
        weightKg: 10.5,
        declaredEur: 145,
      },
    ],
  },
  {
    waybill: 'EVA-2026-ABJ42',
    division: 'ED FASHION · E-commerce Assisté',
    status: 'in_transit',
    originCode: 'CDG',
    originCity: 'Paris',
    destinationCode: 'ABJ',
    destinationCity: 'Abidjan',
    carrierRef: 'AF-702 Freighter',
    weightKg: 9.4,
    volumeM3: 0.08,
    eta: 'Arrivée estimée 02 Déc · Agence Abidjan',
    shipperName: 'ED Fashion Paris Desk',
    consigneeName: 'Marie Diomandé',
    consigneePhone: '+225 07 48 92 10 33',
    checkpoints: [
      {
        id: 'c1',
        label: 'Achat Assisté Validé',
        location: 'Paris Procurement (SHEIN, Zara, Amazon)',
        timestamp: '20 Nov · 14:20 CET',
        completed: true,
        detail: 'Commande réglée via Wave / Mobile Money et vérifiée.',
      },
      {
        id: 'c2',
        label: 'Regroupement Entrepôt France',
        location: 'Plateforme Île-de-France',
        timestamp: '24 Nov · 17:45 CET',
        completed: true,
        detail: '3 colis consolidés gratuitement en 1 carton optimisé.',
      },
      {
        id: 'c3',
        label: 'Envol Cargo Afrique',
        location: 'CDG → ABJ (AF-702)',
        timestamp: '27 Nov · 10:15 CET',
        completed: true,
        detail: 'Transit aérien direct avec gestion douanière intégrée.',
      },
      {
        id: 'c4',
        label: 'Retrait en Agence EVADO',
        location: 'Abidjan Zone 4',
        timestamp: 'Est. 02 Déc · 11:00 GMT',
        completed: false,
        detail: 'Alerte SMS / WhatsApp dès disponibilité au comptoir.',
      },
    ],
    manifest: [
      {
        sku: 'EDF-ZARA-12',
        description: 'Articles mode Zara & SHEIN (regroupés)',
        hsCode: '6204.62',
        pieces: 1,
        weightKg: 6.2,
        declaredEur: 240,
      },
      {
        sku: 'EDF-AMZ-08',
        description: 'Accessoires maison & beauté Amazon.fr',
        hsCode: '3304.99',
        pieces: 1,
        weightKg: 3.2,
        declaredEur: 135,
      },
    ],
  },
  {
    waybill: 'EVA-2026-DKR19',
    division: 'AFRO RELAY · Points Relais',
    status: 'delivered',
    originCode: 'LFW',
    originCity: 'Lomé',
    destinationCode: 'LYN',
    destinationCity: 'Lyon',
    carrierRef: 'Chronopost Relais #69003',
    weightKg: 12.0,
    volumeM3: 0.09,
    eta: 'Livré le 25 Nov 2026',
    shipperName: 'Essi Kodjo',
    consigneeName: 'Jean-Marc Tossou',
    consigneePhone: '+33 6 44 19 82 10',
    checkpoints: [
      {
        id: 'c1',
        label: 'Dépôt Agence Lomé',
        location: 'Agoè Cacaveli',
        timestamp: '22 Nov · 11:00 GMT',
        completed: true,
        detail: 'Colis pesé et étiqueté pour livraison Point Relais Lyon.',
      },
      {
        id: 'c2',
        label: 'Fret Aérien & Douane',
        location: 'Lomé → Paris CDG',
        timestamp: '23 Nov · 19:30 CET',
        completed: true,
        detail: 'Dédouanement complet sans frais cachés.',
      },
      {
        id: 'c3',
        label: 'Réexpédition Chronopost',
        location: 'Hub Île-de-France → Lyon',
        timestamp: '24 Nov · 16:00 CET',
        completed: true,
        detail: 'Pris en charge par notre partenaire exclusif Chronopost.',
      },
      {
        id: 'c4',
        label: 'Retiré en Point Relais',
        location: 'Épicerie Soleil · Lyon 3e',
        timestamp: '25 Nov · 17:18 CET',
        completed: true,
        detail: 'Remis sur présentation de pièce d\'identité.',
      },
    ],
    manifest: [
      {
        sku: 'REL-COL-09',
        description: 'Tubercules, beurre de karité & vêtements',
        hsCode: '1515.90',
        pieces: 1,
        weightKg: 12.0,
        declaredEur: 180,
      },
    ],
  },
  {
    waybill: 'EVA-2026-COO77',
    division: 'EVADO Express · Fret Maritime',
    status: 'customs_action',
    originCode: 'CDG',
    originCity: 'Paris / Le Havre',
    destinationCode: 'COO',
    destinationCity: 'Cotonou',
    carrierRef: 'MSC-9142B Conteneur',
    weightKg: 320.0,
    volumeM3: 1.4,
    eta: 'En attente de validation bordereau',
    shipperName: 'Diaspora Équipements France',
    consigneeName: 'Établissements Houngbédji',
    consigneePhone: '+229 97 44 12 09',
    customsNote: 'Confirmation requise : veuillez valider la référence du destinataire ou le code BESC pour libérer le lot au port de Cotonou.',
    checkpoints: [
      {
        id: 'c1',
        label: 'Groupage Maritime Entrepôt',
        location: 'Plateforme Île-de-France',
        timestamp: '05 Nov · 10:00 CET',
        completed: true,
        detail: '4 cantines & cartons renforcés mis en conteneur groupé.',
      },
      {
        id: 'c2',
        label: 'Traversée Maritime',
        location: 'Le Havre → Port de Cotonou',
        timestamp: '08 Nov · 07:00 CET',
        completed: true,
        detail: 'Navigation maritime régulière Europe ↔ Afrique de l\'Ouest.',
      },
      {
        id: 'c3',
        label: 'Validation Douanière',
        location: 'Port de Cotonou (BJ)',
        timestamp: '26 Nov · 14:20 WAT',
        completed: false,
        isException: true,
        detail: 'Action requise : confirmer la référence BESC / identité pour remise en agence.',
      },
      {
        id: 'c4',
        label: 'Remise en Agence',
        location: 'Cotonou Akpakpa',
        timestamp: 'En attente',
        completed: false,
        detail: 'Mise à disposition dès mainlevée.',
      },
    ],
    manifest: [
      {
        sku: 'MAR-EQP-31',
        description: 'Électroménager & Effets Personnels (4 colis)',
        hsCode: '8516.60',
        pieces: 4,
        weightKg: 320.0,
        declaredEur: 1450,
      },
    ],
  },
];

export const RELAY_HUBS: HubLocation[] = [
  {
    id: 'lfw-agoe',
    code: 'LFW',
    name: 'Siège EVADO Groupe — Lomé',
    city: 'Lomé',
    country: 'Togo',
    region: 'Afrique',
    address: 'Agoè Cacaveli, à côté du Lycée Cacaveli (non loin du CEET), Lomé',
    hours: 'Lun – Sam · 08h00 – 18h00 GMT',
    nextCutoff: 'Départ Aérien 24h : Tous les jours à 16h30 GMT',
    phone: '+228 99 93 89 18',
    services: ['Dépôt Express 24h', 'Emballage Renforcé', 'Paiement T-Money / Flooz', 'Retrait ED Fashion'],
    activeSlots: ['Aujourd\'hui 14h00–16h00', 'Demain 09h00–11h30', 'Demain 14h30–17h00'],
  },
  {
    id: 'par-idf',
    code: 'PAR-IDF',
    name: 'Plateforme Logistique Île-de-France',
    city: 'Paris / ÎDF',
    country: 'France',
    region: 'France & Europe',
    address: 'Hub Logistique Nord Parisien & Réseau +50 Points Relais ÎDF',
    hours: 'Lun – Sam · 09h00 – 19h00 CET',
    nextCutoff: 'Consolidation & Chronopost : 17h30 CET',
    phone: '+33 7 53 80 63 18',
    services: ['Réception SHEIN / Zara / Amazon', 'Regroupement Gratuit', 'Envoi Maritime & Aérien'],
    activeSlots: ['Aujourd\'hui 15h00–17h00', 'Demain 10h00–12h00', 'Demain 14h00–17h00'],
  },
  {
    id: 'par-chateau',
    code: 'REL-75',
    name: 'AFRO RELAY — Paris 18e / République',
    city: 'Paris',
    country: 'France',
    region: 'France & Europe',
    address: 'Commerces & Épiceries Partenaires · Paris 11e, 18e & Saint-Denis',
    hours: 'Lun – Sam · 09h30 – 20h00 CET',
    nextCutoff: 'Navette hub ÎDF : 18h00 CET',
    phone: '+33 9 72 16 24 32',
    services: ['Retrait Point Relais Offert*', 'Dépôt Colis Diaspora', 'Réexpédition Chronopost'],
    activeSlots: ['Aujourd\'hui 16h00–19h00', 'Demain 10h00–13h00', 'Demain 15h00–18h30'],
  },
  {
    id: 'abj-zone4',
    code: 'ABJ',
    name: 'Agence EVADO — Abidjan',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    region: 'Afrique',
    address: 'Marcory Zone 4C, Abidjan',
    hours: 'Lun – Sam · 08h30 – 18h00 GMT',
    nextCutoff: 'Expédition Express Europe : Mar / Jeu / Sam 15h00',
    phone: '+228 99 93 89 18',
    services: ['Fret Aérien & Maritime', 'Retrait ED Fashion', 'Paiement Wave / Orange Money'],
    activeSlots: ['Aujourd\'hui 14h00–16h30', 'Demain 09h00–12h00', 'Demain 14h00–17h00'],
  },
  {
    id: 'coo-akpakpa',
    code: 'COO',
    name: 'Relais & Transit — Cotonou',
    city: 'Cotonou',
    country: 'Bénin',
    region: 'Afrique',
    address: 'Quartier Akpakpa, axe principal, Cotonou',
    hours: 'Lun – Sam · 08h30 – 17h30 WAT',
    nextCutoff: 'Navette Lomé / Cargo : 14h30 WAT',
    phone: '+228 71 67 88 73',
    services: ['Collecte Afrique → Europe', 'Remise en Agence', 'Groupage Maritime'],
    activeSlots: ['Demain 09h00–11h30', 'Demain 14h00–16h30', 'Sam 09h30–12h00'],
  },
  {
    id: 'dkr-plateau',
    code: 'DKR',
    name: 'Point Agence — Dakar',
    city: 'Dakar',
    country: 'Sénégal',
    region: 'Afrique',
    address: 'Plateau, Dakar',
    hours: 'Lun – Sam · 09h00 – 18h00 GMT',
    nextCutoff: 'Vol Cargo Paris : Lun / Mer / Ven 16h00 GMT',
    phone: '+228 99 93 89 18',
    services: ['Fret Aérien Express', 'Conciergerie ED Fashion', 'Paiement Wave'],
    activeSlots: ['Demain 09h30–12h00', 'Demain 14h30–17h00'],
  },
];

export const RETAIL_PARTNERS: RetailPartner[] = [
  { id: 'shein', name: 'SHEIN', domain: 'shein.com', category: 'Mode & Tendances', avgProcessingDays: '3–5j vers Entrepôt Paris' },
  { id: 'zara', name: 'Zara', domain: 'zara.com/fr', category: 'Prêt-à-porter', avgProcessingDays: '2j vers Entrepôt Paris' },
  { id: 'amazon', name: 'Amazon', domain: 'amazon.fr', category: 'High-Tech & Maison', avgProcessingDays: '1j Prime vers Paris' },
  { id: 'ikea', name: 'IKEA', domain: 'ikea.com/fr', category: 'Décoration & Maison', avgProcessingDays: '2–3j vers Entrepôt Paris' },
  { id: 'nike', name: 'Nike', domain: 'nike.com/fr', category: 'Sport & Sneakers', avgProcessingDays: '2–3j vers Entrepôt Paris' },
];
