using System.Collections.Generic;
using System;
using System.ComponentModel.DataAnnotations;

namespace WorldExplorer.API.DTOs.Admin;

// =====================================================
// Pagination générique
// =====================================================
public class PagedResult<T>
{
    public List<T> Items { get; set; } = new();
    public int Total { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
}

// =====================================================
// A02 — Tableau de bord
// =====================================================
public class AdminDashboardDto
{
    public int TotalChildren { get; set; }
    public int ActiveChildren { get; set; }
    public int NewChildrenLast7Days { get; set; }
    public int TotalCountries { get; set; }
    public int ActiveCountries { get; set; }
    public int TotalContinents { get; set; }
    public int TotalQuestions { get; set; }
    public int TotalCollectibles { get; set; }
    public int TotalBadges { get; set; }
    public int TotalQuizAttempts { get; set; }
    public int TotalUnlocks { get; set; }
    public int TotalBadgesEarned { get; set; }
    public double AverageLevel { get; set; }

    public List<DailyCountDto> SignupsLast14Days { get; set; } = new();
    public List<ContinentStatDto> UnlocksByContinent { get; set; } = new();
    public List<TopChildDto> TopChildren { get; set; } = new();
    public List<CountryStatDto> MostUnlockedCountries { get; set; } = new();
    public List<CountryStatDto> CountriesWithFewQuestions { get; set; } = new();
}

public class DailyCountDto
{
    public string Date { get; set; } = "";   // yyyy-MM-dd
    public int Count { get; set; }
}

public class ContinentStatDto
{
    public string Name { get; set; } = "";
    public string ColorHex { get; set; } = "";
    public int Count { get; set; }
}

public class TopChildDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string? AvatarUrl { get; set; }
    public int Points { get; set; }
    public int Level { get; set; }
    public int Stars { get; set; }
}

public class CountryStatDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string? FlagUrl { get; set; }
    public int Count { get; set; }
}

// =====================================================
// A03 — Enfants
// =====================================================
public class AdminUserListItemDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public int? Age { get; set; }
    public string? AvatarUrl { get; set; }
    public string? OriginCountryName { get; set; }
    public string? OriginCountryFlag { get; set; }
    public int Points { get; set; }
    public int Level { get; set; }
    public int Stars { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? LastLoginAt { get; set; }
    public int CountriesUnlocked { get; set; }
}

public class AdminUserDetailDto : AdminUserListItemDto
{
    public int? OriginCountryId { get; set; }
    public int? CurrentCountryId { get; set; }
}

public class AdminUserCreateDto
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = "";

    [Required, EmailAddress]
    public string Email { get; set; } = "";

    [Required, MinLength(6)]
    public string Password { get; set; } = "";

    [Range(3, 18)]
    public int? Age { get; set; }

    public string? AvatarUrl { get; set; } = "🦁";

    [Required]
    public int OriginCountryId { get; set; }

    public bool IsActive { get; set; } = true;
}

public class AdminUserUpdateDto
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = "";

    [Required, EmailAddress]
    public string Email { get; set; } = "";

    [Range(3, 18)]
    public int? Age { get; set; }

    public string? AvatarUrl { get; set; }

    public int? OriginCountryId { get; set; }

    public int Points { get; set; }
    public int Level { get; set; } = 1;
    public int Stars { get; set; }
    public bool IsActive { get; set; } = true;

    /// <summary>Laisser vide pour ne pas changer le mot de passe.</summary>
    public string? NewPassword { get; set; }
}

// =====================================================
// A11 — Progression
// =====================================================
public class AdminProgressRowDto
{
    public int UserId { get; set; }
    public string Name { get; set; } = "";
    public string? AvatarUrl { get; set; }
    public int Level { get; set; }
    public int Points { get; set; }
    public int Stars { get; set; }
    public int CountriesUnlocked { get; set; }
    public int ContinentsExplored { get; set; }
    public int QuizAttempts { get; set; }
    public int PerfectQuizzes { get; set; }
    public int ItemsCollected { get; set; }
    public int BadgesEarned { get; set; }
    public DateTime? LastLoginAt { get; set; }
}

