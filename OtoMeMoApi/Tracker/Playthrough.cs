public class Playthrough
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public int GameId { get; set; }
    public Game Game { get; set; } = null!;

    public PlaythroughStatus Status { get; set; }
    public DateOnly? StartedOn { get; set; }
    public DateOnly? FinishedOn { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public enum PlaythroughStatus
{
    Playing,
    Finished,
    Dropped,
}
