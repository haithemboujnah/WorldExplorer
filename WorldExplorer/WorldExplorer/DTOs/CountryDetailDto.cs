namespace WorldExplorer.API.DTOs;

public class CountryDetailDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string FlagUrl { get; set; } = "";
    public string? Capital { get; set; }
    public string? Language { get; set; }
    public string? Currency { get; set; }
    public string ContinentName { get; set; } = "";
    public bool IsOrigin { get; set; }
    public bool IsUnlocked { get; set; }
    public string? Description { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public bool IsAccessible { get; set; }
    public List<CollectibleDto> Collectibles { get; set; } = new();
    public List<NeighborDto> Neighbors { get; set; } = new();
}

public class CollectibleDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";  // Monument, CulturalObject, NaturalWonder
    public string? ImageUrl { get; set; }
    public string Emoji { get; set; } = "🏛️";  // emoji fallback
    public string? Description { get; set; }
    public string Rarity { get; set; } = "Common";
    public bool IsCollected { get; set; }
}

public class NeighborDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string FlagUrl { get; set; } = "";
    public bool IsUnlocked { get; set; }
}