public class AdminUserProgressDto
{
    public AdminProgressRowDto Summary { get; set; } = new();
    public List<AdminCountryProgressDto> Countries { get; set; } = new();
    public List<AdminEarnedBadgeDto> Badges { get; set; } = new();
    public List<AdminCollectedItemDto> Items { get; set; } = new();
}

public class AdminCountryProgressDto
{
    public int CountryId { get; set; }
    public string CountryName { get; set; } = "";
    public string? FlagUrl { get; set; }
    public string ContinentName { get; set; } = "";
    public bool IsUnlocked { get; set; }
    public int BestQuizScore { get; set; }
    public int LastQuizTotal { get; set; }
    public int AttemptsCount { get; set; }
    public int BestStarsEarned { get; set; }
    public int LastStarsEarned { get; set; }
    public int LastTimeSpentSeconds { get; set; }
    public DateTime? UnlockedAt { get; set; }
}

public class AdminEarnedBadgeDto
{
    public int BadgeId { get; set; }
    public string Name { get; set; } = "";
    public string IconUrl { get; set; } = "";
    public string Rarity { get; set; } = "";
    public DateTime EarnedAt { get; set; }
}

public class AdminCollectedItemDto
{
    public int ItemId { get; set; }
    public string Name { get; set; } = "";
    public string Emoji { get; set; } = "";
    public string CountryName { get; set; } = "";
    public DateTime CollectedAt { get; set; }
}

// =====================================================
// Continents
// =====================================================
public class AdminContinentDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string ColorHex { get; set; } = "#4F46E5";
    public int CountriesCount { get; set; }
}

public class AdminContinentSaveDto
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = "";

    [Required, MinLength(2), MaxLength(5)]
    public string Code { get; set; } = "";

    [Required, RegularExpression("^#[0-9A-Fa-f]{6}$", ErrorMessage = "Couleur hex invalide (ex: #4F46E5).")]
    public string ColorHex { get; set; } = "#4F46E5";
}

// =====================================================
// A04 / A10 — Pays + contenu éducatif
// =====================================================
public class AdminCountryListItemDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string Code2 { get; set; } = "";
    public string? Capital { get; set; }
    public string? FlagUrl { get; set; }
    public string? FlagImageUrl { get; set; }
    public string? Language { get; set; }
    public int ContinentId { get; set; }
    public string ContinentName { get; set; } = "";
    public bool IsActive { get; set; }
    public int QuestionsCount { get; set; }
    public int CollectiblesCount { get; set; }
    public int NeighborsCount { get; set; }
}

public class AdminCountryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string Code2 { get; set; } = "";
    public string? Capital { get; set; }
    public string? FlagUrl { get; set; }
    public string? FlagImageUrl { get; set; }
    public string? Language { get; set; }
    public string? Currency { get; set; }
    public int ContinentId { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public bool IsActive { get; set; }
    public long? Area { get; set; }
    public long? Population { get; set; }
    public string? Localization { get; set; }
    public string? Description { get; set; }
    public string? Culture { get; set; }
    public string? Gastronomy { get; set; }
    public string? FaunaFlora { get; set; }
    public List<string> FunFacts { get; set; } = new();
}

public class AdminCountrySaveDto
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = "";

    [Required, StringLength(3, MinimumLength = 3, ErrorMessage = "Le code ISO3 doit faire 3 lettres.")]
    public string Code { get; set; } = "";

    [Required, StringLength(2, MinimumLength = 2, ErrorMessage = "Le code ISO2 doit faire 2 lettres.")]
    public string Code2 { get; set; } = "";

    public string? Capital { get; set; }
    public string? FlagUrl { get; set; }
    public string? FlagImageUrl { get; set; }
    public string? Language { get; set; }
    public string? Currency { get; set; }

    [Required]
    public int ContinentId { get; set; }

    [Range(-90, 90)]
    public double? Latitude { get; set; }

    [Range(-180, 180)]
    public double? Longitude { get; set; }

    public bool IsActive { get; set; } = true;
    public long? Area { get; set; }
    public long? Population { get; set; }
    public string? Localization { get; set; }
    public string? Description { get; set; }
    public string? Culture { get; set; }
    public string? Gastronomy { get; set; }
    public string? FaunaFlora { get; set; }
    public List<string> FunFacts { get; set; } = new();
}

