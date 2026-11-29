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
public class CountriesController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly UserManager<User> _userManager;

    public CountriesController(ApplicationDbContext db, UserManager<User> userManager)
    {
        _db = db;
        _userManager = userManager;
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)
                  ?? User.FindFirstValue("sub")!);

    // GET /api/countries/{id}
    [HttpGet("{id:int}")]
    public async Task<ActionResult<CountryDetailDto>> GetCountry(int id)
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return Unauthorized();

        var country = await _db.Countries
            .Include(c => c.Continent)
            .Include(c => c.Collectibles)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (country == null) return NotFound();

        // ✅ Débloqué si pays natal OU débloqué via quiz
        var progress = await _db.UserCountryProgress
            .FirstOrDefaultAsync(p => p.UserId == userId && p.CountryId == id);

        var isUnlocked = country.Id == user.OriginCountryId
                      || (progress != null && progress.IsUnlocked);

        // Accessible = débloqué OU voisin d'un débloqué
        bool isAccessible = isUnlocked;
        if (!isAccessible)
        {
            var unlockedIds = await _db.UserCountryProgress
                .Where(p => p.UserId == userId && p.IsUnlocked)
                .Select(p => p.CountryId)
                .ToListAsync();
            if (user.OriginCountryId.HasValue) unlockedIds.Add(user.OriginCountryId.Value);

            isAccessible = await _db.CountryNeighbors
                .AnyAsync(cn => unlockedIds.Contains(cn.CountryId) && cn.NeighborId == id);
        }

        // ===== VOISINS (protégé par try/catch) =====
        List<NeighborDto> neighbors = new();

        try
        {
            var neighborIds = await _db.CountryNeighbors
                .Where(cn => cn.CountryId == country.Id)
                .Select(cn => cn.NeighborId)
                .ToListAsync();

            if (neighborIds.Any())
            {
                var neighborProgress = await _db.UserCountryProgress
                    .Where(p => p.UserId == userId && neighborIds.Contains(p.CountryId))
                    .ToListAsync();

                var neighborProgressDict = neighborProgress.ToDictionary(p => p.CountryId);

                neighbors = await _db.Countries
                    .Where(c => neighborIds.Contains(c.Id))
                    .Select(c => new NeighborDto
                    {
                        Id = c.Id,
                        Name = c.Name,
                        Code = c.Code,
                        FlagUrl = c.FlagUrl ?? "",
                        IsUnlocked = c.Id == user.OriginCountryId
                                  || (neighborProgressDict.ContainsKey(c.Id) && neighborProgressDict[c.Id].IsUnlocked),
                    })
                    .ToListAsync();
            }
            else
            {
                // Fallback : même continent, mais SEULS ceux débloqués (origine + quiz)
                var unlockedIds = await _db.UserCountryProgress
                    .Where(p => p.UserId == userId && p.IsUnlocked)
                    .Select(p => p.CountryId)
                    .ToListAsync();

                if (user.OriginCountryId.HasValue)
                    unlockedIds.Add(user.OriginCountryId.Value);

                neighbors = await _db.Countries
                    .Where(c => c.ContinentId == country.ContinentId && c.Id != country.Id)
                    .Take(6)
                    .Select(c => new NeighborDto
                    {
                        Id = c.Id,
                        Name = c.Name,
                        Code = c.Code,
                        FlagUrl = c.FlagUrl ?? "",
                        IsUnlocked = unlockedIds.Contains(c.Id),
                    })
                    .ToListAsync();
            }
        }
        catch (Exception ex)
        {
            // La table n'existe pas ou autre erreur → on renvoie une liste vide sans crasher
            Console.WriteLine($"⚠️ Erreur chargement voisins pour pays {id}: {ex.Message}");
            neighbors = new List<NeighborDto>();
        }

        return Ok(new CountryDetailDto
        {
            Id = country.Id,
            Name = country.Name,
            Code = country.Code,
            Code2 = country.Code2,                        // ✅
            FlagUrl = country.FlagUrl ?? "",
            FlagImageUrl = country.FlagImageUrl,          // ✅
            Capital = country.Capital,
            Language = country.Language,
            Currency = country.Currency,
            ContinentName = country.Continent.Name,
            IsOrigin = country.Id == user.OriginCountryId,
            IsUnlocked = isUnlocked,
            IsAccessible = isAccessible,
            Description = country.Description,
            Latitude = country.Latitude,
            Longitude = country.Longitude,

            // ✅ NOUVEAUX CHAMPS
            Area = country.Area,
            Population = country.Population,
            Localization = country.Localization,
            Culture = country.Culture,
            Gastronomy = country.Gastronomy,
            FaunaFlora = country.FaunaFlora,
            FunFacts = string.IsNullOrWhiteSpace(country.FunFacts)
                ? new List<string>()
                : country.FunFacts.Split("||", StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList(),
            Collectibles = country.Collectibles.Select(ci => new CollectibleDto
            {
                Id = ci.Id,
                Name = ci.Name,
                Category = ci.Category,
                ImageUrl = ci.ImageUrl,
                Emoji = ci.Emoji,
                Description = ci.Description,
                Rarity = ci.Rarity,
                IsCollected = false,
            }).ToList(),
            Neighbors = neighbors,
        });
    }
}