namespace Workly.Tasks.API.DTOs;

// Used for task creation and full updates
public record CreateTaskRequest(
    string Title, 
    string Description, 
    string Status, 
    Guid BoardId,
    string? Urgency = "Medium", 
    int? EstimatedHours = 0
);

// Used for partial status updates
public record UpdateTaskStatusRequest(string Status);
