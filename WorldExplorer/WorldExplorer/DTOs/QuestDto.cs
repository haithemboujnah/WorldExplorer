namespace WorldExplorer.API.DTOs;

public class QuestDto
{
    public string Id { get; set; } = "";
    public string Icon { get; set; } = "🎯";
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public int Current { get; set; }
    public int Target { get; set; }
    public string Reward { get; set; } = "";
    public bool IsCompleted { get; set; }
}

public class QuestsResponseDto
{
    public List<QuestDto> Quests { get; set; } = new();
    public int CompletedCount { get; set; }
    public int TotalCount { get; set; }
}