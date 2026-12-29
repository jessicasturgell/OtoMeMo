using System.Security.Claims;
using Microsoft.AspNetCore.Identity;

public static class AccountEndpoints
{
    public static void MapAccountEndpoints(this IEndpointRouteBuilder app)
    {
        var account = app.MapGroup("/account").RequireAuthorization();

        account.MapGet("/me", (ClaimsPrincipal user) =>
            TypedResults.Ok(new { email = user.Identity?.Name, isAdmin = user.IsInRole("Admin") })
        );

        account.MapPost("/logout", async (SignInManager<User> signIn) =>
        {
            await signIn.SignOutAsync();
            return TypedResults.NoContent();
        });
    }
}
