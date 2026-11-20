using System.ComponentModel.DataAnnotations;

namespace WorldExplorer.API.DTOs;

public class SignupDto
{
    [Required, MinLength(2), MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(6)]
    public string Password { get; set; } = string.Empty;

    [Range(6, 10)]
    public int Age { get; set; }

    [Required]
    public string AvatarUrl { get; set; } = "🦁";

    [Required]
    public string OriginCountryCode { get; set; } = string.Empty;
}