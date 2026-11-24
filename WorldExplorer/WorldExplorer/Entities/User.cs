
using Microsoft.AspNetCore.Identity;

namespace WorldExplorer.API.Entities;

public class User : IdentityUser<int>
{
    public string Name { get; set; } = string.Empty;
    public int? Age { get; set; }
    public string? AvatarUrl { get; set; }

    public int? OriginCountryId { get; set; }
    public Country? OriginCountry { get; set; }

    // Position actuelle du personnage dans le jeu
    public int? CurrentCountryId { get; set; }
    public Country? CurrentCountry { get; set; }

    public int Points { get; set; } = 0;
    public int Level { get; set; } = 1;
    public int Stars { get; set; } = 0;
    public bool IsActive { get; set; } = true;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastLoginAt { get; set; }
}
