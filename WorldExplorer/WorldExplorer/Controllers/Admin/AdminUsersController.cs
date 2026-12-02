using System.Threading.Tasks;
using System;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs.Admin;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>A03 — Gestion des comptes enfants.</summary>
[Route("api/admin/users")]
public class AdminUsersController : AdminControllerBase
{
    private readonly UserManager<User> _userManager;

    public AdminUsersController(ApplicationDbContext db, UserManager<User> userManager) : base(db)
    {
        _userManager = userManager;
    }

    // GET /api/admin/users?search=&status=active|inactive&page=1&pageSize=20
    [HttpGet]
    public async Task<ActionResult<PagedResult<AdminUserListItemDto>>> GetAll(
        [FromQuery] string? search,
        [FromQuery] string? status,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
    {
        pageSize = ClampPageSize(pageSize);
        page = Math.Max(1, page);

        var query = ChildrenQuery();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim();
            query = query.Where(u => u.Name.Contains(s) || (u.Email != null && u.Email.Contains(s)));
        }

        if (status == "active") query = query.Where(u => u.IsActive);
        if (status == "inactive") query = query.Where(u => !u.IsActive);

        var total = await query.CountAsync();

        var items = await query
            .OrderByDescending(u => u.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(u => new AdminUserListItemDto
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email ?? "",
                Age = u.Age,
                AvatarUrl = u.AvatarUrl,
                OriginCountryName = u.OriginCountry != null ? u.OriginCountry.Name : null,
                OriginCountryFlag = u.OriginCountry != null ? u.OriginCountry.FlagUrl : null,
                Points = u.Points,
                Level = u.Level,
                Stars = u.Stars,
                IsActive = u.IsActive,
                CreatedAt = u.CreatedAt,
                LastLoginAt = u.LastLoginAt,
                CountriesUnlocked = Db.UserCountryProgress.Count(p => p.UserId == u.Id && p.IsUnlocked),
            })
            .ToListAsync();

        return Ok(new PagedResult<AdminUserListItemDto>
        {
            Items = items,
            Total = total,
            Page = page,
            PageSize = pageSize,
        });
    }

    // GET /api/admin/users/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<AdminUserDetailDto>> GetOne(int id)
    {
        var u = await ChildrenQuery()
            .Include(x => x.OriginCountry)
            .FirstOrDefaultAsync(x => x.Id == id);

        if (u == null) return NotFound(new { message = "Enfant introuvable." });

        return Ok(new AdminUserDetailDto
        {
            Id = u.Id,
            Name = u.Name,
            Email = u.Email ?? "",
            Age = u.Age,
            AvatarUrl = u.AvatarUrl,
            OriginCountryId = u.OriginCountryId,
            OriginCountryName = u.OriginCountry?.Name,
            OriginCountryFlag = u.OriginCountry?.FlagUrl,
            CurrentCountryId = u.CurrentCountryId,
            Points = u.Points,
            Level = u.Level,
            Stars = u.Stars,
            IsActive = u.IsActive,
            CreatedAt = u.CreatedAt,
            LastLoginAt = u.LastLoginAt,
            CountriesUnlocked = await Db.UserCountryProgress.CountAsync(p => p.UserId == u.Id && p.IsUnlocked),
        });
    }

