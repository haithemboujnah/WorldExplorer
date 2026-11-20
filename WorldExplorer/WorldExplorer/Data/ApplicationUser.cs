using Microsoft.AspNetCore.Identity;

namespace WorldExplorer.Data
{
    public class ApplicationUser : IdentityUser
    {
        public string DisplayName { get; set; } = string.Empty;
        public int Age { get; set; }
        public string AvatarId { get; set; } = "avatar1";
        public string? HomeCountryCode { get; set; }
        public int TotalPoints { get; set; } = 0;
        public int CurrentLevel { get; set; } = 1;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}