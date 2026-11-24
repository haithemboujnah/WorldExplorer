namespace WorldExplorer.API.Entities;

public class AvatarConfig
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string SkinColor { get; set; } = "🟡";        // emoji ou hex
    public string ClothesColor { get; set; } = "#4F46E5"; // hex
    public string OutfitStyle { get; set; } = "explorer"; // explorer, adventurer, scientist, king, ninja
    public string Accessory { get; set; } = "none";       // none, hat, glasses, backpack, scarf

    public User User { get; set; } = null!;
}