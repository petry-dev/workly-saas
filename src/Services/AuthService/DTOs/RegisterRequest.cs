namespace Workly.Auth.API.DTOs;

public record RegisterRequest(
    string TenantName,
    string Name,
    string Email,
    string Password
);