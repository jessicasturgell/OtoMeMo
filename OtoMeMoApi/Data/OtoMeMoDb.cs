using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

class OtoMeMoDb : IdentityDbContext<User, IdentityRole<int>, int>
{
    public OtoMeMoDb(DbContextOptions<OtoMeMoDb> options)
        : base(options) { }

    public DbSet<Game> Games => Set<Game>();

    public DbSet<Playthrough> Playthroughs => Set<Playthrough>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Game>().Property(g => g.Category).HasConversion<string>();

        builder.Entity<User>(user =>
        {
            user.Property(u => u.DisplayName).HasColumnType("citext");
            user.HasIndex(u => u.DisplayName).IsUnique();
        });

        builder.Entity<Playthrough>(p =>
        {
            p.Property(x => x.Status).HasConversion<string>();
            p.HasIndex(x => new { x.UserId, x.GameId });

            p.HasOne(x => x.User)
                .WithMany()
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.Cascade);
            p.HasOne(x => x.Game)
                .WithMany()
                .HasForeignKey(x => x.GameId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
