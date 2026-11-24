using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using WorldExplorer.API.Data;
using WorldExplorer.API.DTOs;
using WorldExplorer.API.Entities;
using WorldExplorer.API.Services;

namespace WorldExplorer.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuizController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly UserManager<User> _userManager;
    private readonly IBadgeService _badgeService;

    public QuizController(ApplicationDbContext db, UserManager<User> userManager, IBadgeService badgeService)
    {
        _db = db;
        _userManager = userManager;
        _badgeService = badgeService;
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)
                  ?? User.FindFirstValue("sub")!);

    private const int RequiredScore = 3;   // sur 5
    private const int QuestionsPerQuiz = 5;

    // ==================================================
    // GET /api/quiz/start/{countryId}
    // Renvoie 5 questions aléatoires (sans les réponses !)
    // ==================================================
    [HttpGet("start/{countryId:int}")]
    public async Task<ActionResult<QuizStartDto>> Start(int countryId)
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return Unauthorized();

        var country = await _db.Countries.FindAsync(countryId);
        if (country == null) return NotFound(new { message = "Pays introuvable" });

        bool isOrigin = user.OriginCountryId == countryId;

        if (!isOrigin)
        {
            // Le pays est-il déjà débloqué ? (on peut rejouer le quiz)
            var alreadyUnlocked = await _db.UserCountryProgress
                .AnyAsync(p => p.UserId == userId && p.CountryId == countryId && p.IsUnlocked);

            if (!alreadyUnlocked)
            {
                // Le pays est-il voisin d'un pays déjà débloqué ?
                // Liste des pays débloqués (origine + progressions)
                var unlockedCountryIds = await _db.UserCountryProgress
                    .Where(p => p.UserId == userId && p.IsUnlocked)
                    .Select(p => p.CountryId)
                    .ToListAsync();

                if (user.OriginCountryId.HasValue)
                    unlockedCountryIds.Add(user.OriginCountryId.Value);

                // Vérifier si countryId est voisin d'au moins un pays débloqué
                bool isNeighborOfUnlocked = await _db.CountryNeighbors
                    .AnyAsync(cn =>
                        unlockedCountryIds.Contains(cn.CountryId) &&
                        cn.NeighborId == countryId);

                if (!isNeighborOfUnlocked)
                {
                    return BadRequest(new
                    {
                        message = $"🔒 {country.Name} n'est pas encore accessible. Explore d'abord ses pays voisins !",
                        code = "NOT_NEIGHBOR",
                        countryId = countryId
                    });
                }
            }
        }

        var questions = await _db.Questions
            .Where(q => q.CountryId == countryId)
            .OrderBy(q => Guid.NewGuid())
            .Take(QuestionsPerQuiz)
            .ToListAsync();

        if (questions.Count < QuestionsPerQuiz)
            return BadRequest(new { message = "Pas assez de questions pour ce pays" });

        return Ok(new QuizStartDto
        {
            CountryId = country.Id,
            CountryName = country.Name,
            CountryFlag = country.FlagUrl ?? "🌍",
            RequiredScore = RequiredScore,
            Questions = questions.Select(q => new QuizQuestionDto
            {
                Id = q.Id,
                Text = q.Text,
                Type = q.Type,
                OptionA = q.OptionA,
                OptionB = q.OptionB,
                OptionC = q.OptionC,
                OptionD = q.OptionD,
            }).ToList()
        });
    }

    // ==================================================
    // POST /api/quiz/submit
    // Corrige, met à jour la progression, récompense
    // ==================================================
    [HttpPost("submit")]
    public async Task<ActionResult<QuizResultDto>> Submit([FromBody] QuizSubmitDto dto)
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return Unauthorized();

        var country = await _db.Countries.FindAsync(dto.CountryId);
        if (country == null) return NotFound();

        // Charger les questions concernées
        var questionIds = dto.Answers.Select(a => a.QuestionId).ToList();
        var questions = await _db.Questions
            .Where(q => questionIds.Contains(q.Id))
            .ToListAsync();

        // Corriger
        int score = 0;
        var review = new List<QuizAnswerReviewDto>();
        foreach (var ans in dto.Answers)
        {
            var q = questions.FirstOrDefault(x => x.Id == ans.QuestionId);
            if (q == null) continue;
            bool isCorrect = char.ToUpper(ans.SelectedOption) == char.ToUpper(q.CorrectOption);
            if (isCorrect) score++;

            review.Add(new QuizAnswerReviewDto
            {
                QuestionId = q.Id,
                QuestionText = q.Text,
                SelectedOption = ans.SelectedOption,
                CorrectOption = q.CorrectOption,
                IsCorrect = isCorrect
            });
        }

        bool passed = score >= RequiredScore;

        // Progression
        var progress = await _db.UserCountryProgress
            .FirstOrDefaultAsync(p => p.UserId == userId && p.CountryId == dto.CountryId);

        if (progress == null)
        {
            progress = new UserCountryProgress
            {
                UserId = userId,
                CountryId = dto.CountryId,
            };
            _db.UserCountryProgress.Add(progress);
        }

        progress.AttemptsCount++;

        int pointsEarned = 0;
        int starsEarned = 0;
        CollectibleDto? rewardItem = null;
        bool countryUnlocked = false;

        if (passed)
        {
            progress.BestQuizScore = Math.Max(progress.BestQuizScore, score);

            if (!progress.IsUnlocked)
            {
                progress.IsUnlocked = true;
                progress.UnlockedAt = DateTime.UtcNow;
                countryUnlocked = true;

                // Récompenses de déblocage
                pointsEarned = 50 + score * 10;   // 80 pts si 5/5
                starsEarned = score == 5 ? 2 : 1;

                // Débloque un objet aléatoire du pays
                var collectible = await _db.CollectibleItems
                    .Where(ci => ci.CountryId == dto.CountryId)
                    .OrderBy(ci => Guid.NewGuid())
                    .FirstOrDefaultAsync();

                if (collectible != null)
                {
                    bool alreadyOwned = await _db.UserCollections
                        .AnyAsync(c => c.UserId == userId && c.ItemId == collectible.Id);

                    if (!alreadyOwned)
                    {
                        _db.UserCollections.Add(new UserCollection
                        {
                            UserId = userId,
                            ItemId = collectible.Id,
                        });

                        rewardItem = new CollectibleDto
                        {
                            Id = collectible.Id,
                            Name = collectible.Name,
                            Category = collectible.Category,
                            ImageUrl = collectible.ImageUrl,
                            Emoji = collectible.Emoji,
                            Description = collectible.Description,
                            Rarity = collectible.Rarity,
                            IsCollected = true,
                        };
                    }
                }

                user.Points += pointsEarned;
                user.Stars += starsEarned;

                // Level up tous les 100 pts par niveau
                int newLevel = (user.Points / 100) + 1;
                if (newLevel > user.Level) user.Level = newLevel;
            }
            else
            {
                // Déjà débloqué → petite récompense
                pointsEarned = 10;
                user.Points += pointsEarned;
            }
        }

        await _db.SaveChangesAsync();
        await _userManager.UpdateAsync(user);

        var newBadges = await _badgeService.CheckAndAwardBadgesAsync(userId);

        return Ok(new QuizResultDto
        {
            Passed = passed,
            Score = score,
            Total = dto.Answers.Count,
            RequiredScore = RequiredScore,
            CountryUnlocked = countryUnlocked,
            PointsEarned = pointsEarned,
            StarsEarned = starsEarned,
            RewardItem = rewardItem,
            Message = passed
                ? countryUnlocked
                    ? $"🎉 Félicitations ! Tu as débloqué {country.Name} !"
                    : $"✅ Bravo ! Score : {score}/{dto.Answers.Count}"
                : $"😅 Il te faut au moins {RequiredScore}/{dto.Answers.Count}. Score : {score}/{dto.Answers.Count}",
            Review = review,
            NewBadges = newBadges.Select(b => new NewBadgeDto
            {
                Id = b.Id,
                Name = b.Name,
                Description = b.Description,
                IconUrl = b.IconUrl,
                Rarity = b.Rarity,
            }).ToList(),
        });
    }
}