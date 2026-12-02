namespace WorldExplorer.API.DTOs;

public class BadgesDto
{
    public int Total { get; set; }
    public int Earned { get; set; }
    public List<BadgeItemDto> Badges { get; set; } = new();
}

public class BadgeItemDto
{
    public int Id { get; set; }
    public string Code { get; set; } = "";
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string IconUrl { get; set; } = "🏅";
    public string Rarity { get; set; } = "Common";
    public string ConditionType { get; set; } = "";
    public int ConditionValue { get; set; }
    public bool IsEarned { get; set; }
    public DateTime? EarnedAt { get; set; }
    public int CurrentProgress { get; set; }   // progression actuelle (ex: 3 sur 5 pays)
}