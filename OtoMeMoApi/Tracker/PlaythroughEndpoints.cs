using System.Security.Claims;
using Microsoft.EntityFrameworkCore;

public static class PlaythroughEndpoints
{
    public static void MapPlaythroughEndpoints(this IEndpointRouteBuilder app)
    {
        var mine = app.MapGroup("/playthroughs").RequireAuthorization();
        mine.MapGet("/", GetAll);
        mine.MapGet("/{id:int}", GetOne);
        mine.MapPut("/{id:int}", Update);
        mine.MapDelete("/{id:int}", Delete);
        mine.MapPost("/", Create);
        app.MapGet("/games/{gameId:int}/playthroughs", GetForGame)
            .RequireAuthorization()
            .Produces<List<PlaythroughResponse>>();
    }

    private static int UserId(ClaimsPrincipal user) =>
        int.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);

    private static PlaythroughResponse ToResponse(Playthrough p) =>
        new(p.Id, p.GameId, p.Status, p.StartedOn, p.FinishedOn, p.CreatedAt);

    private static async Task<IResult> GetAll(ClaimsPrincipal user, OtoMeMoDb db)
    {
        var userId = UserId(user);
        var list = await db
            .Playthroughs.Where(p => p.UserId == userId)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new PlaythroughWithGameResponse(
                p.Id,
                new GameSummary(p.Game.Id, p.Game.Title, p.Game.CoverUrl),
                p.Status,
                p.StartedOn,
                p.FinishedOn,
                p.CreatedAt
            ))
            .ToListAsync();

        return Results.Ok(list);
    }

    private static async Task<IResult> GetForGame(int gameId, ClaimsPrincipal user, OtoMeMoDb db)
    {
        var userId = UserId(user);
        var list = await db
            .Playthroughs.Where(p => p.UserId == userId && p.GameId == gameId)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

        return Results.Ok(list.Select(ToResponse));
    }

    private static async Task<IResult> GetOne(int id, ClaimsPrincipal user, OtoMeMoDb db)
    {
        var userId = UserId(user);
        var p = await db.Playthroughs.FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);
        return p is null ? Results.NotFound() : Results.Ok(ToResponse(p));
    }

    private static async Task<IResult> Create(
        PlaythroughRequest input,
        ClaimsPrincipal user,
        OtoMeMoDb db
    )
    {
        if (!await db.Games.AnyAsync(g => g.Id == input.GameId))
            return Results.NotFound();

        var p = new Playthrough { UserId = UserId(user), GameId = input.GameId };
        if (await Apply(p, input, db) is { } error)
            return error;

        db.Playthroughs.Add(p);
        await db.SaveChangesAsync();
        return Results.Created($"/playthroughs/{p.Id}", ToResponse(p));
    }

    private static async Task<IResult> Update(
        int id,
        PlaythroughRequest input,
        ClaimsPrincipal user,
        OtoMeMoDb db
    )
    {
        var userId = UserId(user);
        var p = await db.Playthroughs.FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);
        if (p is null)
            return Results.NotFound();
        if (await Apply(p, input, db) is { } error)
            return error;

        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    private static async Task<IResult> Delete(int id, ClaimsPrincipal user, OtoMeMoDb db)
    {
        var userId = UserId(user);
        var deleted = await db
            .Playthroughs.Where(p => p.Id == id && p.UserId == userId)
            .ExecuteDeleteAsync();
        return deleted == 0 ? Results.NotFound() : Results.NoContent();
    }

    private static async Task<IResult?> Apply(Playthrough p, PlaythroughRequest input, OtoMeMoDb db)
    {
        if (input.Status is not { } status || !Enum.IsDefined(status))
            return Results.BadRequest("A valid status is required.");
        if (input.FinishedOn < input.StartedOn)
            return Results.BadRequest("Finish date is before start date.");
        if (status == PlaythroughStatus.Playing && input.FinishedOn is not null)
            return Results.BadRequest("A current playthrough can’t have a finish date.");
        if (
            status == PlaythroughStatus.Playing
            && await db.Playthroughs.AnyAsync(x =>
                x.Id != p.Id && x.UserId == p.UserId && x.GameId == p.GameId && x.Status == status
            )
        )
            return Results.Conflict("You’re already playing this game.");

        p.Status = status;
        p.StartedOn = input.StartedOn;
        p.FinishedOn = input.FinishedOn;
        return null;
    }
}
