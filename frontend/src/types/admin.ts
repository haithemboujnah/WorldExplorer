// ============ Types de l'espace administrateur ============

export interface PagedResult<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

// ---- A02 Dashboard
export interface AdminDashboard {
    totalChildren: number;
    activeChildren: number;
    newChildrenLast7Days: number;
    totalCountries: number;
    activeCountries: number;
    totalContinents: number;
    totalQuestions: number;
    totalCollectibles: number;
    totalBadges: number;
    totalQuizAttempts: number;
    totalUnlocks: number;
    totalBadgesEarned: number;
    averageLevel: number;
    signupsLast14Days: { date: string; count: number }[];
    unlocksByContinent: { name: string; colorHex: string; count: number }[];
    topChildren: { id: number; name: string; avatarUrl?: string; points: number; level: number; stars: number }[];
    mostUnlockedCountries: CountryStat[];
    countriesWithFewQuestions: CountryStat[];
}

export interface CountryStat {
    id: number;
    name: string;
    flagUrl?: string;
    count: number;
}

// ---- A03 Enfants
export interface AdminUser {
    id: number;
    name: string;
    email: string;
    age?: number | null;
    avatarUrl?: string;
    originCountryId?: number | null;
    originCountryName?: string;
    originCountryFlag?: string;
    currentCountryId?: number | null;
    points: number;
    level: number;
    stars: number;
    isActive: boolean;
    createdAt: string;
    lastLoginAt?: string | null;
    countriesUnlocked: number;
}

export interface AdminUserCreate {
    name: string;
    email: string;
    password: string;
    age?: number | null;
    avatarUrl?: string;
    originCountryId: number;
    isActive: boolean;
}

export interface AdminUserUpdate {
    name: string;
    email: string;
    age?: number | null;
    avatarUrl?: string;
    originCountryId?: number | null;
    points: number;
    level: number;
    stars: number;
    isActive: boolean;
    newPassword?: string;
}

// ---- A11 Progression
export interface AdminProgressRow {
    userId: number;
    name: string;
    avatarUrl?: string;
    level: number;
    points: number;
    stars: number;
    countriesUnlocked: number;
    continentsExplored: number;
    quizAttempts: number;
    perfectQuizzes: number;
    itemsCollected: number;
    badgesEarned: number;
    lastLoginAt?: string | null;
}

export interface AdminUserProgress {
    summary: AdminProgressRow;
    countries: {
        countryId: number;
        countryName: string;
        flagUrl?: string;
        continentName: string;
        isUnlocked: boolean;
        bestQuizScore: number;
        lastQuizTotal: number;
        attemptsCount: number;
        bestStarsEarned: number;
        lastStarsEarned: number;
        lastTimeSpentSeconds: number;
        unlockedAt?: string | null;
    }[];
    badges: { badgeId: number; name: string; iconUrl: string; rarity: string; earnedAt: string }[];
    items: { itemId: number; name: string; emoji: string; countryName: string; collectedAt: string }[];
}

// ---- Continents
export interface AdminContinent {
    id: number;
    name: string;
    code: string;
    colorHex: string;
    countriesCount: number;
}
export type AdminContinentSave = Omit<AdminContinent, 'id' | 'countriesCount'>;

// ---- A04 / A10 Pays
export interface AdminCountryListItem {
    id: number;
    name: string;
    code: string;
    code2: string;
    capital?: string;
    flagUrl?: string;
    flagImageUrl?: string;
    language?: string;
    continentId: number;
    continentName: string;
    isActive: boolean;
    questionsCount: number;
    collectiblesCount: number;
    neighborsCount: number;
}

export interface AdminCountry {
    id?: number;
    name: string;
    code: string;
    code2: string;
    capital?: string | null;
    flagUrl?: string | null;
    flagImageUrl?: string | null;
    language?: string | null;
    currency?: string | null;
    continentId: number;
    latitude?: number | null;
    longitude?: number | null;
    isActive: boolean;
    area?: number | null;
    population?: number | null;
    localization?: string | null;
    description?: string | null;
    culture?: string | null;
    gastronomy?: string | null;
    faunaFlora?: string | null;
    funFacts: string[];
}

// ---- A05 Voisins / options
export interface CountryOption {
    id: number;
    name: string;
    code: string;
    flagUrl?: string;
}

// ---- A06 / A07 Questions
export interface AdminQuestion {
    id: number;
    countryId: number;
    countryName: string;
    countryFlag?: string;
    text: string;
    type: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctOption: 'A' | 'B' | 'C' | 'D';
    difficulty: number;
}
export type AdminQuestionSave = Omit<AdminQuestion, 'id' | 'countryName' | 'countryFlag'>;

// ---- A08 Monuments / objets
export interface AdminCollectible {
    id: number;
    countryId: number;
    countryName: string;
    countryFlag?: string;
    name: string;
    category: string;
    imageUrl?: string | null;
    emoji: string;
    description?: string | null;
    rarity: string;
    collectedCount: number;
}
export type AdminCollectibleSave = Omit<AdminCollectible, 'id' | 'countryName' | 'countryFlag' | 'collectedCount'>;

// ---- A09 Badges
export interface AdminBadge {
    id: number;
    code: string;
    name: string;
    description: string;
    iconUrl: string;
    conditionType: string;
    conditionValue: number;
    rarity: string;
    earnedCount: number;
}
export type AdminBadgeSave = Omit<AdminBadge, 'id' | 'earnedCount'>;

// ---- Libellés FR (affichage)
export const QUESTION_TYPE_LABELS: Record<string, string> = {
    Flag: '🏳️ Drapeau (emoji)',
    FlagImage: '🖼️ Drapeau (image)',
    Capital: '🏙️ Capitale',
    Continent: '🌍 Continent',
    Language: '🗣️ Langue',
    Culture: '🎭 Culture',
    Monument: '🏛️ Monument',
    NaturalWonder: '🏞️ Merveille naturelle',
};

export const CATEGORY_LABELS: Record<string, string> = {
    Monument: '🏛️ Monument',
    CulturalObject: '🎎 Objet culturel',
    NaturalWonder: '🏞️ Merveille naturelle',
};

export const RARITY_LABELS: Record<string, string> = {
    Common: 'Commun',
    Rare: 'Rare',
    Epic: 'Épique',
    Legendary: 'Légendaire',
};

export const CONDITION_LABELS: Record<string, string> = {
    CountriesCount: 'Nombre de pays débloqués',
    QuizCount: 'Nombre de quiz réussis',
    PerfectQuiz: 'Nombre de quiz parfaits',
    ItemsCount: "Nombre d'objets collectés",
    StarsCount: "Nombre d'étoiles",
};