namespace WorldExplorer.API.Entities;

public class Badge
{
    public int Id { get; set; }
    public string Code { get; set; } = "";           // 'first_step', 'explorer_5'...
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string IconUrl { get; set; } = "🏅";       // emoji
    public string ConditionType { get; set; } = "";   // 'CountriesCount', 'PerfectQuiz', 'QuizCount', 'ItemsCount', 'StarsCount'
    public int ConditionValue { get; set; }
    public string Rarity { get; set; } = "Common";    // Common, Rare, Epic, Legendary
}

public class UserBadge
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int BadgeId { get; set; }
    public DateTime EarnedAt { get; set; } = DateTime.UtcNow;

    public User User { get; set; } = null!;
    public Badge Badge { get; set; } = null!;
}