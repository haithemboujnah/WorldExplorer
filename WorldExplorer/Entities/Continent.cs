using System.Diagnostics.Metrics;

namespace WorldExplorer.API.Entities;

public class Continent
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;       // 'AF', 'EU'...
    public string? GeoJson { get; set; }
    public string ColorHex { get; set; } = "#4F46E5";

    public ICollection<Country> Countries { get; set; } = new List<Country>();
}