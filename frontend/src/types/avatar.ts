export interface Avatar {
  skinColor: string;
  clothesColor: string;
  outfitStyle: 'explorer' | 'adventurer' | 'scientist' | 'king' | 'ninja' | 'pirate';
  accessory: 'none' | 'hat' | 'glasses' | 'backpack' | 'scarf' | 'crown';
  currentCountryId?: number;
  currentCountryName?: string;
  currentCountryFlag?: string;
}

export interface UpdateAvatarPayload {
  skinColor: string;
  clothesColor: string;
  outfitStyle: string;
  accessory: string;
}

export interface TravelPayload {
  destinationCountryId: number;
}