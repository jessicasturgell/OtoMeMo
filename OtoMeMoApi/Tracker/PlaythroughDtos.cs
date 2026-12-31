public record PlaythroughRequest(
    int GameId,
    PlaythroughStatus? Status,
    DateOnly? StartedOn,
    DateOnly? FinishedOn
);

public record PlaythroughResponse(
    int Id,
    int GameId,
    PlaythroughStatus Status,
    DateOnly? StartedOn,
    DateOnly? FinishedOn,
    DateTime CreatedAt
);

public record GameSummary(int Id, string Title, string? CoverUrl);

public record PlaythroughWithGameResponse(
    int Id,
    GameSummary Game,
    PlaythroughStatus Status,
    DateOnly? StartedOn,
    DateOnly? FinishedOn,
    DateTime CreatedAt
);
