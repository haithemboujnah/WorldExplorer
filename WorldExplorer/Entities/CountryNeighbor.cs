namespace WorldExplorer.API.Entities;

public class CountryNeighbor
{
    public int CountryId { get; set; }
    public int NeighborId { get; set; }

    public Country Country { get; set; } = null!;
    public Country Neighbor { get; set; } = null!;
}