// =====================================================
// A05 — Voisins
// =====================================================
public class AdminNeighborDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string? FlagUrl { get; set; }
}

public class AdminNeighborsSaveDto
{
    public List<int> NeighborIds { get; set; } = new();

    /// <summary>Si vrai, la relation est créée dans les deux sens (A voisin de B ⇔ B voisin de A).</summary>
    public bool Symmetric { get; set; } = true;
}

// =====================================================
// A06 / A07 — Questions + réponses
// =====================================================
public class AdminQuestionDto
{
    public int Id { get; set; }
    public int CountryId { get; set; }
    public string CountryName { get; set; } = "";
    public string? CountryFlag { get; set; }
    public string Text { get; set; } = "";
    public string Type { get; set; } = "";
    public string OptionA { get; set; } = "";
    public string OptionB { get; set; } = "";
    public string OptionC { get; set; } = "";
    public string OptionD { get; set; } = "";
    public string CorrectOption { get; set; } = "A";
    public int Difficulty { get; set; }
}

public class AdminQuestionSaveDto
{
    [Required]
    public int CountryId { get; set; }

    [Required, MaxLength(500)]
    public string Text { get; set; } = "";

    [Required]
    public string Type { get; set; } = "Capital";

    [Required] public string OptionA { get; set; } = "";
    [Required] public string OptionB { get; set; } = "";
    [Required] public string OptionC { get; set; } = "";
    [Required] public string OptionD { get; set; } = "";

    [Required, RegularExpression("^[ABCDabcd]$", ErrorMessage = "La bonne réponse doit être A, B, C ou D.")]
    public string CorrectOption { get; set; } = "A";

    [Range(1, 3)]
    public int Difficulty { get; set; } = 1;
}

// =====================================================
// A08 — Monuments / objets
// =====================================================
public class AdminCollectibleDto
{
    public int Id { get; set; }
    public int CountryId { get; set; }
    public string CountryName { get; set; } = "";
    public string? CountryFlag { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public string? ImageUrl { get; set; }
    public string Emoji { get; set; } = "";
    public string? Description { get; set; }
    public string Rarity { get; set; } = "";
    public int CollectedCount { get; set; }
}

public class AdminCollectibleSaveDto
{
    [Required]
    public int CountryId { get; set; }

    [Required, MaxLength(150)]
    public string Name { get; set; } = "";

    [Required]
    public string Category { get; set; } = "Monument";

    public string? ImageUrl { get; set; }
    public string Emoji { get; set; } = "🏛️";
    public string? Description { get; set; }

    [Required]
    public string Rarity { get; set; } = "Common";
}

// =====================================================
// A09 — Badges / récompenses
// =====================================================
public class AdminBadgeDto
{
    public int Id { get; set; }
    public string Code { get; set; } = "";
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string IconUrl { get; set; } = "";
    public string ConditionType { get; set; } = "";
    public int ConditionValue { get; set; }
    public string Rarity { get; set; } = "";
    public int EarnedCount { get; set; }
}

public class AdminBadgeSaveDto
{
    [Required, MaxLength(50), RegularExpression("^[a-z0-9_]+$", ErrorMessage = "Code : minuscules, chiffres et _ uniquement.")]
    public string Code { get; set; } = "";

    [Required, MaxLength(100)]
    public string Name { get; set; } = "";

    public string Description { get; set; } = "";
    public string IconUrl { get; set; } = "🏅";

    [Required]
    public string ConditionType { get; set; } = "CountriesCount";

    [Range(1, 100000)]
    public int ConditionValue { get; set; } = 1;

    [Required]
    public string Rarity { get; set; } = "Common";
}

// =====================================================
// Listes de valeurs autorisées (partagées)
// =====================================================
public static class AdminConstants
{
    public static readonly string[] QuestionTypes =
        { "Flag", "FlagImage", "Capital", "Continent", "Language", "Culture", "Monument", "NaturalWonder" };

    public static readonly string[] CollectibleCategories =
        { "Monument", "CulturalObject", "NaturalWonder" };

    public static readonly string[] Rarities =
        { "Common", "Rare", "Epic", "Legendary" };

    public static readonly string[] BadgeConditionTypes =
        { "CountriesCount", "QuizCount", "PerfectQuiz", "ItemsCount", "StarsCount" };
}