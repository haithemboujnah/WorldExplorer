namespace WorldExplorer.API.DTOs;

public class UserProgressDto
{
    public int UserId { get; set; }
    public string Name { get; set; } = "";
    public string? Email { get; set; }       
    public int? Age { get; set; }
    public string AvatarUrl { get; set; } = "";
    public int Level { get; set; }
    public int Points { get; set; }
    public int Stars { get; set; }
    public int CountriesUnlocked { get; set; }
    public int TotalCountries { get; set; }
    public int ItemsCollected { get; set; }
    public int TotalItems { get; set; }
    public List<UnlockedCountryDto> UnlockedCountries { get; set; } = new();
    public List<BadgeDto> RecentBadges { get; set; } = new();
    public List<ExplorationEdgeDto> ExplorationEdges { get; set; } = new();
    public int TotalBadges { get; set; }           // ← NOUVEAU
    public int EarnedBadges { get; set; }          // ← NOUVEAU
    public AvatarPositionDto? AvatarPosition { get; set; }
}

public class UnlockedCountryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string FlagUrl { get; set; } = "";
    public string? Capital { get; set; }
    public string ContinentName { get; set; } = "";
    public bool IsOrigin { get; set; }
    public bool IsUnlocked { get; set; }
    public bool IsAccessible { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
}

public class BadgeDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string IconUrl { get; set; } = "🏅";
}

public class ExplorationEdgeDto
{
    public int FromCountryId { get; set; }
    public int ToCountryId { get; set; }
    public string FromLatitude { get; set; } = "";   // string pour éviter double parsing
    public string FromLongitude { get; set; } = "";
    public string ToLatitude { get; set; } = "";
    public string ToLongitude { get; set; } = "";
    public bool IsOriginEdge { get; set; }           // true si part du pays natal
}

public class AvatarPositionDto
{
    public int? CountryId { get; set; }
    public string? CountryName { get; set; }
    public string? CountryFlag { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }

    public string SkinColor { get; set; } = "🟡";
    public string ClothesColor { get; set; } = "#4F46E5";
    public string OutfitStyle { get; set; } = "explorer";
    public string Accessory { get; set; } = "none";
}