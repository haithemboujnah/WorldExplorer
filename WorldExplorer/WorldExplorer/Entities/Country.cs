namespace WorldExplorer.API.Entities;

public class Country
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;        // ISO alpha-3
    public string? Capital { get; set; }
    public string? FlagUrl { get; set; }
    public string? Language { get; set; }
    public string? Currency { get; set; }
    public int ContinentId { get; set; }
    public string? GeoJson { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public bool IsActive { get; set; } = true;
    public string? Description { get; set; }

    public Continent Continent { get; set; } = null!;
    public ICollection<CollectibleItem> Collectibles { get; set; } = new List<CollectibleItem>();
}