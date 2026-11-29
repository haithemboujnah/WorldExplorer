namespace WorldExplorer.API.DTOs;

public class ProgressPageDto
{
    // Global
    public int CountriesUnlocked { get; set; }
    public int TotalCountries { get; set; }
    public int ContinentsStarted { get; set; }
    public int TotalContinents { get; set; }
    public int Level { get; set; }
    public int Points { get; set; }
    public int Stars { get; set; }
    public int QuizAttempts { get; set; }
    public int QuizPassed { get; set; }
    public int QuizPerfect { get; set; }

    // Continents détaillés
    public List<ContinentProgressDto> Continents { get; set; } = new();

    // Historique des quiz (10 derniers)
    public List<QuizHistoryDto> RecentQuizzes { get; set; } = new();

    // Derniers pays débloqués
    public List<RecentCountryDto> RecentCountries { get; set; } = new();

    // Progression points sur 7 jours
    public List<PointsDayDto> PointsHistory { get; set; } = new();
}

public class ContinentProgressDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Code { get; set; } = "";
    public int Unlocked { get; set; }
    public int Total { get; set; }
    public string ColorHex { get; set; } = "#64748B";
}

public class QuizHistoryDto
{
    public int CountryId { get; set; }
    public string CountryName { get; set; } = "";
    public string CountryFlag { get; set; } = "";
    public int Score { get; set; }
    public int Total { get; set; }
    public bool Passed { get; set; }
    public DateTime Date { get; set; }
    public int StarsEarned { get; set; }
    public int TimeSpentSeconds { get; set; }
}

public class RecentCountryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string FlagUrl { get; set; } = "";
    public string ContinentName { get; set; } = "";
    public DateTime UnlockedAt { get; set; }
}

public class PointsDayDto
{
    public string Date { get; set; } = "";     // "2024-11-20"
    public string DayLabel { get; set; } = ""; // "Lun", "Mar"...
    public int Points { get; set; }
}