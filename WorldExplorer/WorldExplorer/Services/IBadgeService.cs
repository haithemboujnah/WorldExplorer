namespace WorldExplorer.API.Services;

public interface IBadgeService
{
    Task<List<Entities.Badge>> CheckAndAwardBadgesAsync(int userId);
}