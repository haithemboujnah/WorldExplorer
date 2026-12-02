using System.IO;
using System.Linq;
using System.Threading.Tasks;
using System;
using Microsoft.AspNetCore.Mvc;
using WorldExplorer.API.Data;

namespace WorldExplorer.API.Controllers.Admin;

public class AdminUploadRequest
{
    public IFormFile File { get; set; } = null!;

    /// <summary>Sous-dossier : flags, collectibles, badges, content…</summary>
    public string? Folder { get; set; }
}

/// <summary>
/// A10 — Upload d'images (drapeaux, monuments, contenus éducatifs).
/// Les fichiers sont enregistrés dans wwwroot/uploads/... et servis par app.UseStaticFiles().
/// </summary>
[Route("api/admin/upload")]
public class AdminUploadController : AdminControllerBase
{
    private static readonly string[] AllowedExtensions = { ".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg" };
    private const long MaxBytes = 5 * 1024 * 1024; // 5 Mo

    private readonly IWebHostEnvironment _env;

    public AdminUploadController(ApplicationDbContext db, IWebHostEnvironment env) : base(db)
    {
        _env = env;
    }

    // POST /api/admin/upload   (multipart/form-data : file, folder)
    [HttpPost]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(MaxBytes)]
    public async Task<IActionResult> Upload([FromForm] AdminUploadRequest request)
    {
        var file = request.File;
        if (file == null || file.Length == 0)
            return BadRequest(new { message = "Aucun fichier reçu." });

        if (file.Length > MaxBytes)
            return BadRequest(new { message = "Fichier trop volumineux (max 5 Mo)." });

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!AllowedExtensions.Contains(ext))
            return BadRequest(new { message = "Format non autorisé (jpg, png, gif, webp, svg)." });

        // Nettoyage du nom de dossier (évite ../ etc.)
        var folder = new string((request.Folder ?? "content").Where(char.IsLetterOrDigit).ToArray()).ToLowerInvariant();
        if (string.IsNullOrEmpty(folder)) folder = "content";

        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var dir = Path.Combine(webRoot, "uploads", folder);
        Directory.CreateDirectory(dir);

        var fileName = $"{Guid.NewGuid():N}{ext}";
        var fullPath = Path.Combine(dir, fileName);

        await using (var stream = System.IO.File.Create(fullPath))
        {
            await file.CopyToAsync(stream);
        }

        var url = $"{Request.Scheme}://{Request.Host}/uploads/{folder}/{fileName}";
        return Ok(new { url });
    }
}