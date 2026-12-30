using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

public record DisplayNameRequest(string? DisplayName);

public record RegisterRequest(string? Email, string? Password, string? DisplayName);

public static class AccountEndpoints
{
    public static void MapAccountEndpoints(this IEndpointRouteBuilder app)
    {
        var account = app.MapGroup("/account").RequireAuthorization();

        account
            .MapPost("/register", async (RegisterRequest input, UserManager<User> users) =>
            {
                var email = input.Email?.Trim() ?? "";
                var name = input.DisplayName?.Trim() ?? "";

                if (!new EmailAddressAttribute().IsValid(email))
                    return RegisterError("Enter a valid email.");
                if (name.Length is < 1 or > 30)
                    return RegisterError("Display name must be 1 to 30 characters.");

                var user = new User
                {
                    UserName = email,
                    Email = email,
                    DisplayName = name,
                };

                try
                {
                    var result = await users.CreateAsync(user, input.Password ?? "");
                    return result.Succeeded
                        ? Results.NoContent()
                        : RegisterError(string.Join(" ", result.Errors.Select(e => e.Description)));
                }
                catch (DbUpdateException ex) when (IsDuplicate(ex))
                {
                    return RegisterError("That display name is taken.");
                }
            })
            .AllowAnonymous();

        account.MapGet("/me", async (ClaimsPrincipal principal, UserManager<User> users) =>
        {
            var user = await users.GetUserAsync(principal);
            if (user is null)
                return Results.Unauthorized();

            return Results.Ok(
                new
                {
                    email = user.Email,
                    displayName = user.DisplayName,
                    isAdmin = principal.IsInRole("Admin"),
                    isManager = principal.IsInRole("Manager"),
                }
            );
        });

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
                catch (DbUpdateException ex) when (IsDuplicate(ex))
                {
                    return Results.Conflict("That display name is taken.");
                }

                return Results.NoContent();
            }
        );
    }

    private static IResult RegisterError(string message) =>
        Results.ValidationProblem(new Dictionary<string, string[]> { ["register"] = [message] });

    private static bool IsDuplicate(DbUpdateException ex) =>
        ex.InnerException
            is Npgsql.PostgresException { SqlState: Npgsql.PostgresErrorCodes.UniqueViolation };
}
