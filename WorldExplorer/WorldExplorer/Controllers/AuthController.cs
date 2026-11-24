using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs;
using WorldExplorer.API.Entities;
using WorldExplorer.API.Services;

namespace WorldExplorer.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<User> _userManager;
    private readonly SignInManager<User> _signInManager;
    private readonly ITokenService _tokenService;
    private readonly ApplicationDbContext _db;

    public AuthController(
        UserManager<User> userManager,
        SignInManager<User> signInManager,
        ITokenService tokenService,
        ApplicationDbContext db)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _tokenService = tokenService;
        _db = db;
    }

    // ==========================================
    // POST: api/auth/signup
    // ==========================================
    [HttpPost("signup")]
    public async Task<IActionResult> Signup([FromBody] SignupDto dto)
    {
        // 1. Vérifier le pays
        var country = await _db.Countries.FirstOrDefaultAsync(c => c.Code == dto.OriginCountryCode);
        if (country == null)
            return BadRequest(new { message = "Pays d'origine invalide." });

        // 2. Vérifier email déjà utilisé
        if (await _userManager.FindByEmailAsync(dto.Email) != null)
            return BadRequest(new { message = "Un compte existe déjà avec cet email." });

        // 3. Créer l'utilisateur
        var user = new User
        {
            UserName = dto.Email,
            Email = dto.Email,
            Name = dto.Name,
            Age = dto.Age,
            AvatarUrl = dto.AvatarUrl,
            OriginCountryId = country.Id,
            EmailConfirmed = true
        };

        var result = await _userManager.CreateAsync(user, dto.Password);
        if (!result.Succeeded)
            return BadRequest(new { message = string.Join(" | ", result.Errors.Select(e => e.Description)) });

        // 4. Rôle Enfant
        await _userManager.AddToRoleAsync(user, "Enfant");

        // Créer la config avatar par défaut
        _db.AvatarConfigs.Add(new AvatarConfig
        {
            UserId = user.Id,
            SkinColor = "🟡",
            ClothesColor = "#4F46E5",
            OutfitStyle = "explorer",
            Accessory = "none",
        });

        // Position actuelle = pays natal
        user.CurrentCountryId = country.Id;
        await _userManager.UpdateAsync(user);

        // 5. Réponse
        var roles = await _userManager.GetRolesAsync(user);
        return Ok(new AuthResponseDto
        {
            Token = _tokenService.GenerateToken(user, roles),
            User = new UserDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email!,
                AvatarUrl = user.AvatarUrl,
                Role = roles.FirstOrDefault() ?? "Enfant",
                Points = user.Points,
                Level = user.Level
            }
        });
    }

    // ==========================================
    // POST: api/auth/login
    // ==========================================
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var user = await _userManager.FindByEmailAsync(dto.Email);
        if (user == null || !user.IsActive)
            return Unauthorized(new { message = "Email ou mot de passe incorrect." });

        var check = await _signInManager.CheckPasswordSignInAsync(user, dto.Password, false);
        if (!check.Succeeded)
            return Unauthorized(new { message = "Email ou mot de passe incorrect." });

        // Mise à jour last login
        user.LastLoginAt = DateTime.UtcNow;
        await _userManager.UpdateAsync(user);

        var roles = await _userManager.GetRolesAsync(user);
        return Ok(new AuthResponseDto
        {
            Token = _tokenService.GenerateToken(user, roles),
            User = new UserDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email!,
                AvatarUrl = user.AvatarUrl,
                Role = roles.FirstOrDefault() ?? "Enfant",
                Points = user.Points,
                Level = user.Level
            }
        });
    }
}