using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs;

namespace WorldExplorer.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class BadgesController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public BadgesController(ApplicationDbContext db) => _db = db;

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)
                  ?? User.FindFirstValue("sub")!);

    // GET /api/badges
    [HttpGet]
    public async Task<ActionResult<BadgesDto>> GetBadges()
    {
        var userId = GetUserId();
        var user = await _db.Users.FindAsync(userId);
        if (user == null) return Unauthorized();

        // Stats actuelles
        var countriesCount = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.IsUnlocked);

        var perfectQuizCount = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.BestQuizScore == 5);

        var itemsCount = await _db.UserCollections
            .CountAsync(c => c.UserId == userId);

        var starsCount = user.Stars;

        // Badges possédés
        var ownedBadges = await _db.UserBadges
            .Where(ub => ub.UserId == userId)
            .ToDictionaryAsync(ub => ub.BadgeId, ub => ub.EarnedAt);

        // Tous les badges
        var allBadges = await _db.Badges.OrderBy(b => b.ConditionValue).ToListAsync();

        var items = allBadges.Select(b =>
        {
            bool isEarned = ownedBadges.ContainsKey(b.Id);

            int currentProgress = b.ConditionType switch
            {
                "CountriesCount" => countriesCount,
                "QuizCount" => countriesCount,   // même logique
                "PerfectQuiz" => perfectQuizCount,
                "ItemsCount" => itemsCount,
                "StarsCount" => starsCount,
                _ => 0,
            };

            return new BadgeItemDto
            {
                Id = b.Id,
                Code = b.Code,
                Name = b.Name,
                Description = b.Description,
                IconUrl = b.IconUrl,
                Rarity = b.Rarity,
                ConditionType = b.ConditionType,
                ConditionValue = b.ConditionValue,
                IsEarned = isEarned,
                EarnedAt = isEarned ? ownedBadges[b.Id] : null,
                CurrentProgress = Math.Min(currentProgress, b.ConditionValue),
            };
        }).ToList();

        return Ok(new BadgesDto
        {
            Total = items.Count,
            Earned = items.Count(i => i.IsEarned),
            Badges = items,
        });
    }
}