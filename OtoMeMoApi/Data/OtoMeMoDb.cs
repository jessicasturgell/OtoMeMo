using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

class OtoMeMoDb : IdentityDbContext<User, IdentityRole<int>, int>
{
    public OtoMeMoDb(DbContextOptions<OtoMeMoDb> options)
        : base(options) { }

    public DbSet<Game> Games => Set<Game>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Game>().Property(g => g.Category).HasConversion<string>();

        builder.Entity<User>(user =>
        {
            user.Property(u => u.DisplayName).HasColumnType("citext");
            user.HasIndex(u => u.DisplayName).IsUnique();
        });
    }
}
