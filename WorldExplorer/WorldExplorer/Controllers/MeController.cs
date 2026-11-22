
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
public class MeController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly UserManager<User> _userManager;

    public MeController(
        ApplicationDbContext db,
        UserManager<User> userManager)
    {
        _db = db;
        _userManager = userManager;
    }

    private int GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)
                     ?? User.FindFirstValue("sub");

        if (!int.TryParse(userId, out var id))
            throw new UnauthorizedAccessException("Identifiant utilisateur invalide.");

        return id;
    }

    // ==================================================
    // GET /api/me/progress
    // Données du dashboard
    // ==================================================
    [HttpGet("progress")]
    public async Task<ActionResult<UserProgressDto>> GetProgress()
    {
        var userId = GetUserId();

        var user = await _userManager.FindByIdAsync(userId.ToString());

        if (user == null)
            return NotFound(new { message = "Utilisateur introuvable." });

        var originCountryId = user.OriginCountryId;

        // 1. Charger tous les pays actifs
        var allCountries = await _db.Countries
            .Include(c => c.Continent)
            .Where(c => c.IsActive)
            .ToListAsync();

        // 2. Charger les progressions utilisateur
        var progressList = await _db.UserCountryProgress
            .Where(p => p.UserId == userId)
            .ToListAsync();

        var progressByCountry = progressList
            .ToDictionary(p => p.CountryId);

        // 3. Construire la liste complète des pays
        var allCountriesDto = allCountries.Select(c =>
        {
            bool isOrigin = c.Id == originCountryId;

            bool unlockedByProgress =
                progressByCountry.TryGetValue(c.Id, out var progress)
                && progress.IsUnlocked;

            bool isUnlocked = isOrigin || unlockedByProgress;

            return new UnlockedCountryDto
            {
                Id = c.Id,
                Name = c.Name,
                Code = c.Code,
                FlagUrl = c.FlagUrl ?? "",
                Capital = c.Capital,
                ContinentName = c.Continent.Name,
                IsOrigin = isOrigin,
                IsUnlocked = isUnlocked,
                Latitude = c.Latitude,
                Longitude = c.Longitude
            };
        }).ToList();

        var unlockedCount = allCountriesDto.Count(c => c.IsUnlocked);

        // 4. Objets collectionnés
        var itemsCollected = await _db.UserCollections
            .CountAsync(c => c.UserId == userId);

        var totalItems = await _db.CollectibleItems
            .CountAsync();

        // 5. Badges
        var totalBadges = await _db.Badges.CountAsync();

        var earnedBadges = await _db.UserBadges
            .CountAsync(ub => ub.UserId == userId);

        var recentBadges = await _db.UserBadges
            .Where(ub => ub.UserId == userId)
            .Include(ub => ub.Badge)
            .OrderByDescending(ub => ub.EarnedAt)
            .Take(3)
            .Select(ub => new BadgeDto
            {
                Id = ub.BadgeId,
                Name = ub.Badge.Name,
                IconUrl = ub.Badge.IconUrl
            })
            .ToListAsync();

        // 6. Construire les relations entre pays débloqués
        var edges = new List<ExplorationEdgeDto>();

        var unlockedDtoByCountryId = allCountriesDto
            .Where(c => c.IsUnlocked)
            .ToDictionary(c => c.Id);

        if (originCountryId.HasValue &&
            unlockedDtoByCountryId.TryGetValue(
                originCountryId.Value,
                out var originDto))
        {
            // Origine → tous les pays débloqués
            foreach (var unlocked in unlockedDtoByCountryId.Values)
            {
                if (unlocked.Id == originCountryId.Value)
                    continue;

                if (!unlocked.Latitude.HasValue ||
                    !unlocked.Longitude.HasValue ||
                    !originDto.Latitude.HasValue ||
                    !originDto.Longitude.HasValue)
                    continue;

                edges.Add(new ExplorationEdgeDto
                {
                    FromCountryId = originDto.Id,
                    ToCountryId = unlocked.Id,

                    FromLatitude = originDto.Latitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    FromLongitude = originDto.Longitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    ToLatitude = unlocked.Latitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    ToLongitude = unlocked.Longitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    IsOriginEdge = true
                });
            }

            // Voisins réels entre pays débloqués
            var unlockedIds = unlockedDtoByCountryId.Keys.ToList();

            var realNeighbors = await _db.CountryNeighbors
                .Where(cn =>
                    unlockedIds.Contains(cn.CountryId) &&
                    unlockedIds.Contains(cn.NeighborId))
                .ToListAsync();

            var processedPairs = new HashSet<string>();

            foreach (var neighbor in realNeighbors)
            {
                // Éviter les doublons A → B et B → A
                var pairKey = string.Compare(
                    neighbor.CountryId.ToString(),
                    neighbor.NeighborId.ToString(),
                    StringComparison.Ordinal) < 0
                    ? $"{neighbor.CountryId}-{neighbor.NeighborId}"
                    : $"{neighbor.NeighborId}-{neighbor.CountryId}";

                if (!processedPairs.Add(pairKey))
                    continue;

                var from = unlockedDtoByCountryId[neighbor.CountryId];
                var to = unlockedDtoByCountryId[neighbor.NeighborId];

                if (!from.Latitude.HasValue ||
                    !from.Longitude.HasValue ||
                    !to.Latitude.HasValue ||
                    !to.Longitude.HasValue)
                    continue;

                edges.Add(new ExplorationEdgeDto
                {
                    FromCountryId = from.Id,
                    ToCountryId = to.Id,

                    FromLatitude = from.Latitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    FromLongitude = from.Longitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    ToLatitude = to.Latitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    ToLongitude = to.Longitude.Value.ToString(
                        System.Globalization.CultureInfo.InvariantCulture),

                    IsOriginEdge = false
                });
            }
        }

        // 7. Retourner les données du dashboard
        return Ok(new UserProgressDto
        {
            UserId = user.Id,
            Name = user.Name,
            Email = user.Email,
            Age = user.Age,
            AvatarUrl = user.AvatarUrl ?? "🦁",

            Level = user.Level,
            Points = user.Points,
            Stars = user.Stars,

            CountriesUnlocked = unlockedCount,
            TotalCountries = allCountries.Count,

            ItemsCollected = itemsCollected,
            TotalItems = totalItems,

            TotalBadges = totalBadges,
            EarnedBadges = earnedBadges,

            UnlockedCountries = allCountriesDto,
            RecentBadges = recentBadges,
            ExplorationEdges = edges
        });
    }

    // ==================================================
    // PUT /api/me/profile
    // Modifier le profil utilisateur
    // ==================================================
    [HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile(
        [FromBody] UpdateProfileDto dto)
    {
        var userId = GetUserId();

        var user = await _userManager.FindByIdAsync(userId.ToString());

        if (user == null)
            return NotFound(new { message = "Utilisateur introuvable." });

        // Validation des avatars
        var allowedAvatars = new[]
        {
            "🦁", "🐯", "🦊", "🐼", "🐸",
            "🦉", "🐙", "🦄", "🐲", "🦖",
            "🐨", "🐵", "🐧", "🦋", "🐢"
        };

        if (dto.AvatarUrl == null ||
            !allowedAvatars.Contains(dto.AvatarUrl))
        {
            return BadRequest(new
            {
                message = "Avatar invalide."
            });
        }

        user.Name = dto.Name.Trim();
        user.Age = dto.Age;
        user.AvatarUrl = dto.AvatarUrl;

        var result = await _userManager.UpdateAsync(user);

        if (!result.Succeeded)
        {
            return BadRequest(new
            {
                message = string.Join(
                    " | ",
                    result.Errors.Select(e => e.Description))
            });
        }

        return Ok(new
        {
            message = "Profil mis à jour avec succès.",
            user = new
            {
                user.Id,
                user.Name,
                user.Age,
                user.AvatarUrl,
                user.Points,
                user.Level,
                user.Stars
            }
        });
    }
}
