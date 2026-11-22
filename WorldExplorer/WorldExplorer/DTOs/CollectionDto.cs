namespace WorldExplorer.API.DTOs;

public class CollectionDto
{
    public int TotalItems { get; set; }
    public int CollectedItems { get; set; }
    public List<CollectionItemDto> Items { get; set; } = new();
    public CollectionStatsDto Stats { get; set; } = new();
}

public class CollectionItemDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public string Emoji { get; set; } = "🏛️";
    public string? ImageUrl { get; set; }
    public string? Description { get; set; }
    public string Rarity { get; set; } = "Common";
    public bool IsCollected { get; set; }
    public DateTime? CollectedAt { get; set; }

    // Infos pays
    public int CountryId { get; set; }
    public string CountryName { get; set; } = "";
    public string CountryFlag { get; set; } = "";
}

public class CollectionStatsDto
{
    public int Monuments { get; set; }
    public int MonumentsTotal { get; set; }
    public int Culture { get; set; }
    public int CultureTotal { get; set; }
    public int Nature { get; set; }
    public int NatureTotal { get; set; }

    // Par rareté
    public int Common { get; set; }
    public int Rare { get; set; }
    public int Epic { get; set; }
    public int Legendary { get; set; }
}