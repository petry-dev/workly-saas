using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Workly.Auth.API.Domain;
using Microsoft.IdentityModel.Tokens;

namespace Workly.Auth.API.Infrastructure.Auth;

public class TokenService
{
    private readonly IConfiguration _configuration;

    public TokenService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public string GenerateToken(User user)
    {
        var settings = _configuration.GetSection("JwtSettings");
        var key = Encoding.ASCII.GetBytes(settings["SecretKey"]!);

        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role),
            // Embeds tenant identifier into the JWT for multitenancy resolution
            new Claim("tenantid", user.TenantId.ToString())
        };

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddHours(8), // Token expiration time
            Issuer = settings["Issuer"],
            Audience = settings["Audience"],
            SigningCredentials = new SigningCredentials(
                new SymmetricSecurityKey(key),
                SecurityAlgorithms.HmacSha256Signature)
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
    }
}
