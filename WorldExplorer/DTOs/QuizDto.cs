namespace WorldExplorer.API.DTOs;

public class QuizQuestionDto
{
    public int Id { get; set; }
    public string Text { get; set; } = "";
    public string Type { get; set; } = "";
    public string OptionA { get; set; } = "";
    public string OptionB { get; set; } = "";
    public string OptionC { get; set; } = "";
    public string OptionD { get; set; } = "";
}

public class QuizStartDto
{
    public int CountryId { get; set; }
    public string CountryName { get; set; } = "";
    public string CountryFlag { get; set; } = "";
    public List<QuizQuestionDto> Questions { get; set; } = new();

    // ✅ Nouveaux champs
    public int RequiredScore { get; set; }
    public int TotalSeconds { get; set; }        // durée totale
    public int BonusSeconds { get; set; }        // seuil 3 étoiles
    public int Level { get; set; }               // niveau de l'enfant
}

public class QuizAnswerDto
{
    public int QuestionId { get; set; }
    public char SelectedOption { get; set; }
}

public class QuizSubmitDto
{
    public int CountryId { get; set; }
    public List<QuizAnswerDto> Answers { get; set; } = new();

    // ✅ Nouveaux champs
    public int TimeSpentSeconds { get; set; }    // temps réel passé
}

public class QuizResultDto
{
    public bool Passed { get; set; }
    public int Score { get; set; }
    public int Total { get; set; }
    public int RequiredScore { get; set; }
    public bool CountryUnlocked { get; set; }
    public int PointsEarned { get; set; }
    public int StarsEarned { get; set; }         // ⭐ (1, 2, 3)
    public int TimeSpentSeconds { get; set; }    // ✅
    public int TimeAllowedSeconds { get; set; }  // ✅
    public bool IsTimedOut { get; set; }         // ✅ true si temps dépassé
    public string Message { get; set; } = "";
    public CollectibleDto? RewardItem { get; set; }
    public List<QuizAnswerReviewDto> Review { get; set; } = new();
    public List<NewBadgeDto> NewBadges { get; set; } = new();  // badges (déjà existant)
}

public class QuizAnswerReviewDto
{
    public int QuestionId { get; set; }
    public string QuestionText { get; set; } = "";
    public char SelectedOption { get; set; }
    public char CorrectOption { get; set; }
    public bool IsCorrect { get; set; }
}

public class NewBadgeDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string IconUrl { get; set; } = "🏅";
    public string Rarity { get; set; } = "Common";
}