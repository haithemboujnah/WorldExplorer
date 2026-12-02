using System.ComponentModel.DataAnnotations;

namespace WorldExplorer.API.DTOs;

public class AvatarDto
{
    public string SkinColor { get; set; } = "🟡";
    public string ClothesColor { get; set; } = "#4F46E5";
    public string OutfitStyle { get; set; } = "explorer";
    public string Accessory { get; set; } = "none";

    // Infos de position
    public int? CurrentCountryId { get; set; }
    public string? CurrentCountryName { get; set; }
    public string? CurrentCountryFlag { get; set; }
}

public class UpdateAvatarDto
{
    [Required] public string SkinColor { get; set; } = "🟡";
    [Required] public string ClothesColor { get; set; } = "#4F46E5";
    [Required] public string OutfitStyle { get; set; } = "explorer";
    [Required] public string Accessory { get; set; } = "none";
}

public class TravelDto
{
    [Required] public int DestinationCountryId { get; set; }
}