namespace WorldExplorer.API.Services;

public class QuizConfig
{
    public int Level { get; set; }
    public int QuestionCount { get; set; }
    public int TotalSeconds { get; set; }
    public int BonusSeconds { get; set; }
    public int RequiredScore { get; set; }

    // Affichage
    public int TotalMinutes => TotalSeconds / 60;
    public int BonusMinutes => BonusSeconds / 60;
}

public interface IQuizConfigService
{
    QuizConfig GetConfigForLevel(int level);
}

public class QuizConfigService : IQuizConfigService
{
    public QuizConfig GetConfigForLevel(int level)
    {
        return level switch
        {
            <= 4 => new QuizConfig
            {
                Level = level,
                QuestionCount = 5,
                TotalSeconds = 90,
                BonusSeconds = 30,
                RequiredScore = 3,
            },
            <= 9 => new QuizConfig
            {
                Level = level,
                QuestionCount = 6,
                TotalSeconds = 120,
                BonusSeconds = 45,
                RequiredScore = 4,
            },
            <= 14 => new QuizConfig
            {
                Level = level,
                QuestionCount = 7,
                TotalSeconds = 150,
                BonusSeconds = 60,
                RequiredScore = 5,
            },
            <= 19 => new QuizConfig
            {
                Level = level,
                QuestionCount = 8,
                TotalSeconds = 180,
                BonusSeconds = 60,
                RequiredScore = 6,
            },
            _ => new QuizConfig
            {
                Level = level,
                QuestionCount = 10,
                TotalSeconds = 240,
                BonusSeconds = 90,
                RequiredScore = 7,
            },
        };
    }
}
