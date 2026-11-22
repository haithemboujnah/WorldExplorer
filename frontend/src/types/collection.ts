export interface CollectionItem {
  id: number;
  name: string;
  category: 'Monument' | 'CulturalObject' | 'NaturalWonder';
  emoji: string;
  imageUrl?: string;
  description?: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  isCollected: boolean;
  collectedAt?: string;
  countryId: number;
  countryName: string;
  countryFlag: string;
}

export interface CollectionStats {
  monuments: number;
  monumentsTotal: number;
  culture: number;
  cultureTotal: number;
  nature: number;
  natureTotal: number;
  common: number;
  rare: number;
  epic: number;
  legendary: number;
}

export interface Collection {
  totalItems: number;
  collectedItems: number;
  items: CollectionItem[];
  stats: CollectionStats;
}