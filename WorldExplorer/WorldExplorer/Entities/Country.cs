namespace WorldExplorer.API.Entities;

public class Country
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";          // ISO3 (FRA)
    public string Code2 { get; set; } = "";         // ISO2 (FR) — pour les drapeaux
    public string? Capital { get; set; }
    public string? FlagUrl { get; set; }            // emoji legacy
    public string? FlagImageUrl { get; set; }       // ✅ URL du vrai drapeau
    public string? Language { get; set; }
    public string? Currency { get; set; }
    public int ContinentId { get; set; }
    public string? GeoJson { get; set; }
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public bool IsActive { get; set; } = true;

    public long? Area { get; set; }                 // en km²
    public long? Population { get; set; }           // nombre d'habitants
    public string? Localization { get; set; }       // "Europe de l'Ouest"
    public string? Description { get; set; }        // déjà existant
    public string? Culture { get; set; }            // traditions (texte long)
    public string? Gastronomy { get; set; }         // gastronomie (texte long)
    public string? FaunaFlora { get; set; }         // animaux et nature
    public string? FunFacts { get; set; }           // anecdotes séparées par '||'

    public Continent Continent { get; set; } = null!;
    public ICollection<CollectibleItem> Collectibles { get; set; } = new List<CollectibleItem>();
}