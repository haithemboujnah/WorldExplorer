using System.Linq;
using System;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WorldExplorer.API.Data;
using WorldExplorer.API.Entities;

namespace WorldExplorer.API.Controllers.Admin;

/// <summary>
/// Classe de base de tous les contrôleurs admin.
/// [Authorize(Roles = "Administrateur")] => seul un JWT contenant le rôle Administrateur passe (A01).
/// </summary>
[ApiController]
[Authorize(Roles = "Administrateur")]
public abstract class AdminControllerBase : ControllerBase
{
    protected readonly ApplicationDbContext Db;

    protected AdminControllerBase(ApplicationDbContext db) => Db = db;

    /// <summary>
    /// Tous les utilisateurs qui ne sont PAS administrateurs = les enfants.
    /// </summary>
    protected IQueryable<User> ChildrenQuery()
    {
        var adminIds =
            from ur in Db.UserRoles
            join r in Db.Roles on ur.RoleId equals r.Id
            where r.Name == "Administrateur"
            select ur.UserId;

        return Db.Users.Where(u => !adminIds.Contains(u.Id));
    }

    protected static int ClampPageSize(int pageSize) => Math.Clamp(pageSize, 1, 200);
}