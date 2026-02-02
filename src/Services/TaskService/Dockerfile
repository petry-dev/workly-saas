# Build stage using .NET SDK 10.0
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copies project files
COPY ["Services/TaskService/Workly.Tasks.API.csproj", "Services/TaskService/"]
COPY ["BuildingBlocks/Core/Workly.Core.csproj", "BuildingBlocks/Core/"]

# Restores project dependencies
RUN dotnet restore "Services/TaskService/Workly.Tasks.API.csproj"

# Copies remaining source files
COPY . .

# Builds and publishes application
WORKDIR "/src/Services/TaskService"
RUN dotnet build "Workly.Tasks.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "Workly.Tasks.API.csproj" -c Release -o /app/publish

# Runtime stage using .NET ASP.NET runtime 10.0
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Workly.Tasks.API.dll"]
