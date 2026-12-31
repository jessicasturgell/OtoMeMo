public record PlaythroughRequest(
    PlaythroughStatus Status,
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
