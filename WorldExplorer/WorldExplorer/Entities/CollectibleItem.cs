namespace WorldExplorer.API.Entities;

public class CollectibleItem
{
    public int Id { get; set; }
    public int CountryId { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "Monument"; // Monument, CulturalObject, NaturalWonder
    public string? ImageUrl { get; set; }
    public string Emoji { get; set; } = "🏛️";
    public string? Description { get; set; }
    public string Rarity { get; set; } = "Common";     // Common, Rare, Epic, Legendary

    public Country Country { get; set; } = null!;
}