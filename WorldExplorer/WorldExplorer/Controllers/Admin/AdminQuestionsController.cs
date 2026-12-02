using System.Threading.Tasks;
using System;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>
/// A06 — Gestion des questions des quiz
/// A07 — Gestion des réponses (4 propositions OptionA..D + la bonne réponse CorrectOption)
/// </summary>
[Route("api/admin/questions")]
public class AdminQuestionsController : AdminControllerBase
{
    public AdminQuestionsController(ApplicationDbContext db) : base(db) { }

    // GET /api/admin/questions/types
    [HttpGet("types")]
    public ActionResult<string[]> GetTypes() => Ok(AdminConstants.QuestionTypes);

    // GET /api/admin/questions?countryId=&type=&search=&page=1&pageSize=20
    [HttpGet]
    public async Task<ActionResult<PagedResult<AdminQuestionDto>>> GetAll(
        [FromQuery] int? countryId,
        [FromQuery] string? type,
        [FromQuery] string? search,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
    {
        pageSize = ClampPageSize(pageSize);
        page = Math.Max(1, page);

        var query = Db.Questions.AsQueryable();
        if (countryId.HasValue) query = query.Where(q => q.CountryId == countryId);
        if (!string.IsNullOrWhiteSpace(type)) query = query.Where(q => q.Type == type);
        if (!string.IsNullOrWhiteSpace(search)) query = query.Where(q => q.Text.Contains(search.Trim()));

        var total = await query.CountAsync();

        // CorrectOption est un char : on projette d'abord puis on convertit en mémoire
        var raw = await query
            .OrderBy(q => q.Country.Name).ThenBy(q => q.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(q => new
            {
                q.Id,
                q.CountryId,
                CountryName = q.Country.Name,
                CountryFlag = q.Country.FlagUrl,
                q.Text,
                q.Type,
                q.OptionA,
                q.OptionB,
                q.OptionC,
                q.OptionD,
                q.CorrectOption,
                q.Difficulty,
            })
            .ToListAsync();

        var items = raw.Select(q => new AdminQuestionDto
        {
            Id = q.Id,
            CountryId = q.CountryId,
            CountryName = q.CountryName,
            CountryFlag = q.CountryFlag,
            Text = q.Text,
            Type = q.Type,
            OptionA = q.OptionA,
            OptionB = q.OptionB,
            OptionC = q.OptionC,
            OptionD = q.OptionD,
            CorrectOption = q.CorrectOption.ToString(),
            Difficulty = q.Difficulty,
        }).ToList();

        return Ok(new PagedResult<AdminQuestionDto> { Items = items, Total = total, Page = page, PageSize = pageSize });
    }

    // POST /api/admin/questions
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AdminQuestionSaveDto dto)
    {
        var error = await ValidateAsync(dto, null);
        if (error != null) return BadRequest(new { message = error });

        var q = new Question();
        Apply(q, dto);
        Db.Questions.Add(q);
        await Db.SaveChangesAsync();
        return Ok(new { id = q.Id });
    }

    // PUT /api/admin/questions/40
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] AdminQuestionSaveDto dto)
    {
        var q = await Db.Questions.FindAsync(id);
        if (q == null) return NotFound(new { message = "Question introuvable." });

        var error = await ValidateAsync(dto, id);
        if (error != null) return BadRequest(new { message = error });

        Apply(q, dto);
        await Db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/admin/questions/40
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var q = await Db.Questions.FindAsync(id);
        if (q == null) return NotFound(new { message = "Question introuvable." });

        Db.Questions.Remove(q);
        await Db.SaveChangesAsync();
        return NoContent();
    }

    private async Task<string?> ValidateAsync(AdminQuestionSaveDto dto, int? currentId)
    {
        if (!await Db.Countries.AnyAsync(c => c.Id == dto.CountryId))
            return "Pays invalide.";

        if (!AdminConstants.QuestionTypes.Contains(dto.Type))
            return $"Type invalide. Valeurs possibles : {string.Join(", ", AdminConstants.QuestionTypes)}.";

        var options = new[] { dto.OptionA, dto.OptionB, dto.OptionC, dto.OptionD }
            .Select(o => o.Trim().ToLowerInvariant()).ToList();
        if (options.Distinct().Count() != 4)
            return "Les 4 propositions de réponse doivent être différentes.";

        // On évite les doublons (même texte pour le même pays)
        var text = dto.Text.Trim();
        if (await Db.Questions.AnyAsync(q => q.CountryId == dto.CountryId && q.Text == text && q.Id != currentId))
            return "Cette question existe déjà pour ce pays.";

        return null;
    }

    private static void Apply(Question q, AdminQuestionSaveDto dto)
    {
        q.CountryId = dto.CountryId;
        q.Text = dto.Text.Trim();
        q.Type = dto.Type;
        q.OptionA = dto.OptionA.Trim();
        q.OptionB = dto.OptionB.Trim();
        q.OptionC = dto.OptionC.Trim();
        q.OptionD = dto.OptionD.Trim();
        q.CorrectOption = char.ToUpperInvariant(dto.CorrectOption.Trim()[0]);
        q.Difficulty = dto.Difficulty;
    }
}