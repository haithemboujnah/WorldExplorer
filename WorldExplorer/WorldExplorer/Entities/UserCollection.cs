namespace WorldExplorer.API.Entities;

public class UserCollection
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int ItemId { get; set; }
    public DateTime CollectedAt { get; set; } = DateTime.UtcNow;

    public User User { get; set; } = null!;
    public CollectibleItem Item { get; set; } = null!;
}