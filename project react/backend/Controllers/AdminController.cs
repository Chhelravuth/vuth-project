using ClothingStore.Api.Data;
using ClothingStore.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ClothingStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AdminController(ApplicationDbContext dbContext, IConfiguration configuration) : ControllerBase
{
    [HttpPost("login")]
    public async Task<IActionResult> Login(AdminLoginRequest request)
    {
        var admin = await dbContext.Users.FirstOrDefaultAsync(u =>
            u.Username == request.Username && u.PasswordHash == request.Password && u.Role == "Admin");
        if (admin is null) return Unauthorized(new { message = "Invalid credentials" });

        var jwtSection = configuration.GetSection("Jwt");
        var key = jwtSection["Key"] ?? string.Empty;

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(
            [
                new Claim(ClaimTypes.NameIdentifier, admin.Id.ToString()),
                new Claim(ClaimTypes.Name, admin.Username),
                new Claim(ClaimTypes.Role, admin.Role)
            ]),
            Expires = DateTime.UtcNow.AddMinutes(double.Parse(jwtSection["ExpiresMinutes"] ?? "120")),
            Issuer = jwtSection["Issuer"],
            Audience = jwtSection["Audience"],
            SigningCredentials = new SigningCredentials(
                new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
                SecurityAlgorithms.HmacSha256Signature)
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var securityToken = tokenHandler.CreateToken(tokenDescriptor);

        return Ok(new
        {
            token = tokenHandler.WriteToken(securityToken),
            role = admin.Role,
        });
    }
}
