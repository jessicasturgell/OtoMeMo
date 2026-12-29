using Microsoft.EntityFrameworkCore;

class OtoMeMoDb : DbContext
{
    public OtoMeMoDb(DbContextOptions<OtoMeMoDb> options)
        : base(options) { }

    public DbSet<Game> Games => Set<Game>();
}