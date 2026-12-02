using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>A11 — Suivi de la progression des enfants et de leurs résultats aux quiz.</summary>
[Route("api/admin/progress")]
public class AdminProgressController : AdminControllerBase
{
	public AdminProgressController(ApplicationDbContext db) : base(db) { }

	// GET /api/admin/progress?search=&sortBy=points|countries|level|lastLogin
	[HttpGet]
	public async Task<ActionResult<List<AdminProgressRowDto>>> GetAll(
		[FromQuery] string? search,
		[FromQuery] string? sortBy)
	{
		var query = ChildrenQuery();

		if (!string.IsNullOrWhiteSpace(search))
			query = query.Where(u => u.Name.Contains(search.Trim()));

		// 1. Infos de base des enfants
		var users = await query
			.Select(u => new { u.Id, u.Name, u.AvatarUrl, u.Level, u.Points, u.Stars, u.LastLoginAt })
			.ToListAsync();
		var userIds = users.Select(u => u.Id).ToList();

		// 2. Données de progression chargées en une fois, puis agrégées en mémoire
		//    (MySQL ne supporte pas les sous-requêtes corrélées avec DISTINCT)
		var progress = await Db.UserCountryProgress
			.Where(p => userIds.Contains(p.UserId))
			.Select(p => new
			{
				p.UserId,
				p.IsUnlocked,
				p.AttemptsCount,
				p.BestQuizScore,
				p.LastQuizTotal,
				p.Country.ContinentId,
			})
			.ToListAsync();

		var itemsByUser = await Db.UserCollections
			.Where(c => userIds.Contains(c.UserId))
			.GroupBy(c => c.UserId)
			.Select(g => new { UserId = g.Key, Count = g.Count() })
			.ToDictionaryAsync(x => x.UserId, x => x.Count);

		var badgesByUser = await Db.UserBadges
			.Where(b => userIds.Contains(b.UserId))
			.GroupBy(b => b.UserId)
			.Select(g => new { UserId = g.Key, Count = g.Count() })
			.ToDictionaryAsync(x => x.UserId, x => x.Count);

		var rows = users.Select(u =>
		{
			var p = progress.Where(x => x.UserId == u.Id).ToList();
			return new AdminProgressRowDto
			{
				UserId = u.Id,
				Name = u.Name,
				AvatarUrl = u.AvatarUrl,
				Level = u.Level,
				Points = u.Points,
				Stars = u.Stars,
				LastLoginAt = u.LastLoginAt,
				CountriesUnlocked = p.Count(x => x.IsUnlocked),
				ContinentsExplored = p.Where(x => x.IsUnlocked).Select(x => x.ContinentId).Distinct().Count(),
				QuizAttempts = p.Sum(x => x.AttemptsCount),
				PerfectQuizzes = p.Count(x => x.BestQuizScore > 0 && x.BestQuizScore >= x.LastQuizTotal),
				ItemsCollected = itemsByUser.GetValueOrDefault(u.Id),
				BadgesEarned = badgesByUser.GetValueOrDefault(u.Id),
			};
		}).ToList();

		rows = sortBy switch
		{
			"countries" => rows.OrderByDescending(r => r.CountriesUnlocked).ToList(),
			"level" => rows.OrderByDescending(r => r.Level).ThenByDescending(r => r.Points).ToList(),
			"lastLogin" => rows.OrderByDescending(r => r.LastLoginAt).ToList(),
			_ => rows.OrderByDescending(r => r.Points).ToList(),
		};

		return Ok(rows);
	}

	// GET /api/admin/progress/5  → détail complet d'un enfant
	[HttpGet("{userId:int}")]
	public async Task<ActionResult<AdminUserProgressDto>> GetForUser(int userId)
	{
		var user = await ChildrenQuery().FirstOrDefaultAsync(u => u.Id == userId);
		if (user == null) return NotFound(new { message = "Enfant introuvable." });

		var countries = await Db.UserCountryProgress
			.Where(p => p.UserId == userId)
			.OrderByDescending(p => p.UnlockedAt)
			.Select(p => new AdminCountryProgressDto
			{
				CountryId = p.CountryId,
				CountryName = p.Country.Name,
				FlagUrl = p.Country.FlagUrl,
				ContinentName = p.Country.Continent.Name,
				IsUnlocked = p.IsUnlocked,
				BestQuizScore = p.BestQuizScore,
				LastQuizTotal = p.LastQuizTotal,
				AttemptsCount = p.AttemptsCount,
				BestStarsEarned = p.BestStarsEarned,
				LastStarsEarned = p.LastStarsEarned,
				LastTimeSpentSeconds = p.LastTimeSpentSeconds,
				UnlockedAt = p.UnlockedAt,
			})
			.ToListAsync();

		var badges = await Db.UserBadges
			.Where(b => b.UserId == userId)
			.OrderByDescending(b => b.EarnedAt)
			.Select(b => new AdminEarnedBadgeDto
			{
				BadgeId = b.BadgeId,
				Name = b.Badge.Name,
				IconUrl = b.Badge.IconUrl,
				Rarity = b.Badge.Rarity,
				EarnedAt = b.EarnedAt,
			})
			.ToListAsync();

		var items = await Db.UserCollections
			.Where(c => c.UserId == userId)
			.OrderByDescending(c => c.CollectedAt)
			.Select(c => new AdminCollectedItemDto
			{
				ItemId = c.ItemId,
				Name = c.Item.Name,
				Emoji = c.Item.Emoji,
				CountryName = c.Item.Country.Name,
				CollectedAt = c.CollectedAt,
			})
			.ToListAsync();

		var unlocked = countries.Where(c => c.IsUnlocked).ToList();

		return Ok(new AdminUserProgressDto
		{
			Summary = new AdminProgressRowDto
			{
				UserId = user.Id,
				Name = user.Name,
				AvatarUrl = user.AvatarUrl,
				Level = user.Level,
				Points = user.Points,
				Stars = user.Stars,
				LastLoginAt = user.LastLoginAt,
				CountriesUnlocked = unlocked.Count,
				ContinentsExplored = unlocked.Select(c => c.ContinentName).Distinct().Count(),
				QuizAttempts = countries.Sum(c => c.AttemptsCount),
				PerfectQuizzes = countries.Count(c => c.BestQuizScore > 0 && c.BestQuizScore >= c.LastQuizTotal),
				ItemsCollected = items.Count,
				BadgesEarned = badges.Count,
			},
			Countries = countries,
			Badges = badges,
			Items = items,
		});
	}
}