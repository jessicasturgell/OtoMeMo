using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddDbContext<OtoMeMoDb>(opt =>
    opt.UseNpgsql(builder.Configuration.GetConnectionString("Default"))
);
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});
builder.Services.AddOpenApi();
builder.Services.AddAuthorization();
builder
    .Services.AddIdentityApiEndpoints<User>()
    .AddRoles<IdentityRole<int>>()
    .AddEntityFrameworkStores<OtoMeMoDb>();
builder.Services.AddCors(o =>
    o.AddDefaultPolicy(p =>
        p.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod().AllowCredentials()
    )
);
var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var roles = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<int>>>();
    var users = scope.ServiceProvider.GetRequiredService<UserManager<User>>();

    if (!await roles.RoleExistsAsync("Admin"))
        await roles.CreateAsync(new IdentityRole<int>("Admin"));

    var email = app.Configuration["Admin:Email"];
    if (
        email is not null
        && await users.FindByEmailAsync(email) is User admin
        && !await users.IsInRoleAsync(admin, "Admin")
    )
    {
        await users.AddToRoleAsync(admin, "Admin");
    }
}

app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapGroup("/auth").MapIdentityApi<User>();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.MapGameEndpoints();
app.MapAccountEndpoints();
app.MapPlaythroughEndpoints();

app.Run();