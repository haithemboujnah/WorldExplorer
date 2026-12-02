using System.ComponentModel.DataAnnotations;

namespace WorldExplorer.API.DTOs;

public class UpdateProfileDto
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = "";

    [Range(6, 10)]
    public int? Age { get; set; }

    [Required]
    public string AvatarUrl { get; set; } = "🦁";
}