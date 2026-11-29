namespace WorldExplorer.API.DTOs;

public class CountryDetailDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public string Code2 { get; set; } = "";         // ✅
    public string FlagUrl { get; set; } = "";       // emoji
    public string? FlagImageUrl { get; set; }       // ✅ vrai drapeau
    public string? Capital { get; set; }
    public string? Language { get; set; }
    public string? Currency { get; set; }
    public string ContinentName { get; set; } = "";
    public bool IsOrigin { get; set; }
    public bool IsUnlocked { get; set; }
    public bool IsAccessible { get; set; }
    public string? Description { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }

    // ✅ NOUVEAUX CHAMPS
    public long? Area { get; set; }
    public long? Population { get; set; }
    public string? Localization { get; set; }
    public string? Culture { get; set; }
    public string? Gastronomy { get; set; }
    public string? FaunaFlora { get; set; }
    public List<string> FunFacts { get; set; } = new();   // séparé de '||'

    public List<CollectibleDto> Collectibles { get; set; } = new();
    public List<NeighborDto> Neighbors { get; set; } = new();
}

public class CollectibleDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public string? ImageUrl { get; set; }
    public string Emoji { get; set; } = "🏛️";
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