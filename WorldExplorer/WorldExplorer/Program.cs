using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using WorldExplorer.API.Data;
using WorldExplorer.API.Entities;
using WorldExplorer.API.Services;

var builder = WebApplication.CreateBuilder(args);

// ============ 1. Base de données MySQL ============
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

// ============ 2. Identity ============
builder.Services
    .AddIdentityCore<User>(opt =>
    {
        opt.Password.RequireDigit = false;
        opt.Password.RequireLowercase = false;
        opt.Password.RequireUppercase = false;
        opt.Password.RequireNonAlphanumeric = false;
        opt.Password.RequiredLength = 6;
        opt.User.RequireUniqueEmail = true;
    })
    .AddRoles<Role>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddSignInManager()
    .AddDefaultTokenProviders();

// ============ 3. JWT ============
var jwt = builder.Configuration.GetSection("Jwt");
var key = Encoding.UTF8.GetBytes(jwt["Key"]!);

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(opt =>
    {
        opt.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwt["Issuer"],
            ValidAudience = jwt["Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(key),
            ClockSkew = TimeSpan.Zero
        };
    });

builder.Services.AddAuthorization();

// ============ 4. Services métier ============
builder.Services.AddScoped<ITokenService, TokenService>();

// ============ 5. CORS (React dev) ============
builder.Services.AddCors(opt =>
{
    opt.AddPolicy("ReactDev", p => p
        .WithOrigins("http://localhost:5173", "http://localhost:3000")
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials());
});

// ============ 6. Controllers + Swagger ============
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "World Explorer API", Version = "v1" });
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Entrez le JWT (sans 'Bearer ')"
    });
    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
            },
            Array.Empty<string>()
        }
    });
});

var app = builder.Build();

// ============ 7. Seed rôles + continents + pays ============
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var roleManager = services.GetRequiredService<RoleManager<Role>>();
    var userManager = services.GetRequiredService<UserManager<User>>();
    var db = services.GetRequiredService<ApplicationDbContext>();
    var config = services.GetRequiredService<IConfiguration>();

    // ===== 1. Rôles =====
    foreach (var roleName in new[] { "Enfant", "Administrateur" })
        if (!await roleManager.RoleExistsAsync(roleName))
            await roleManager.CreateAsync(new Role(roleName));

    // ===== 2. Continents =====
    if (!db.Continents.Any())
    {
        db.Continents.AddRange(
            new Continent { Name = "Afrique", Code = "AF" },
            new Continent { Name = "Europe", Code = "EU" },
            new Continent { Name = "Asie", Code = "AS" },
            new Continent { Name = "Amérique du Nord", Code = "NA" },
            new Continent { Name = "Amérique du Sud", Code = "SA" },
            new Continent { Name = "Océanie", Code = "OC" }
        );
        await db.SaveChangesAsync();
    }

    // ===== 3. Pays de démo =====
    if (!db.Countries.Any())
    {
        var europe = db.Continents.First(c => c.Code == "EU");
        var africa = db.Continents.First(c => c.Code == "AF");

        db.Countries.AddRange(
            new Country { Name = "France", Code = "FRA", Capital = "Paris", FlagUrl = "🇫🇷", Language = "Français", ContinentId = europe.Id, Latitude = 46.2, Longitude = 2.2 },
            new Country { Name = "Belgique", Code = "BEL", Capital = "Bruxelles", FlagUrl = "🇧🇪", Language = "Français", ContinentId = europe.Id, Latitude = 50.5, Longitude = 4.5 },
            new Country { Name = "Tunisie", Code = "TUN", Capital = "Tunis", FlagUrl = "🇹🇳", Language = "Arabe", ContinentId = africa.Id, Latitude = 33.9, Longitude = 9.5 },
            new Country { Name = "Maroc", Code = "MAR", Capital = "Rabat", FlagUrl = "🇲🇦", Language = "Arabe", ContinentId = africa.Id, Latitude = 31.8, Longitude = -7.1 },
            new Country { Name = "Algérie", Code = "DZA", Capital = "Alger", FlagUrl = "🇩🇿", Language = "Arabe", ContinentId = africa.Id, Latitude = 28.0, Longitude = 1.7 }
        );
        await db.SaveChangesAsync();
    }

    // ===== 4. 🔥 ADMIN PAR DÉFAUT =====
    var adminEmail = config["AdminSeed:Email"] ?? "admin@worldexplorer.com";
    var adminPassword = config["AdminSeed:Password"] ?? "admin123!";

    var adminUser = await userManager.FindByEmailAsync(adminEmail);
    if (adminUser == null)
    {
        adminUser = new User
        {
            UserName = adminEmail,
            Email = adminEmail,
            Name = "Administrateur",
            EmailConfirmed = true,
            Age = null,               // admin = pas d'âge
            AvatarUrl = "👨‍💼",
            OriginCountryId = null,   // pas de pays natal
            IsActive = true
        };

        var result = await userManager.CreateAsync(adminUser, adminPassword);
        if (!result.Succeeded)
        {
            var errors = string.Join(" | ", result.Errors.Select(e => e.Description));
            throw new Exception($"Échec création admin : {errors}");
        }

        await userManager.AddToRoleAsync(adminUser, "Administrateur");
        Console.WriteLine($"✅ Admin créé : {adminEmail} / {adminPassword}");
    }
}

// ============ 8. Pipeline ============
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("ReactDev");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();