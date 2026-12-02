using System.Linq;
using System.Threading.Tasks;
using System;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>A02 — Statistiques générales du jeu.</summary>
[Route("api/admin/dashboard")]
public class AdminDashboardController : AdminControllerBase
{
    public AdminDashboardController(ApplicationDbContext db) : base(db) { }

    // GET /api/admin/dashboard
    [HttpGet]
    public async Task<ActionResult<AdminDashboardDto>> Get()
    {
        var children = ChildrenQuery();
        var childIds = children.Select(u => u.Id);
        var since7 = DateTime.UtcNow.AddDays(-7);
        var since14 = DateTime.UtcNow.Date.AddDays(-13);

        var dto = new AdminDashboardDto
        {
            TotalChildren = await children.CountAsync(),
            ActiveChildren = await children.CountAsync(u => u.IsActive),
            NewChildrenLast7Days = await children.CountAsync(u => u.CreatedAt >= since7),
            TotalCountries = await Db.Countries.CountAsync(),
            ActiveCountries = await Db.Countries.CountAsync(c => c.IsActive),
            TotalContinents = await Db.Continents.CountAsync(),
            TotalQuestions = await Db.Questions.CountAsync(),
            TotalCollectibles = await Db.CollectibleItems.CountAsync(),
            TotalBadges = await Db.Badges.CountAsync(),
            TotalQuizAttempts = await Db.UserCountryProgress
                .Where(p => childIds.Contains(p.UserId))
                .SumAsync(p => (int?)p.AttemptsCount) ?? 0,
            TotalUnlocks = await Db.UserCountryProgress
                .CountAsync(p => p.IsUnlocked && childIds.Contains(p.UserId)),
            TotalBadgesEarned = await Db.UserBadges
                .CountAsync(ub => childIds.Contains(ub.UserId)),
            AverageLevel = Math.Round(await children.AverageAsync(u => (double?)u.Level) ?? 0, 1),
        };

        // ---- Inscriptions des 14 derniers jours (groupement en mémoire, compatible MySQL)
        var signupDates = await children
            .Where(u => u.CreatedAt >= since14)
            .Select(u => u.CreatedAt)
            .ToListAsync();

        dto.SignupsLast14Days = Enumerable.Range(0, 14)
            .Select(i => since14.AddDays(i))
            .Select(day => new DailyCountDto
            {
                Date = day.ToString("yyyy-MM-dd"),
                Count = signupDates.Count(d => d.Date == day),
            })
            .ToList();

        // ---- Pays débloqués par continent
        var unlocksByContinent = await Db.UserCountryProgress
            .Where(p => p.IsUnlocked && childIds.Contains(p.UserId))
            .GroupBy(p => p.Country.ContinentId)
            .Select(g => new { ContinentId = g.Key, Count = g.Count() })
            .ToListAsync();

        var continents = await Db.Continents.AsNoTracking().ToListAsync();
        dto.UnlocksByContinent = continents
            .Select(c => new ContinentStatDto
            {
                Name = c.Name,
                ColorHex = c.ColorHex,
                Count = unlocksByContinent.FirstOrDefault(x => x.ContinentId == c.Id)?.Count ?? 0,
            })
            .OrderByDescending(x => x.Count)
            .ToList();

        // ---- Top 5 enfants
        dto.TopChildren = await children
            .OrderByDescending(u => u.Points)
            .Take(5)
            .Select(u => new TopChildDto
            {
                Id = u.Id,
                Name = u.Name,
                AvatarUrl = u.AvatarUrl,
                Points = u.Points,
                Level = u.Level,
                Stars = u.Stars,
            })
            .ToListAsync();

        // ---- Pays les plus débloqués
        var topCountries = await Db.UserCountryProgress
            .Where(p => p.IsUnlocked && childIds.Contains(p.UserId))
            .GroupBy(p => p.CountryId)
            .Select(g => new { CountryId = g.Key, Count = g.Count() })
            .OrderByDescending(x => x.Count)
            .Take(5)
            .ToListAsync();

        var topIds = topCountries.Select(x => x.CountryId).ToList();
        var topCountryInfo = await Db.Countries
            .Where(c => topIds.Contains(c.Id))
            .Select(c => new { c.Id, c.Name, c.FlagUrl })
            .ToListAsync();

        dto.MostUnlockedCountries = topCountries
            .Select(x =>
            {
                var c = topCountryInfo.First(ci => ci.Id == x.CountryId);
                return new CountryStatDto { Id = c.Id, Name = c.Name, FlagUrl = c.FlagUrl, Count = x.Count };
            })
            .ToList();

        // ---- Pays actifs avec moins de 5 questions (alerte contenu)
        dto.CountriesWithFewQuestions = await Db.Countries
            .Where(c => c.IsActive)
            .Select(c => new CountryStatDto
            {
                Id = c.Id,
                Name = c.Name,
                FlagUrl = c.FlagUrl,
                Count = Db.Questions.Count(q => q.CountryId == c.Id),
            })
            .Where(x => x.Count < 5)
            .OrderBy(x => x.Count)
            .Take(10)
            .ToListAsync();

        return Ok(dto);
    }
}