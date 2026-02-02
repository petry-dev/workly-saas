export interface Board {
    id: string;
    title: string;
    description?: string;
    createdAt?: string;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    status: 'To Do' | 'Doing' | 'Done';
    boardId: string;
    urgency?: 'Low' | 'Medium' | 'High' | 'Critical';
    estimatedHours?: number;
}