    // POST /api/admin/users
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AdminUserCreateDto dto)
    {
        if (!await Db.Countries.AnyAsync(c => c.Id == dto.OriginCountryId))
            return BadRequest(new { message = "Pays d'origine invalide." });

        if (await _userManager.FindByEmailAsync(dto.Email) != null)
            return BadRequest(new { message = "Un compte existe déjà avec cet email." });

        var user = new User
        {
            UserName = dto.Email,
            Email = dto.Email,
            Name = dto.Name,
            Age = dto.Age,
            AvatarUrl = string.IsNullOrWhiteSpace(dto.AvatarUrl) ? "🦁" : dto.AvatarUrl,
            OriginCountryId = dto.OriginCountryId,
            CurrentCountryId = dto.OriginCountryId,
            EmailConfirmed = true,
            IsActive = dto.IsActive,
        };

        var result = await _userManager.CreateAsync(user, dto.Password);
        if (!result.Succeeded)
            return BadRequest(new { message = string.Join(" | ", result.Errors.Select(e => e.Description)) });

        await _userManager.AddToRoleAsync(user, "Enfant");

        // Même config avatar par défaut que l'inscription normale
        Db.AvatarConfigs.Add(new AvatarConfig { UserId = user.Id });
        await Db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOne), new { id = user.Id }, new { id = user.Id });
    }

    // PUT /api/admin/users/5
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] AdminUserUpdateDto dto)
    {
        var user = await ChildrenQuery().FirstOrDefaultAsync(u => u.Id == id);
        if (user == null) return NotFound(new { message = "Enfant introuvable." });

        if (dto.OriginCountryId.HasValue && !await Db.Countries.AnyAsync(c => c.Id == dto.OriginCountryId))
            return BadRequest(new { message = "Pays d'origine invalide." });

        // Email changé ?
        if (!string.Equals(user.Email, dto.Email, StringComparison.OrdinalIgnoreCase))
        {
            var existing = await _userManager.FindByEmailAsync(dto.Email);
            if (existing != null && existing.Id != user.Id)
                return BadRequest(new { message = "Cet email est déjà utilisé." });

            user.Email = dto.Email;
            user.UserName = dto.Email;
        }

        user.Name = dto.Name;
        user.Age = dto.Age;
        user.AvatarUrl = dto.AvatarUrl;
        user.OriginCountryId = dto.OriginCountryId;
        user.Points = Math.Max(0, dto.Points);
        user.Level = Math.Max(1, dto.Level);
        user.Stars = Math.Max(0, dto.Stars);
        user.IsActive = dto.IsActive;

        var result = await _userManager.UpdateAsync(user);
        if (!result.Succeeded)
            return BadRequest(new { message = string.Join(" | ", result.Errors.Select(e => e.Description)) });

        // Nouveau mot de passe (optionnel)
        if (!string.IsNullOrWhiteSpace(dto.NewPassword))
        {
            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            var pwd = await _userManager.ResetPasswordAsync(user, token, dto.NewPassword);
            if (!pwd.Succeeded)
                return BadRequest(new { message = string.Join(" | ", pwd.Errors.Select(e => e.Description)) });
        }

        return NoContent();
    }

    // PATCH /api/admin/users/5/toggle-active
    [HttpPatch("{id:int}/toggle-active")]
    public async Task<IActionResult> ToggleActive(int id)
    {
        var user = await ChildrenQuery().FirstOrDefaultAsync(u => u.Id == id);
        if (user == null) return NotFound(new { message = "Enfant introuvable." });

        user.IsActive = !user.IsActive;
        await _userManager.UpdateAsync(user);

        return Ok(new { id = user.Id, isActive = user.IsActive });
    }

    // POST /api/admin/users/5/reset-progress  (remet l'enfant à zéro)
    [HttpPost("{id:int}/reset-progress")]
    public async Task<IActionResult> ResetProgress(int id)
    {
        var user = await ChildrenQuery().FirstOrDefaultAsync(u => u.Id == id);
        if (user == null) return NotFound(new { message = "Enfant introuvable." });

        Db.UserCountryProgress.RemoveRange(Db.UserCountryProgress.Where(p => p.UserId == id));
        Db.UserCollections.RemoveRange(Db.UserCollections.Where(c => c.UserId == id));
        Db.UserBadges.RemoveRange(Db.UserBadges.Where(b => b.UserId == id));

        user.Points = 0;
        user.Level = 1;
        user.Stars = 0;
        user.CurrentCountryId = user.OriginCountryId;

        await Db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/admin/users/5
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var user = await ChildrenQuery().FirstOrDefaultAsync(u => u.Id == id);
        if (user == null) return NotFound(new { message = "Enfant introuvable." });

        // Progress / collections / badges / avatar sont supprimés en cascade (voir ApplicationDbContext)
        var result = await _userManager.DeleteAsync(user);
        if (!result.Succeeded)
            return BadRequest(new { message = string.Join(" | ", result.Errors.Select(e => e.Description)) });

        return NoContent();
    }
}