using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Data;

public class ApplicationDbContext : IdentityDbContext<User, Role, int>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

    public DbSet<Continent> Continents => Set<Continent>();
    public DbSet<Country> Countries => Set<Country>();
    public DbSet<CollectibleItem> CollectibleItems => Set<CollectibleItem>();
    public DbSet<CountryNeighbor> CountryNeighbors => Set<CountryNeighbor>();  // ← AJOUTÉ
    public DbSet<Question> Questions => Set<Question>();
    public DbSet<UserCountryProgress> UserCountryProgress => Set<UserCountryProgress>();
    public DbSet<UserCollection> UserCollections => Set<UserCollection>();
    public DbSet<Badge> Badges => Set<Badge>();
    public DbSet<UserBadge> UserBadges => Set<UserBadge>();
    public DbSet<AvatarConfig> AvatarConfigs => Set<AvatarConfig>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<User>().ToTable("Users");
        builder.Entity<Role>().ToTable("Roles");

        // Relation Continent → Countries
        builder.Entity<Country>()
            .HasOne(c => c.Continent)
            .WithMany(cn => cn.Countries)
            .HasForeignKey(c => c.ContinentId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<Country>()
            .HasIndex(c => c.Code)
            .IsUnique();

        // Pays natal
        builder.Entity<User>()
            .HasOne(u => u.OriginCountry)
            .WithMany()
            .HasForeignKey(u => u.OriginCountryId)
            .OnDelete(DeleteBehavior.SetNull);

        // Collectibles
        builder.Entity<CollectibleItem>()
            .HasOne(ci => ci.Country)
            .WithMany(c => c.Collectibles)
            .HasForeignKey(ci => ci.CountryId)
            .OnDelete(DeleteBehavior.Cascade);

        // ==========================================
        // CountryNeighbors (relation many-to-many)
        // ==========================================
        builder.Entity<CountryNeighbor>(entity =>
        {
            entity.HasKey(cn => new { cn.CountryId, cn.NeighborId });

            entity.HasOne(cn => cn.Country)
                  .WithMany()
                  .HasForeignKey(cn => cn.CountryId)
                  .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(cn => cn.Neighbor)
                  .WithMany()
                  .HasForeignKey(cn => cn.NeighborId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        builder.Entity<Question>()
            .HasOne(q => q.Country)
            .WithMany()
            .HasForeignKey(q => q.CountryId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<UserCountryProgress>()
            .HasIndex(p => new { p.UserId, p.CountryId }).IsUnique();

        builder.Entity<UserCountryProgress>()
            .HasOne(p => p.User)
            .WithMany()
            .HasForeignKey(p => p.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<UserCountryProgress>()
            .HasOne(p => p.Country)
            .WithMany()
            .HasForeignKey(p => p.CountryId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<UserCollection>()
            .HasIndex(c => new { c.UserId, c.ItemId }).IsUnique();

        builder.Entity<UserCollection>()
            .HasOne(c => c.User)
            .WithMany()
            .HasForeignKey(c => c.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<UserCollection>()
            .HasOne(c => c.Item)
            .WithMany()
            .HasForeignKey(c => c.ItemId)
            .OnDelete(DeleteBehavior.Cascade);


        builder.Entity<UserBadge>()
            .HasIndex(ub => new { ub.UserId, ub.BadgeId }).IsUnique();

        builder.Entity<UserBadge>()
            .HasOne(ub => ub.User)
            .WithMany()
            .HasForeignKey(ub => ub.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<UserBadge>()
            .HasOne(ub => ub.Badge)
            .WithMany()
            .HasForeignKey(ub => ub.BadgeId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<Badge>()
            .HasIndex(b => b.Code).IsUnique();

        builder.Entity<AvatarConfig>()
            .HasIndex(a => a.UserId).IsUnique();

        builder.Entity<AvatarConfig>()
            .HasOne(a => a.User)
            .WithOne()
            .HasForeignKey<AvatarConfig>(a => a.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<User>()
            .HasOne(u => u.CurrentCountry)
            .WithMany()
            .HasForeignKey(u => u.CurrentCountryId)
            .OnDelete(DeleteBehavior.SetNull);
    }
}