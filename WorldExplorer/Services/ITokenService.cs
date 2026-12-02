using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Services;

public interface ITokenService
{
    string GenerateToken(User user, IList<string> roles);
}