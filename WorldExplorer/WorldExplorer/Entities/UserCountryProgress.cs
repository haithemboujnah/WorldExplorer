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

    public User User { get; set; } = null!;
    public Country Country { get; set; } = null!;
}