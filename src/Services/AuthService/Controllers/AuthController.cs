using Workly.Auth.API.Domain;
using Workly.Auth.API.DTOs;
using Workly.Auth.API.Infrastructure.Auth;
using Workly.Auth.API.Infrastructure.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Workly.Auth.API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AuthDbContext _context;
    private readonly TokenService _tokenService;

    public AuthController(AuthDbContext context, TokenService tokenService)
    {
        _context = context;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        // Ignores tenant query filters to allow global authentication
        var user = await _context.Users
            .IgnoreQueryFilters()
            .Include(u => u.Tenant)
            .FirstOrDefaultAsync(u => u.Email == request.Email);

        if (user == null || user.PasswordHash != request.Password)
            return Unauthorized("Usuário ou senha inválidos");

        var token = _tokenService.GenerateToken(user);

        return Ok(new
        {
            Token = token,
            User = user.FullName,
            Tenant = user.Tenant?.Name
        });
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        // Validates tenant name uniqueness
        if (await _context.Tenants.AnyAsync(t => t.Name == request.TenantName))
            return BadRequest("Já existe uma empresa com este nome.");

        // Validates email uniqueness across tenants
        if (await _context.Users.IgnoreQueryFilters().AnyAsync(u => u.Email == request.Email))
            return BadRequest("Este e-mail já está em uso.");

        // Creates tenant entity
        var tenant = new Tenant { Name = request.TenantName };
        _context.Tenants.Add(tenant);

        // Persists tenant to generate identifier
        await _context.SaveChangesAsync();

        // Creates admin user linked to tenant
        var user = new User
        {
            TenantId = tenant.Id,
            Email = request.Email,
            PasswordHash = request.Password, // Should be replaced with a secure hash in production
            FullName = request.Name,
            Role = "Admin"
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Conta criada com sucesso!" });
    }
}
