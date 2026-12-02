using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>A09 — Gestion des badges, trophées et récompenses.</summary>
[Route("api/admin/badges")]
public class AdminBadgesController : AdminControllerBase
{
	public AdminBadgesController(ApplicationDbContext db) : base(db) { }

	// GET /api/admin/badges
	[HttpGet]
	public async Task<ActionResult<List<AdminBadgeDto>>> GetAll()
	{
		return Ok(await Db.Badges
			.OrderBy(b => b.ConditionType).ThenBy(b => b.ConditionValue)
			.Select(b => new AdminBadgeDto
			{
				Id = b.Id,
				Code = b.Code,
				Name = b.Name,
				Description = b.Description,
				IconUrl = b.IconUrl,
				ConditionType = b.ConditionType,
				ConditionValue = b.ConditionValue,
				Rarity = b.Rarity,
				EarnedCount = Db.UserBadges.Count(ub => ub.BadgeId == b.Id),
			})
			.ToListAsync());
	}

	// GET /api/admin/badges/meta
	[HttpGet("meta")]
	public IActionResult GetMeta() => Ok(new
	{
		conditionTypes = AdminConstants.BadgeConditionTypes,
		rarities = AdminConstants.Rarities,
	});

	// POST /api/admin/badges
	[HttpPost]
	public async Task<IActionResult> Create([FromBody] AdminBadgeSaveDto dto)
	{
		var error = await ValidateAsync(dto, null);
		if (error != null) return BadRequest(new { message = error });

		var badge = new Badge();
		Apply(badge, dto);
		Db.Badges.Add(badge);
		await Db.SaveChangesAsync();
		return Ok(new { id = badge.Id });
	}

	// PUT /api/admin/badges/3
	[HttpPut("{id:int}")]
	public async Task<IActionResult> Update(int id, [FromBody] AdminBadgeSaveDto dto)
	{
		var badge = await Db.Badges.FindAsync(id);
		if (badge == null) return NotFound(new { message = "Badge introuvable." });

		var error = await ValidateAsync(dto, id);
		if (error != null) return BadRequest(new { message = error });

		Apply(badge, dto);
		await Db.SaveChangesAsync();
		return NoContent();
	}

	// DELETE /api/admin/badges/3
	[HttpDelete("{id:int}")]
	public async Task<IActionResult> Delete(int id)
	{
		var badge = await Db.Badges.FindAsync(id);
		if (badge == null) return NotFound(new { message = "Badge introuvable." });

		Db.Badges.Remove(badge); // UserBadges supprimés en cascade
		await Db.SaveChangesAsync();
		return NoContent();
	}

	private async Task<string?> ValidateAsync(AdminBadgeSaveDto dto, int? currentId)
	{
		if (!AdminConstants.BadgeConditionTypes.Contains(dto.ConditionType))
			return $"Condition invalide. Valeurs possibles : {string.Join(", ", AdminConstants.BadgeConditionTypes)}.";
		if (!AdminConstants.Rarities.Contains(dto.Rarity))
			return "Rareté invalide.";
		if (await Db.Badges.AnyAsync(b => b.Code == dto.Code && b.Id != currentId))
			return $"Le code « {dto.Code} » existe déjà.";
		return null;
	}

	private static void Apply(Badge b, AdminBadgeSaveDto dto)
	{
		b.Code = dto.Code.Trim();
		b.Name = dto.Name.Trim();
		b.Description = dto.Description?.Trim() ?? "";
		b.IconUrl = string.IsNullOrWhiteSpace(dto.IconUrl) ? "🏅" : dto.IconUrl.Trim();
		b.ConditionType = dto.ConditionType;
		b.ConditionValue = dto.ConditionValue;
		b.Rarity = dto.Rarity;
	}
}