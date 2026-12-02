using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>
/// A04 — Gestion des pays (drapeau, capitale, langue…)
/// A05 — Gestion des pays voisins
/// A10 — Contenu éducatif (description, culture, gastronomie, faune/flore, anecdotes)
/// </summary>
[Route("api/admin/countries")]
public class AdminCountriesController : AdminControllerBase
{
    public AdminCountriesController(ApplicationDbContext db) : base(db) { }

    // GET /api/admin/countries?search=&continentId=&status=active|inactive
    [HttpGet]
    public async Task<ActionResult<List<AdminCountryListItemDto>>> GetAll(
        [FromQuery] string? search,
        [FromQuery] int? continentId,
        [FromQuery] string? status)
    {
        var query = Db.Countries.AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim();
            query = query.Where(c => c.Name.Contains(s) || c.Code.Contains(s) || (c.Capital != null && c.Capital.Contains(s)));
        }
        if (continentId.HasValue) query = query.Where(c => c.ContinentId == continentId);
        if (status == "active") query = query.Where(c => c.IsActive);
        if (status == "inactive") query = query.Where(c => !c.IsActive);

        return Ok(await query
            .OrderBy(c => c.Name)
            .Select(c => new AdminCountryListItemDto
            {
                Id = c.Id,
                Name = c.Name,
                Code = c.Code,
                Code2 = c.Code2,
                Capital = c.Capital,
                FlagUrl = c.FlagUrl,
                FlagImageUrl = c.FlagImageUrl,
                Language = c.Language,
                ContinentId = c.ContinentId,
                ContinentName = c.Continent.Name,
                IsActive = c.IsActive,
                QuestionsCount = Db.Questions.Count(q => q.CountryId == c.Id),
                CollectiblesCount = c.Collectibles.Count,
                NeighborsCount = Db.CountryNeighbors.Count(n => n.CountryId == c.Id),
            })
            .ToListAsync());
    }

    // GET /api/admin/countries/options  → liste légère pour les <select>
    [HttpGet("options")]
    public async Task<ActionResult<List<AdminNeighborDto>>> GetOptions()
    {
        return Ok(await Db.Countries
            .OrderBy(c => c.Name)
            .Select(c => new AdminNeighborDto { Id = c.Id, Name = c.Name, Code = c.Code, FlagUrl = c.FlagUrl })
            .ToListAsync());
    }

    // GET /api/admin/countries/12
    [HttpGet("{id:int}")]
    public async Task<ActionResult<AdminCountryDto>> GetOne(int id)
    {
        var c = await Db.Countries.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
        if (c == null) return NotFound(new { message = "Pays introuvable." });
        return Ok(ToDto(c));
    }

    // POST /api/admin/countries
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AdminCountrySaveDto dto)
    {
        var error = await ValidateAsync(dto, null);
        if (error != null) return BadRequest(new { message = error });

        var country = new Country();
        Apply(country, dto);
        Db.Countries.Add(country);
        await Db.SaveChangesAsync();

        return Ok(new { id = country.Id });
    }

    // PUT /api/admin/countries/12
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] AdminCountrySaveDto dto)
    {
        var country = await Db.Countries.FindAsync(id);
        if (country == null) return NotFound(new { message = "Pays introuvable." });

        var error = await ValidateAsync(dto, id);
        if (error != null) return BadRequest(new { message = error });

        Apply(country, dto);
        await Db.SaveChangesAsync();
        return NoContent();
    }

    // PATCH /api/admin/countries/12/toggle-active
    [HttpPatch("{id:int}/toggle-active")]
    public async Task<IActionResult> ToggleActive(int id)
    {
        var country = await Db.Countries.FindAsync(id);
        if (country == null) return NotFound(new { message = "Pays introuvable." });

        country.IsActive = !country.IsActive;
        await Db.SaveChangesAsync();
        return Ok(new { id = country.Id, isActive = country.IsActive });
    }

    // DELETE /api/admin/countries/12
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var country = await Db.Countries.FindAsync(id);
        if (country == null) return NotFound(new { message = "Pays introuvable." });

        // CountryNeighbors est en Restrict → on supprime d'abord les liens dans les deux sens
        Db.CountryNeighbors.RemoveRange(
            Db.CountryNeighbors.Where(n => n.CountryId == id || n.NeighborId == id));

        // Questions, collectibles, progression → Cascade ; pays d'origine/actuel des users → SetNull
        Db.Countries.Remove(country);
        await Db.SaveChangesAsync();
        return NoContent();
    }

    // ==================================================
    // A05 — Voisins
    // ==================================================

    // GET /api/admin/countries/12/neighbors
    [HttpGet("{id:int}/neighbors")]
    public async Task<ActionResult<List<AdminNeighborDto>>> GetNeighbors(int id)
    {
        if (!await Db.Countries.AnyAsync(c => c.Id == id))
            return NotFound(new { message = "Pays introuvable." });

        return Ok(await Db.CountryNeighbors
            .Where(n => n.CountryId == id)
            .Select(n => new AdminNeighborDto
            {
                Id = n.Neighbor.Id,
                Name = n.Neighbor.Name,
                Code = n.Neighbor.Code,
                FlagUrl = n.Neighbor.FlagUrl,
            })
            .OrderBy(n => n.Name)
            .ToListAsync());
    }

    // PUT /api/admin/countries/12/neighbors   body: { neighborIds: [1,2,3], symmetric: true }
    [HttpPut("{id:int}/neighbors")]
    public async Task<IActionResult> SetNeighbors(int id, [FromBody] AdminNeighborsSaveDto dto)
    {
        if (!await Db.Countries.AnyAsync(c => c.Id == id))
            return NotFound(new { message = "Pays introuvable." });

        var newIds = dto.NeighborIds.Where(n => n != id).Distinct().ToList();

        var validCount = await Db.Countries.CountAsync(c => newIds.Contains(c.Id));
        if (validCount != newIds.Count)
            return BadRequest(new { message = "Un ou plusieurs pays voisins sont invalides." });

        // Anciens voisins (sens id → X)
        var current = await Db.CountryNeighbors.Where(n => n.CountryId == id).ToListAsync();
        var currentIds = current.Select(n => n.NeighborId).ToList();

        var toRemove = currentIds.Except(newIds).ToList();
        var toAdd = newIds.Except(currentIds).ToList();

        Db.CountryNeighbors.RemoveRange(current.Where(n => toRemove.Contains(n.NeighborId)));
        foreach (var nId in toAdd)
            Db.CountryNeighbors.Add(new CountryNeighbor { CountryId = id, NeighborId = nId });

        if (dto.Symmetric)
        {
            // Sens inverse X → id
            var reverse = await Db.CountryNeighbors
                .Where(n => n.NeighborId == id && (toRemove.Contains(n.CountryId) || toAdd.Contains(n.CountryId)))
                .ToListAsync();

            Db.CountryNeighbors.RemoveRange(reverse.Where(n => toRemove.Contains(n.CountryId)));

            var existingReverse = reverse.Select(r => r.CountryId).ToHashSet();
            foreach (var nId in toAdd.Where(x => !existingReverse.Contains(x)))
                Db.CountryNeighbors.Add(new CountryNeighbor { CountryId = nId, NeighborId = id });
        }

        await Db.SaveChangesAsync();
        return NoContent();
    }

    // ==================================================
    // Helpers
    // ==================================================
    private async Task<string?> ValidateAsync(AdminCountrySaveDto dto, int? currentId)
    {
        if (!await Db.Continents.AnyAsync(c => c.Id == dto.ContinentId))
            return "Continent invalide.";

        var code = dto.Code.Trim().ToUpperInvariant();
        if (await Db.Countries.AnyAsync(c => c.Code == code && c.Id != currentId))
            return $"Le code ISO3 {code} est déjà utilisé.";

        return null;
    }

    private static void Apply(Country c, AdminCountrySaveDto dto)
    {
        c.Name = dto.Name.Trim();
        c.Code = dto.Code.Trim().ToUpperInvariant();
        c.Code2 = dto.Code2.Trim().ToUpperInvariant();
        c.Capital = dto.Capital;
        c.FlagUrl = dto.FlagUrl;
        // Si aucune image n'est fournie, on utilise flagcdn à partir du code ISO2
        c.FlagImageUrl = string.IsNullOrWhiteSpace(dto.FlagImageUrl)
            ? $"https://flagcdn.com/w320/{c.Code2.ToLowerInvariant()}.png"
            : dto.FlagImageUrl;
        c.Language = dto.Language;
        c.Currency = dto.Currency;
        c.ContinentId = dto.ContinentId;
        c.Latitude = dto.Latitude;
        c.Longitude = dto.Longitude;
        c.IsActive = dto.IsActive;
        c.Area = dto.Area;
        c.Population = dto.Population;
        c.Localization = dto.Localization;
        c.Description = dto.Description;
        c.Culture = dto.Culture;
        c.Gastronomy = dto.Gastronomy;
        c.FaunaFlora = dto.FaunaFlora;
        // Les anecdotes sont stockées en une seule chaîne séparée par '||' (comme dans SeedData)
        var facts = dto.FunFacts.Where(f => !string.IsNullOrWhiteSpace(f)).Select(f => f.Trim()).ToList();
        c.FunFacts = facts.Count == 0 ? null : string.Join("||", facts);
    }

    private static AdminCountryDto ToDto(Country c) => new()
    {
        Id = c.Id,
        Name = c.Name,
        Code = c.Code,
        Code2 = c.Code2,
        Capital = c.Capital,
        FlagUrl = c.FlagUrl,
        FlagImageUrl = c.FlagImageUrl,
        Language = c.Language,
        Currency = c.Currency,
        ContinentId = c.ContinentId,
        Latitude = c.Latitude,
        Longitude = c.Longitude,
        IsActive = c.IsActive,
        Area = c.Area,
        Population = c.Population,
        Localization = c.Localization,
        Description = c.Description,
        Culture = c.Culture,
        Gastronomy = c.Gastronomy,
        FaunaFlora = c.FaunaFlora,
        FunFacts = string.IsNullOrWhiteSpace(c.FunFacts)
            ? new List<string>()
            : c.FunFacts.Split("||", StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList(),
    };
}