using System.Text.Json.Serialization;

public class Game
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public string? OriginalTitle { get; set; }
    public string? RomanizedTitle { get; set; }

    public string? Description { get; set; }
    public string? CoverUrl { get; set; }
    public required GameCategory Category { get; set; }
}

[JsonConverter(typeof(JsonStringEnumConverter<GameCategory>))]
public enum GameCategory
{
    Otome,
    Amare,
    Joseimuke,
}
