export type LocaleKey = "cir" | "lat" | "en";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface FeatureStat {
  icon: "bed" | "utensils" | "users" | "calendar" | "mountain" | "leaf";
  title: string;
  subtitle: string;
}

export interface PillarCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

export interface RoomCard {
  id: "double" | "bunk" | "family";
  name: string;
  guests: string;
  priceRsd: number;
  priceLabel: string;
  summary: string;
  image: string;
  alt: string;
  specs: string[];
}

export interface SeasonBlock {
  id: "spring" | "summer" | "autumn" | "winter";
  name: string;
  badge: string;
  items: string[];
}

export interface TrailRoute {
  id: string;
  name: string;
  distance: string;
  duration: string;
  elevation: string;
  difficulty: string;
  summary: string;
  gpxUrl: string;
}

export interface LodgeDictionary {
  brandTop: string;
  brandMain: string;
  brandSub: string;
  nav: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    heritageBadge: string;
  };
  features: FeatureStat[];
  story: {
    eyebrow: string;
    heading: string;
    body: string;
    bodySecond: string;
    cta: string;
    distances: { label: string; value: string }[];
  };
  pillarsHeading: string;
  pillars: PillarCard[];
  roomsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    chooseRoomCta: string;
    petTitle: string;
    petBody: string;
    rulesTitle: string;
    rules: string[];
    rooms: RoomCard[];
  };
  diningSection: {
    eyebrow: string;
    heading: string;
    body: string;
    highlights: { label: string; detail: string }[];
    cuisineEyebrow: string;
    cuisineHeading: string;
    cuisineBody: string;
    allergenNote: string;
    reserveTableCta: string;
  };
  seasonsSection: {
    heading: string;
    subheading: string;
    audiencesHeading: string;
    audiences: { title: string; desc: string }[];
    seasons: SeasonBlock[];
  };
  trailsBanner: {
    heading: string;
    body: string;
    cta: string;
    downloadGpx: string;
    routes: TrailRoute[];
  };
  bookingSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    syncBadge: string;
    tabs: {
      stay: string;
      table: string;
      event: string;
      tour: string;
    };
    calendarMonth: string;
    weekdays: string[];
    selectedNightsLabel: string;
    guestsLabel: string;
    roomTypeLabel: string;
    tableTimeLabel: string;
    eventTypeLabel: string;
    eventTypes: string[];
    tourTypeLabel: string;
    tourTypes: string[];
    contactInputLabel: string;
    contactPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    checkBtn: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetBtn: string;
    contactHeading: string;
    directionsHeading: string;
    directions: { from: string; info: string }[];
    openMaps: string;
    newsletterTitle: string;
    newsletterBody: string;
    newsletterPlaceholder: string;
    newsletterBtn: string;
    footerRights: string;
  };
}
