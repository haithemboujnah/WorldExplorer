export interface Collectible {
  id: number;
  name: string;
  category: 'Monument' | 'CulturalObject' | 'NaturalWonder';
  imageUrl?: string;
  emoji: string;
  description?: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  isCollected: boolean;
}

export interface Neighbor {
  id: number;
  name: string;
  code: string;
  flagUrl: string;
  isUnlocked: boolean;
}

export interface CountryDetail {
  id: number;
  name: string;
  code: string;
  code2: string;              // ✅
  flagUrl: string;
  flagImageUrl?: string;      // ✅
  capital?: string;
  language?: string;
  currency?: string;
  continentName: string;
  isOrigin: boolean;
  isUnlocked: boolean;
  isAccessible: boolean;
  description?: string;
  latitude?: number;
  longitude?: number;

  area?: number;
  population?: number;
  localization?: string;
  culture?: string;
  gastronomy?: string;
  faunaFlora?: string;
  funFacts: string[];

  collectibles: Collectible[];
  neighbors: Neighbor[];
}