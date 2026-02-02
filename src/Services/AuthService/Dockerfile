# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copies project files
# Note: Since the build context is already 'src', do not prefix paths with 'src/'
COPY ["Services/AuthService/Workly.Auth.API.csproj", "Services/AuthService/"]
COPY ["BuildingBlocks/Core/Workly.Core.csproj", "BuildingBlocks/Core/"]

# Restores dependencies
RUN dotnet restore "Services/AuthService/Workly.Auth.API.csproj"

# Copies entire source code
COPY . .

# Build and publish artifacts
WORKDIR "/src/Services/AuthService"
RUN dotnet build "Workly.Auth.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "Workly.Auth.API.csproj" -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
EXPOSE 8080
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Workly.Auth.API.dll"]
