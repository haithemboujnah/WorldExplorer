using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Services;

public class BadgeService : IBadgeService
{
    private readonly ApplicationDbContext _db;

    public BadgeService(ApplicationDbContext db) => _db = db;

    public async Task<List<Badge>> CheckAndAwardBadgesAsync(int userId)
    {
        // Stats actuelles de l'utilisateur
        var user = await _db.Users.FindAsync(userId);
        if (user == null) return new List<Badge>();

        var countriesCount = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.IsUnlocked);

        var quizCount = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.IsUnlocked);

        var perfectQuizCount = await _db.UserCountryProgress
            .CountAsync(p => p.UserId == userId && p.BestQuizScore == 5);

        var itemsCount = await _db.UserCollections
            .CountAsync(c => c.UserId == userId);

        var starsCount = user.Stars;

        // Badges déjà possédés
        var ownedIds = await _db.UserBadges
            .Where(ub => ub.UserId == userId)
            .Select(ub => ub.BadgeId)
            .ToListAsync();

        // Tous les badges non possédés
        var allBadges = await _db.Badges.ToListAsync();
        var newBadges = new List<Badge>();

        foreach (var badge in allBadges.Where(b => !ownedIds.Contains(b.Id)))
        {
            bool earned = badge.ConditionType switch
            {
                "CountriesCount" => countriesCount >= badge.ConditionValue,
                "QuizCount" => quizCount >= badge.ConditionValue,
                "PerfectQuiz" => perfectQuizCount >= badge.ConditionValue,
                "ItemsCount" => itemsCount >= badge.ConditionValue,
                "StarsCount" => starsCount >= badge.ConditionValue,
                _ => false,
            };

            if (earned)
            {
                _db.UserBadges.Add(new UserBadge
                {
                    UserId = userId,
                    BadgeId = badge.Id,
                    EarnedAt = DateTime.UtcNow,
                });
                newBadges.Add(badge);
            }
        }

        if (newBadges.Any())
            await _db.SaveChangesAsync();

        return newBadges;
    }
}