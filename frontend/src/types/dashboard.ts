export interface UnlockedCountry {
  id: number;
  name: string;
  code: string;
  flagUrl: string;
  capital?: string;
  continentName: string;
  isOrigin: boolean;
  isUnlocked: boolean;   // ← NOUVEAU
  latitude?: number;
  longitude?: number;
}

export interface Badge {
  id: number;
  name: string;
  iconUrl: string;
}

export interface UserProgress {
  userId: number;
  name: string;
  email?: string;
  age?: number;
  avatarUrl: string;
  level: number;
  points: number;
  stars: number;
  countriesUnlocked: number;
  totalCountries: number;
  itemsCollected: number;
  totalItems: number;
  unlockedCountries: UnlockedCountry[];   // contient TOUS les pays
  recentBadges: Badge[];
  explorationEdges: ExplorationEdge[];
}

export interface ExplorationEdge {
  fromCountryId: number;
  toCountryId: number;
  fromLatitude: string;
  fromLongitude: string;
  toLatitude: string;
  toLongitude: string;
  isOriginEdge: boolean;
}