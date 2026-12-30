using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

public record DisplayNameRequest(string? DisplayName);

public static class AccountEndpoints
{
    public static void MapAccountEndpoints(this IEndpointRouteBuilder app)
    {
        var account = app.MapGroup("/account").RequireAuthorization();

        account.MapGet("/me", (ClaimsPrincipal user) =>
            TypedResults.Ok(
                new
                {
                    email = user.Identity?.Name,
                    isAdmin = user.IsInRole("Admin"),
                    isManager = user.IsInRole("Manager"),
                }
            )
        );

        account.MapPost("/logout", async (SignInManager<User> signIn) =>
        {
            await signIn.SignOutAsync();
            return TypedResults.NoContent();
        });

        account.MapPut(
            "/display-name",
            async (DisplayNameRequest input, ClaimsPrincipal principal, UserManager<User> users) =>
            {
                var user = await users.GetUserAsync(principal);
                if (user is null)
                    return Results.Unauthorized();

                var name = input.DisplayName?.Trim();
                if (name?.Length > 30)
                    return Results.BadRequest("Display name is too long.");

                user.DisplayName = string.IsNullOrEmpty(name) ? null : name;

                try
                {
                    var result = await users.UpdateAsync(user);
                    if (!result.Succeeded)
                        return Results.BadRequest(result.Errors);
                }
                catch (DbUpdateException ex)
                    when (ex.InnerException
                            is Npgsql.PostgresException
                            {
                                SqlState: Npgsql.PostgresErrorCodes.UniqueViolation
                            }
                    )
                {
                    return Results.Conflict("That display name is taken.");
                }

                return Results.NoContent();
            }
        );
    }
}
