namespace WorldExplorer.API.Entities;

public class UserCountryProgress
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int CountryId { get; set; }
    public bool IsUnlocked { get; set; } = false;
    public int BestQuizScore { get; set; } = 0;
    public int AttemptsCount { get; set; } = 0;
    public DateTime? UnlockedAt { get; set; }

    // ✅ NOUVEAUX CHAMPS
    public int LastQuizTotal { get; set; } = 5;         // nb total de questions du dernier quiz
    public int LastStarsEarned { get; set; } = 0;       // ⭐ (1, 2, 3)
    public int LastTimeSpentSeconds { get; set; } = 0;  // temps du dernier quiz
    public int BestStarsEarned { get; set; } = 0;       // meilleures étoiles obtenues

    public User User { get; set; } = null!;
    public Country Country { get; set; } = null!;
}