using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System.Data;
using System.Diagnostics.Metrics;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Data;

public class ApplicationDbContext : IdentityDbContext<User, Role, int>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<Continent> Continents => Set<Continent>();
    public DbSet<Country> Countries => Set<Country>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // Renommage tables Identity pour cohérence
        builder.Entity<User>().ToTable("Users");
        builder.Entity<Role>().ToTable("Roles");

        builder.Entity<Country>()
            .HasOne(c => c.Continent)
            .WithMany(cn => cn.Countries)
            .HasForeignKey(c => c.ContinentId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<Country>()
            .HasIndex(c => c.Code).IsUnique();

        builder.Entity<User>()
            .HasOne(u => u.OriginCountry)
            .WithMany()
            .HasForeignKey(u => u.OriginCountryId)
            .OnDelete(DeleteBehavior.SetNull);
    }
}