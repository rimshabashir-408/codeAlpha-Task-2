const API_URL = "http://localhost:5000/api";


// ==================================================
// Get Authentication Token
// ==================================================

const getToken = () => {
    return localStorage.getItem("token");
};


// ==================================================
// Common Headers
// ==================================================

const getAuthHeaders = () => {

    const token = getToken();

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };
};


// ==================================================
// Get All Tasks of Project
// GET /api/projects/:projectId/tasks
// ==================================================

export const getTasks = async (projectId) => {

    const response = await fetch(
        `${API_URL}/projects/${projectId}/tasks`,
        {
            method: "GET",
            headers: getAuthHeaders(),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to fetch tasks"
        );
    }

    return data;
};


// ==================================================
// Create Task
// POST /api/projects/:projectId/tasks
// ==================================================

export const createTask = async (
    projectId,
    taskData
) => {

    const response = await fetch(
        `${API_URL}/projects/${projectId}/tasks`,
        {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to create task"
        );
    }

    return data;
};


// ==================================================
// Get Single Task
// GET /api/tasks/:id
// ==================================================

export const getTaskById = async (taskId) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "GET",
            headers: getAuthHeaders(),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to fetch task"
        );
    }

    return data;
};


// ==================================================
// Update Task
// PUT /api/tasks/:id
// ==================================================

export const updateTask = async (
    taskId,
    taskData
) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to update task"
        );
    }

    return data;
};


// ==================================================
// Delete Task
// DELETE /api/tasks/:id
// ==================================================

export const deleteTask = async (taskId) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "DELETE",
            headers: getAuthHeaders(),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to delete task"
        );
    }

    return data;
};


// ==================================================
// Assign Task to Project Member
// PUT /api/tasks/:id
// ==================================================

export const assignTask = async (
    taskId,
    userId
) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                assignee: userId,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to assign task"
        );
    }

    return data;
};


// ==================================================
// Change Task Assignee
// PUT /api/tasks/:id
// ==================================================

export const changeTaskAssignee = async (
    taskId,
    userId
) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                assignee: userId,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to change task assignee"
        );
    }

    return data;
};


// ==================================================
// Remove Task Assignee
// PUT /api/tasks/:id
// ==================================================

export const removeTaskAssignee = async (taskId) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                assignee: null,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to remove task assignee"
        );
    }

    return data;
};


// ==================================================
// Update Task Status
// PUT /api/tasks/:id
// ==================================================

export const updateTaskStatus = async (
    taskId,
    status
) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                status,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to update task status"
        );
    }

    return data;
};


// ==================================================
// Get My Tasks
// GET /api/tasks/my-tasks
// ==================================================

export const getMyTasks = async () => {

    const response = await fetch(
        `${API_URL}/tasks/my-tasks`,
        {
            method: "GET",
            headers: getAuthHeaders(),
        }
    );

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.message ||
            "Failed to fetch my tasks"
        );

    }

    return data;
};