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
    private readonly IQuizConfigService _quizConfig;

    public QuizController(
        ApplicationDbContext db,
        UserManager<User> userManager,
        IBadgeService badgeService,
        IQuizConfigService quizConfig)
    {
        _db = db;
        _userManager = userManager;
        _badgeService = badgeService;
        _quizConfig = quizConfig;
    }

    private int GetUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)
                  ?? User.FindFirstValue("sub")!);

    // ==================================================
    // GET /api/quiz/start/{countryId}
    // ==================================================
    [HttpGet("start/{countryId:int}")]
    public async Task<ActionResult<QuizStartDto>> Start(int countryId)
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return Unauthorized();

        var country = await _db.Countries.FindAsync(countryId);
        if (country == null) return NotFound(new { message = "Pays introuvable" });

        // 🔒 Vérification voisin (fonctionnalité #6)
        bool isOrigin = user.OriginCountryId == countryId;
        if (!isOrigin)
        {
            var alreadyUnlocked = await _db.UserCountryProgress
                .AnyAsync(p => p.UserId == userId && p.CountryId == countryId && p.IsUnlocked);

            if (!alreadyUnlocked)
            {
                var unlockedIds = await _db.UserCountryProgress
                    .Where(p => p.UserId == userId && p.IsUnlocked)
                    .Select(p => p.CountryId)
                    .ToListAsync();
                if (user.OriginCountryId.HasValue) unlockedIds.Add(user.OriginCountryId.Value);

                var isNeighbor = await _db.CountryNeighbors
                    .AnyAsync(cn => unlockedIds.Contains(cn.CountryId) && cn.NeighborId == countryId);

                if (!isNeighbor)
                    return BadRequest(new
                    {
                        message = $"🔒 {country.Name} n'est pas encore accessible.",
                        code = "NOT_NEIGHBOR"
                    });
            }
        }

        // ✅ Configuration selon le niveau
        var config = _quizConfig.GetConfigForLevel(user.Level);

        // Charger les questions (le nombre dépend du niveau)
        var questions = await _db.Questions
            .Where(q => q.CountryId == countryId)
            .OrderBy(q => Guid.NewGuid())
            .Take(config.QuestionCount)
            .ToListAsync();

        if (questions.Count < config.QuestionCount)
            return BadRequest(new { message = "Pas assez de questions pour ce pays." });

        return Ok(new QuizStartDto
        {
            CountryId = country.Id,
            CountryName = country.Name,
            CountryFlag = country.FlagUrl ?? "🌍",
            Level = user.Level,
            RequiredScore = config.RequiredScore,
            TotalSeconds = config.TotalSeconds,
            BonusSeconds = config.BonusSeconds,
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
    // ==================================================
    [HttpPost("submit")]
    public async Task<ActionResult<QuizResultDto>> Submit([FromBody] QuizSubmitDto dto)
    {
        var userId = GetUserId();
        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null) return Unauthorized();

        var country = await _db.Countries.FindAsync(dto.CountryId);
        if (country == null) return NotFound();

        // ✅ Config selon le niveau
        var config = _quizConfig.GetConfigForLevel(user.Level);

        // Charger et corriger les questions
        var questionIds = dto.Answers.Select(a => a.QuestionId).ToList();
        var questions = await _db.Questions
            .Where(q => questionIds.Contains(q.Id))
            .ToListAsync();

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
                IsCorrect = isCorrect,
            });
        }

        // ✅ Calcul étoiles
        bool passed = score >= config.RequiredScore;
        bool isTimedOut = dto.TimeSpentSeconds > config.TotalSeconds;
        int starsEarned = 0;

        if (passed && !isTimedOut)
        {
            if (dto.TimeSpentSeconds <= config.BonusSeconds)
                starsEarned = 3;   // rapide
            else
                starsEarned = 2;   // dans les temps
        }
        else if (passed && isTimedOut)
        {
            starsEarned = 1;       // temps dépassé mais réussi (mode extra)
        }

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
        progress.LastQuizTotal = dto.Answers.Count;       // 5, 6, 7... selon le niveau
        progress.LastStarsEarned = starsEarned;           // 0, 1, 2, 3
        progress.LastTimeSpentSeconds = dto.TimeSpentSeconds;
        progress.BestStarsEarned = Math.Max(progress.BestStarsEarned, starsEarned);

        int pointsEarned = 0;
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

                // Récompenses : points + étoiles basés sur les ⭐ obtenues
                pointsEarned = 50 + score * 10 + starsEarned * 15;
                user.Points += pointsEarned;
                user.Stars += starsEarned;

                // Objet
                var collectible = await _db.CollectibleItems
                    .Where(ci => ci.CountryId == dto.CountryId)
                    .OrderBy(ci => Guid.NewGuid())
                    .FirstOrDefaultAsync();

                if (collectible != null)
                {
                    bool owned = await _db.UserCollections
                        .AnyAsync(c => c.UserId == userId && c.ItemId == collectible.Id);

                    if (!owned)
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

                // Level up
                int newLevel = (user.Points / 100) + 1;
                if (newLevel > user.Level) user.Level = newLevel;
            }
            else
            {
                // Déjà débloqué : petite récompense
                pointsEarned = 10 + starsEarned * 5;
                user.Points += pointsEarned;
                user.Stars += starsEarned;
            }
        }

        await _db.SaveChangesAsync();
        await _userManager.UpdateAsync(user);

        // Badges
        var newBadges = await _badgeService.CheckAndAwardBadgesAsync(userId);

        return Ok(new QuizResultDto
        {
            Passed = passed,
            Score = score,
            Total = dto.Answers.Count,
            RequiredScore = config.RequiredScore,
            CountryUnlocked = countryUnlocked,
            PointsEarned = pointsEarned,
            StarsEarned = starsEarned,
            TimeSpentSeconds = dto.TimeSpentSeconds,
            TimeAllowedSeconds = config.TotalSeconds,
            IsTimedOut = isTimedOut,
            RewardItem = rewardItem,
            Message = passed
                ? countryUnlocked
                    ? $"🎉 {country.Name} débloqué ! {new string('⭐', starsEarned)}"
                    : $"✅ Score : {score}/{dto.Answers.Count} {new string('⭐', starsEarned)}"
                : $"😅 Il te faut {config.RequiredScore}/{dto.Answers.Count}. Score : {score}/{dto.Answers.Count}",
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