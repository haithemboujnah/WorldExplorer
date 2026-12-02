using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>A08 — Gestion des monuments, objets culturels et merveilles naturelles.</summary>
[Route("api/admin/collectibles")]
public class AdminCollectiblesController : AdminControllerBase
{
    public AdminCollectiblesController(ApplicationDbContext db) : base(db) { }

    // GET /api/admin/collectibles?countryId=&category=&rarity=&search=
    [HttpGet]
    public async Task<ActionResult<List<AdminCollectibleDto>>> GetAll(
        [FromQuery] int? countryId,
        [FromQuery] string? category,
        [FromQuery] string? rarity,
        [FromQuery] string? search)
    {
        var query = Db.CollectibleItems.AsQueryable();
        if (countryId.HasValue) query = query.Where(c => c.CountryId == countryId);
        if (!string.IsNullOrWhiteSpace(category)) query = query.Where(c => c.Category == category);
        if (!string.IsNullOrWhiteSpace(rarity)) query = query.Where(c => c.Rarity == rarity);
        if (!string.IsNullOrWhiteSpace(search)) query = query.Where(c => c.Name.Contains(search.Trim()));

        return Ok(await query
            .OrderBy(c => c.Country.Name).ThenBy(c => c.Name)
            .Select(c => new AdminCollectibleDto
            {
                Id = c.Id,
                CountryId = c.CountryId,
                CountryName = c.Country.Name,
                CountryFlag = c.Country.FlagUrl,
                Name = c.Name,
                Category = c.Category,
                ImageUrl = c.ImageUrl,
                Emoji = c.Emoji,
                Description = c.Description,
                Rarity = c.Rarity,
                CollectedCount = Db.UserCollections.Count(uc => uc.ItemId == c.Id),
            })
            .ToListAsync());
    }

    // GET /api/admin/collectibles/meta  → catégories + raretés pour les <select>
    [HttpGet("meta")]
    public IActionResult GetMeta() => Ok(new
    {
        categories = AdminConstants.CollectibleCategories,
        rarities = AdminConstants.Rarities,
    });

    // POST /api/admin/collectibles
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AdminCollectibleSaveDto dto)
    {
        var error = await ValidateAsync(dto);
        if (error != null) return BadRequest(new { message = error });

        var item = new CollectibleItem();
        Apply(item, dto);
        Db.CollectibleItems.Add(item);
        await Db.SaveChangesAsync();
        return Ok(new { id = item.Id });
    }

    // PUT /api/admin/collectibles/7
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] AdminCollectibleSaveDto dto)
    {
        var item = await Db.CollectibleItems.FindAsync(id);
        if (item == null) return NotFound(new { message = "Élément introuvable." });

        var error = await ValidateAsync(dto);
        if (error != null) return BadRequest(new { message = error });

        Apply(item, dto);
        await Db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/admin/collectibles/7
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await Db.CollectibleItems.FindAsync(id);
        if (item == null) return NotFound(new { message = "Élément introuvable." });

        // Les UserCollections liées sont supprimées en cascade
        Db.CollectibleItems.Remove(item);
        await Db.SaveChangesAsync();
        return NoContent();
    }

    private async Task<string?> ValidateAsync(AdminCollectibleSaveDto dto)
    {
        if (!await Db.Countries.AnyAsync(c => c.Id == dto.CountryId)) return "Pays invalide.";
        if (!AdminConstants.CollectibleCategories.Contains(dto.Category)) return "Catégorie invalide.";
        if (!AdminConstants.Rarities.Contains(dto.Rarity)) return "Rareté invalide.";
        return null;
    }

    private static void Apply(CollectibleItem item, AdminCollectibleSaveDto dto)
    {
        item.CountryId = dto.CountryId;
        item.Name = dto.Name.Trim();
        item.Category = dto.Category;
        item.ImageUrl = string.IsNullOrWhiteSpace(dto.ImageUrl) ? null : dto.ImageUrl.Trim();
        item.Emoji = string.IsNullOrWhiteSpace(dto.Emoji) ? "🏛️" : dto.Emoji.Trim();
        item.Description = dto.Description;
        item.Rarity = dto.Rarity;
    }
}