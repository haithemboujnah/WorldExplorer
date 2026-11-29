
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

        var unlockedIds = progressList
            .Where(p => p.IsUnlocked)
            .Select(p => p.CountryId)
            .ToList();

        if (originCountryId.HasValue) unlockedIds.Add(originCountryId.Value);
        unlockedIds = unlockedIds.Distinct().ToList();

        // Tous les voisins directs des pays débloqués
        var accessibleNeighborIds = await _db.CountryNeighbors
            .Where(cn => unlockedIds.Contains(cn.CountryId))
            .Select(cn => cn.NeighborId)
            .Distinct()
            .ToListAsync();

        // 3. Construire la liste complète des pays
        var allCountriesDto = allCountries.Select(c =>
        {
            bool isOrigin = c.Id == originCountryId;
            bool unlockedByProgress = progressByCountry.TryGetValue(c.Id, out var p) && p.IsUnlocked;
            bool isUnlocked = isOrigin || unlockedByProgress;

            // Accessible = débloqué OU voisin d'un pays débloqué
            bool isAccessible = isUnlocked || accessibleNeighborIds.Contains(c.Id);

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
                IsAccessible = isAccessible,
                Latitude = c.Latitude,
                Longitude = c.Longitude
            };
        }).ToList();

        var unlockedCount = allCountriesDto.Count(c => c.IsUnlocked);

        var currentCountryId = user.CurrentCountryId ?? user.OriginCountryId;
        var currentCountry = currentCountryId.HasValue
            ? allCountries.FirstOrDefault(c => c.Id == currentCountryId.Value)
            : null;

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

        var avatarConfig = await _db.AvatarConfigs
            .FirstOrDefaultAsync(a => a.UserId == userId);

        if (originCountryId.HasValue &&
            unlockedDtoByCountryId.TryGetValue(originCountryId.Value, out var originDto))
        {
            // 6a. Origine → tous les pays débloqués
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

            // 6b. Voisins réels entre pays débloqués
            var unlockedDtoIds = unlockedDtoByCountryId.Keys.ToList();

            var realNeighbors = await _db.CountryNeighbors
                .Where(cn =>
                    unlockedDtoIds.Contains(cn.CountryId) &&
                    unlockedDtoIds.Contains(cn.NeighborId))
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
            ExplorationEdges = edges,

            AvatarPosition = currentCountry != null ? new AvatarPositionDto
            {
                CountryId = currentCountry.Id,
                CountryName = currentCountry.Name,
                CountryFlag = currentCountry.FlagUrl,
                Latitude = currentCountry.Latitude,
                Longitude = currentCountry.Longitude,

                SkinColor = avatarConfig?.SkinColor ?? "🟡",
                ClothesColor = avatarConfig?.ClothesColor ?? "#4F46E5",
                OutfitStyle = avatarConfig?.OutfitStyle ?? "explorer",
                Accessory = avatarConfig?.Accessory ?? "none",
            } : null,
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

    // ==================================================
    // GET /api/me/progress-page
    // Données complètes pour la page /progress
    // ==================================================
    [HttpGet("progress-page")]
    public async Task<ActionResult<ProgressPageDto>> GetProgressPage()
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return NotFound();

        // ---- Stats globales ----
        var allCountries = await _db.Countries
            .Include(c => c.Continent)
            .Where(c => c.IsActive)
            .ToListAsync();

        var progresses = await _db.UserCountryProgress
            .Where(p => p.UserId == userId)
            .ToListAsync();

        var unlockedIds = progresses.Where(p => p.IsUnlocked).Select(p => p.CountryId).ToList();
        if (user.OriginCountryId.HasValue) unlockedIds.Add(user.OriginCountryId.Value);
        unlockedIds = unlockedIds.Distinct().ToList();

        // ---- Continents ----
        var allContinents = await _db.Continents.ToListAsync();
        var continentsDto = allContinents.Select(cont =>
        {
            var countriesInContinent = allCountries.Where(c => c.ContinentId == cont.Id).ToList();
            var unlockedInContinent = countriesInContinent.Count(c => unlockedIds.Contains(c.Id));
            return new ContinentProgressDto
            {
                Id = cont.Id,
                Name = cont.Name,
                Code = cont.Code,
                Unlocked = unlockedInContinent,
                Total = countriesInContinent.Count,
                ColorHex = cont.ColorHex,
            };
        }).ToList();

        // ---- Stats quiz ----
        var quizAttempts = progresses.Sum(p => p.AttemptsCount);
        var quizPassed = progresses.Count(p => p.IsUnlocked);
        var quizPerfect = progresses.Count(p => p.BestQuizScore == 5);

        // ---- Historique quiz (simulé à partir des progressions) ----
        // On n'a pas de table QuizAttempt, donc on reconstruit grossièrement
        var recentQuizzes = progresses
            .Where(p => p.AttemptsCount > 0)   // inclure aussi les quiz échoués
            .OrderByDescending(p => p.UnlockedAt ?? DateTime.MinValue)
            .Take(10)
            .Select(p =>
            {
                var country = allCountries.FirstOrDefault(c => c.Id == p.CountryId);
                return new QuizHistoryDto
                {
                    CountryId = p.CountryId,
                    CountryName = country?.Name ?? "?",
                    CountryFlag = country?.FlagUrl ?? "🌍",
                    Score = p.BestQuizScore,
                    Total = p.LastQuizTotal > 0 ? p.LastQuizTotal : 5,   // ✅ fallback
                    Passed = p.IsUnlocked,
                    Date = p.UnlockedAt ?? DateTime.UtcNow,
                    StarsEarned = p.LastStarsEarned,                     // ✅
                    TimeSpentSeconds = p.LastTimeSpentSeconds,           // ✅
                };
            })
            .ToList();

        // ---- Derniers pays débloqués ----
        var recentCountries = progresses
            .Where(p => p.IsUnlocked && p.UnlockedAt != null)
            .OrderByDescending(p => p.UnlockedAt)
            .Take(6)
            .Select(p =>
            {
                var country = allCountries.FirstOrDefault(c => c.Id == p.CountryId);
                return new RecentCountryDto
                {
                    Id = p.CountryId,
                    Name = country?.Name ?? "?",
                    FlagUrl = country?.FlagUrl ?? "🌍",
                    ContinentName = country?.Continent?.Name ?? "",
                    UnlockedAt = p.UnlockedAt ?? DateTime.UtcNow,
                };
            })
            .ToList();

        // ---- Progression points sur 7 jours (simulée) ----
        // ⚠️ On n'a pas de table transaction, donc on simule avec les dates de déblocage
        var pointsHistory = new List<PointsDayDto>();
        var today = DateTime.UtcNow.Date;
        var dayLabels = new[] { "Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam" };

        for (int i = 6; i >= 0; i--)
        {
            var day = today.AddDays(-i);
            // Points gagnés ce jour-là (déblocages ce jour)
            var countriesThisDay = progresses
                .Count(p => p.IsUnlocked && p.UnlockedAt.HasValue && p.UnlockedAt.Value.Date == day);
            var points = countriesThisDay * 80;  // approximation

            pointsHistory.Add(new PointsDayDto
            {
                Date = day.ToString("yyyy-MM-dd"),
                DayLabel = dayLabels[(int)day.DayOfWeek],
                Points = points,
            });
        }

        return Ok(new ProgressPageDto
        {
            CountriesUnlocked = unlockedIds.Count,
            TotalCountries = allCountries.Count,
            ContinentsStarted = continentsDto.Count(c => c.Unlocked > 0),
            TotalContinents = allContinents.Count,
            Level = user.Level,
            Points = user.Points,
            Stars = user.Stars,
            QuizAttempts = quizAttempts,
            QuizPassed = quizPassed,
            QuizPerfect = quizPerfect,
            Continents = continentsDto,
            RecentQuizzes = recentQuizzes,
            RecentCountries = recentCountries,
            PointsHistory = pointsHistory,
        });
    }

    // ==================================================
    // GET /api/me/quests
    // ==================================================
    [HttpGet("quests")]
    public async Task<ActionResult<QuestsResponseDto>> GetQuests()
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return NotFound();

        // ---- Stats réelles ----
        var countriesUnlocked = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.IsUnlocked);

        // Ajouter le pays natal s'il n'est pas dans UserCountryProgress
        if (user.OriginCountryId.HasValue)
        {
            bool originInProgress = await _db.UserCountryProgress
                .AnyAsync(p => p.UserId == userId && p.CountryId == user.OriginCountryId.Value);
            if (!originInProgress) countriesUnlocked++;
        }

        // Pays débloqués hors origine (via quiz)
        var countriesExplored = countriesUnlocked > 0 ? countriesUnlocked - 1 : 0;

        var perfectQuizzes = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.BestQuizScore == 5);

        var itemsCollected = await _db.UserCollections
            .CountAsync(c => c.UserId == userId);

        var stars = user.Stars;

        // ---- Construire les quêtes ----
        var quests = new List<QuestDto>
        {
            new()
            {
                Id = "unlock_2",
                Icon = "globe",
                Title = "Débloque 2 pays",
                Description = "Réussis 2 quiz pour avancer",
                Current = Math.Min(countriesExplored, 2),
                Target = 2,
                Reward = "+50 pts",
                IsCompleted = countriesExplored >= 2,
            },
            new()
            {
                Id = "perfect_1",
                Icon = "target",
                Title = "Quiz parfait",
                Description = "Obtiens 5/5 à un quiz",
                Current = Math.Min(perfectQuizzes, 1),
                Target = 1,
                Reward = "+1 étoile",
                IsCompleted = perfectQuizzes >= 1,
            },
            new()
            {
                Id = "collect_3",
                Icon = "backpack",
                Title = "Collectionneur",
                Description = "Collecte 3 objets",
                Current = Math.Min(itemsCollected, 3),
                Target = 3,
                Reward = "Badge",
                IsCompleted = itemsCollected >= 3,
            },
            new()
            {
                Id = "unlock_5",
                Icon = "plane",
                Title = "Explorateur",
                Description = "Débloque 5 pays au total",
                Current = Math.Min(countriesExplored, 5),
                Target = 5,
                Reward = "+100 pts",
                IsCompleted = countriesExplored >= 5,
            },
            new()
            {
                Id = "stars_5",
                Icon = "star",
                Title = "Brille de mille feux",
                Description = "Gagne 5 étoiles",
                Current = Math.Min(stars, 5),
                Target = 5,
                Reward = "Badge",
                IsCompleted = stars >= 5,
            },
        };

        return Ok(new QuestsResponseDto
        {
            Quests = quests,
            CompletedCount = quests.Count(q => q.IsCompleted),
            TotalCount = quests.Count,
        });
    }
}
