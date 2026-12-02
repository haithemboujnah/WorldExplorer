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
public class CollectionController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public CollectionController(ApplicationDbContext db)
    {
        _db = db;
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)
                  ?? User.FindFirstValue("sub")!);

    // GET /api/collection
    [HttpGet]
    public async Task<ActionResult<CollectionDto>> GetCollection()
    {
        var userId = GetUserId();

        // Récupérer tous les collectibles + leur pays
        var allItems = await _db.CollectibleItems
            .Include(ci => ci.Country)
            .OrderBy(ci => ci.Country.Name)
            .ThenBy(ci => ci.Name)
            .ToListAsync();

        // Récupérer les items collectés par l'utilisateur
        var collected = await _db.UserCollections
            .Where(uc => uc.UserId == userId)
            .ToListAsync();

        var collectedDict = collected.ToDictionary(uc => uc.ItemId);

        var itemsDto = allItems.Select(ci =>
        {
            bool isCollected = collectedDict.ContainsKey(ci.Id);
            return new CollectionItemDto
            {
                Id = ci.Id,
                Name = ci.Name,
                Category = ci.Category,
                Emoji = ci.Emoji,
                ImageUrl = ci.ImageUrl,
                Description = ci.Description,
                Rarity = ci.Rarity,
                IsCollected = isCollected,
                CollectedAt = isCollected ? collectedDict[ci.Id].CollectedAt : null,
                CountryId = ci.CountryId,
                CountryName = ci.Country.Name,
                CountryFlag = ci.Country.FlagUrl ?? "🌍",
            };
        }).ToList();

        // Stats
        var stats = new CollectionStatsDto
        {
            Monuments = itemsDto.Count(i => i.IsCollected && i.Category == "Monument"),
            MonumentsTotal = itemsDto.Count(i => i.Category == "Monument"),
            Culture = itemsDto.Count(i => i.IsCollected && i.Category == "CulturalObject"),
            CultureTotal = itemsDto.Count(i => i.Category == "CulturalObject"),
            Nature = itemsDto.Count(i => i.IsCollected && i.Category == "NaturalWonder"),
            NatureTotal = itemsDto.Count(i => i.Category == "NaturalWonder"),
            Common = itemsDto.Count(i => i.IsCollected && i.Rarity == "Common"),
            Rare = itemsDto.Count(i => i.IsCollected && i.Rarity == "Rare"),
            Epic = itemsDto.Count(i => i.IsCollected && i.Rarity == "Epic"),
            Legendary = itemsDto.Count(i => i.IsCollected && i.Rarity == "Legendary"),
        };

        return Ok(new CollectionDto
        {
            TotalItems = itemsDto.Count,
            CollectedItems = itemsDto.Count(i => i.IsCollected),
            Items = itemsDto,
            Stats = stats,
        });
    }
}