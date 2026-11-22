namespace WorldExplorer.API.Entities;

public class Question
{
    public int Id { get; set; }
    public int CountryId { get; set; }
    public string Text { get; set; } = "";
    public string Type { get; set; } = "Capital"; // Flag, Capital, Continent, Language, Culture, Monument
    public string OptionA { get; set; } = "";
    public string OptionB { get; set; } = "";
    public string OptionC { get; set; } = "";
    public string OptionD { get; set; } = "";
    public char CorrectOption { get; set; } = 'A'; // A, B, C, D
    public int Difficulty { get; set; } = 1;

    public Country Country { get; set; } = null!;
}