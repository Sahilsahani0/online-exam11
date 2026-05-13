using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using OnlineExam.API.Data;
using OnlineExam.API.DTOs;
using OnlineExam.API.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace OnlineExam.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    // ================= REGISTER =================
    [HttpPost("register")]
    public IActionResult Register(RegisterDto dto)
    {
        var existingUser = _context.Users
            .FirstOrDefault(x => x.Email == dto.Email);

        if (existingUser != null)
        {
            return BadRequest("Email already exists");
        }

        var user = new User
        {
            Id = Guid.NewGuid(),
            FullName = dto.FullName,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Role = "Student"
        };

        _context.Users.Add(user);

        _context.SaveChanges();

        return Ok(new
        {
            message = "User Registered Successfully"
        });
    }

    // ================= LOGIN =================
    [HttpPost("login")]
    public IActionResult Login(LoginDto dto)
    {
        var user = _context.Users
            .FirstOrDefault(x => x.Email == dto.Email);

        if (user == null)
        {
            return Unauthorized("User Not Found");
        }

        bool isPasswordValid =
            BCrypt.Net.BCrypt.Verify(
                dto.Password,
                user.PasswordHash);

        if (!isPasswordValid)
        {
            return Unauthorized("Invalid Password");
        }

        // ===== JWT TOKEN =====

        var tokenHandler =
            new JwtSecurityTokenHandler();

        var key = Encoding.UTF8.GetBytes(
            "THIS_IS_MY_SUPER_SECRET_KEY_12345");

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, user.FullName),

            new Claim(ClaimTypes.Email, user.Email),

            new Claim(ClaimTypes.Role, user.Role)
        };

        var tokenDescriptor =
            new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),

                Expires = DateTime.UtcNow.AddHours(5),

                SigningCredentials =
                    new SigningCredentials(
                        new SymmetricSecurityKey(key),
                        SecurityAlgorithms.HmacSha256Signature)
            };

        var token =
            tokenHandler.CreateToken(tokenDescriptor);

        var jwtToken =
            tokenHandler.WriteToken(token);

        return Ok(new
        {
            token = jwtToken,

            user = new
            {
                user.Id,
                user.FullName,
                user.Email,
                user.Role
            }
        });
    }
}