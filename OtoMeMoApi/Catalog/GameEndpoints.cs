using Microsoft.EntityFrameworkCore;

public static class GameEndpoints
{
    public static void MapGameEndpoints(this IEndpointRouteBuilder app)
    {
        var games = app.MapGroup("/games");

        games.MapGet("/", GetAllGames);
        games.MapGet("/{id}", GetGame);
        games
            .MapPost("/", CreateGame)
            .RequireAuthorization(p => p.RequireRole("Admin").RequireRole("Manager"));
        games
            .MapPut("/{id}", UpdateGame)
            .RequireAuthorization(p => p.RequireRole("Admin").RequireRole("Manager"));
        games.MapDelete("/{id}", DeleteGame).RequireAuthorization(p => p.RequireRole("Admin"));
    }

    private static async Task<IResult> GetAllGames(OtoMeMoDb db)
    {
        return TypedResults.Ok(await db.Games.ToListAsync());
    }

    private static async Task<IResult> GetGame(int id, OtoMeMoDb db)
    {
        return await db.Games.FindAsync(id) is Game game
            ? TypedResults.Ok(game)
            : TypedResults.NotFound();
    }

    private static async Task<IResult> CreateGame(Game game, OtoMeMoDb db)
    {
        if (!Enum.IsDefined(game.Category))
            return TypedResults.BadRequest("Invalid category.");

        game.Id = 0; // Let EF Core generate a new ID

        db.Games.Add(game);
        await db.SaveChangesAsync();

        return TypedResults.Created($"/games/{game.Id}", game);
    }

    private static async Task<IResult> UpdateGame(int id, Game inputGame, OtoMeMoDb db)
    {
        if (!Enum.IsDefined(inputGame.Category))
            return TypedResults.BadRequest("Invalid category.");

        var game = await db.Games.FindAsync(id);
        if (game is null)
            return TypedResults.NotFound();

        game.Title = inputGame.Title;
        game.OriginalTitle = inputGame.OriginalTitle;
        game.RomanizedTitle = inputGame.RomanizedTitle;
        game.Description = inputGame.Description;
        game.CoverUrl = inputGame.CoverUrl;
        game.Category = inputGame.Category;

        await db.SaveChangesAsync();
        return TypedResults.NoContent();
    }

    private static async Task<IResult> DeleteGame(int id, OtoMeMoDb db)
    {
        if (await db.Games.FindAsync(id) is not Game game)
            return TypedResults.NotFound();

        db.Games.Remove(game);
        await db.SaveChangesAsync();
        return TypedResults.Ok(game);
    }
}
