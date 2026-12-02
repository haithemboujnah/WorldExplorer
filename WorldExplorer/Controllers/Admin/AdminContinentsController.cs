using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>Gestion des continents.</summary>
[Route("api/admin/continents")]
public class AdminContinentsController : AdminControllerBase
{
    public AdminContinentsController(ApplicationDbContext db) : base(db) { }

    // GET /api/admin/continents
    [HttpGet]
    public async Task<ActionResult<List<AdminContinentDto>>> GetAll()
    {
        return Ok(await Db.Continents
            .OrderBy(c => c.Name)
            .Select(c => new AdminContinentDto
            {
                Id = c.Id,
                Name = c.Name,
                Code = c.Code,
                ColorHex = c.ColorHex,
                CountriesCount = c.Countries.Count,
            })
            .ToListAsync());
    }

    // POST /api/admin/continents
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AdminContinentSaveDto dto)
    {
        var code = dto.Code.Trim().ToUpperInvariant();
        if (await Db.Continents.AnyAsync(c => c.Code == code))
            return BadRequest(new { message = $"Le code {code} existe déjà." });

        var continent = new Continent { Name = dto.Name.Trim(), Code = code, ColorHex = dto.ColorHex };
        Db.Continents.Add(continent);
        await Db.SaveChangesAsync();

        return Ok(new { id = continent.Id });
    }

    // PUT /api/admin/continents/3
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] AdminContinentSaveDto dto)
    {
        var continent = await Db.Continents.FindAsync(id);
        if (continent == null) return NotFound(new { message = "Continent introuvable." });

        var code = dto.Code.Trim().ToUpperInvariant();
        if (await Db.Continents.AnyAsync(c => c.Code == code && c.Id != id))
            return BadRequest(new { message = $"Le code {code} existe déjà." });

        continent.Name = dto.Name.Trim();
        continent.Code = code;
        continent.ColorHex = dto.ColorHex;
        await Db.SaveChangesAsync();

        return NoContent();
    }

    // DELETE /api/admin/continents/3
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var continent = await Db.Continents.Include(c => c.Countries).FirstOrDefaultAsync(c => c.Id == id);
        if (continent == null) return NotFound(new { message = "Continent introuvable." });

        // La relation Continent → Countries est en Restrict : on bloque proprement
        if (continent.Countries.Any())
            return BadRequest(new
            {
                message = $"Impossible : {continent.Countries.Count} pays sont rattachés à ce continent. Déplacez-les ou supprimez-les d'abord."
            });

        Db.Continents.Remove(continent);
        await Db.SaveChangesAsync();
        return NoContent();
    }
}