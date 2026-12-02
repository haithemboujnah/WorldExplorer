using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AvatarController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly UserManager<User> _userManager;

    public AvatarController(ApplicationDbContext db, UserManager<User> userManager)
    {
        _db = db;
        _userManager = userManager;
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)
                  ?? User.FindFirstValue("sub")!);

    // ==================================================
    // GET /api/avatar
    // ==================================================
    [HttpGet]
    public async Task<ActionResult<AvatarDto>> GetAvatar()
    {
        var userId = GetUserId();
        var user = await _db.Users
            .Include(u => u.CurrentCountry)
            .FirstOrDefaultAsync(u => u.Id == userId);
        if (user == null) return Unauthorized();

        var config = await _db.AvatarConfigs
            .FirstOrDefaultAsync(a => a.UserId == userId);

        // Créer si absent
        if (config == null)
        {
            config = new AvatarConfig { UserId = userId };
            _db.AvatarConfigs.Add(config);
            await _db.SaveChangesAsync();
        }

        return Ok(new AvatarDto
        {
            SkinColor = config.SkinColor,
            ClothesColor = config.ClothesColor,
            OutfitStyle = config.OutfitStyle,
            Accessory = config.Accessory,
            CurrentCountryId = user.CurrentCountryId ?? user.OriginCountryId,
            CurrentCountryName = user.CurrentCountry?.Name,
            CurrentCountryFlag = user.CurrentCountry?.FlagUrl,
        });
    }

    // ==================================================
    // PUT /api/avatar
    // ==================================================
    [HttpPut]
    public async Task<ActionResult<AvatarDto>> UpdateAvatar([FromBody] UpdateAvatarDto dto)
    {
        var userId = GetUserId();

        // Validation whitelist
        var allowedSkins = new[] { "⚪", "🟡", "🟤", "⚫", "🟠", "🟢" };
        var allowedOutfits = new[] { "explorer", "adventurer", "scientist", "king", "ninja", "pirate" };
        var allowedAccessories = new[] { "none", "hat", "glasses", "backpack", "scarf", "crown" };

        if (!allowedSkins.Contains(dto.SkinColor))
            return BadRequest(new { message = "Couleur de peau invalide." });
        if (!allowedOutfits.Contains(dto.OutfitStyle))
            return BadRequest(new { message = "Style vestimentaire invalide." });
        if (!allowedAccessories.Contains(dto.Accessory))
            return BadRequest(new { message = "Accessoire invalide." });

        var config = await _db.AvatarConfigs
            .FirstOrDefaultAsync(a => a.UserId == userId);

        if (config == null)
        {
            config = new AvatarConfig { UserId = userId };
            _db.AvatarConfigs.Add(config);
        }

        config.SkinColor = dto.SkinColor;
        config.ClothesColor = dto.ClothesColor;
        config.OutfitStyle = dto.OutfitStyle;
        config.Accessory = dto.Accessory;

        await _db.SaveChangesAsync();

        return await GetAvatar();
    }

    // ==================================================
    // POST /api/avatar/travel
    // Voyager vers un pays débloqué
    // ==================================================
    [HttpPost("travel")]
    public async Task<ActionResult<AvatarDto>> Travel([FromBody] TravelDto dto)
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return Unauthorized();

        // Le pays doit être débloqué (ou être l'origine)
        var isOrigin = user.OriginCountryId == dto.DestinationCountryId;
        var isUnlocked = await _db.UserCountryProgress
            .AnyAsync(p => p.UserId == userId && p.CountryId == dto.DestinationCountryId && p.IsUnlocked);

        if (!isOrigin && !isUnlocked)
            return BadRequest(new { message = "Ce pays n'est pas encore débloqué." });

        var country = await _db.Countries.FindAsync(dto.DestinationCountryId);
        if (country == null) return NotFound();

        user.CurrentCountryId = dto.DestinationCountryId;
        await _userManager.UpdateAsync(user);

        return await GetAvatar();
    }
}