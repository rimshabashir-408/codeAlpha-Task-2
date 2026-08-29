const API_URL = "http://localhost:5000/api";


// ==================================================
// Authentication Token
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
// Parse Response Safely
// ==================================================

const parseResponse = async (response) => {

    const contentType =
        response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {

        return await response.json();

    }

    const text = await response.text();

    throw new Error(
        `Server returned ${response.status} instead of JSON. ${text.slice(0, 120)}`
    );
};


// ==================================================
// Get Comments
// GET /api/tasks/:taskId/comments
// ==================================================

export const getComments = async (taskId) => {

    if (!taskId) {
        throw new Error("Task ID is missing.");
    }

    const response = await fetch(
        `${API_URL}/tasks/${taskId}/comments`,
        {
            method: "GET",
            headers: getAuthHeaders(),
        }
    );

    const data = await parseResponse(response);

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to fetch comments"
        );
    }

    return data;
};


// ==================================================
// Create Comment
// POST /api/tasks/:taskId/comments
// ==================================================

export const createComment = async (
    taskId,
    text
) => {

    const response = await fetch(
        `${API_URL}/tasks/${taskId}/comments`,
        {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                text,
            }),
        }
    );

    const data = await parseResponse(response);

    if (!response.ok) {

        throw new Error(
            data.message || "Failed to create comment"
        );

    }

    return data;
};


// ==================================================
// Get Single Comment
// GET /api/comments/:id
// ==================================================

export const getCommentById = async (
    commentId
) => {

    const response = await fetch(
        `${API_URL}/comments/${commentId}`,
        {
            method: "GET",
            headers: getAuthHeaders(),
        }
    );

    const data = await parseResponse(response);

    if (!response.ok) {

        throw new Error(
            data.message || "Failed to fetch comment"
        );

    }

    return data;
};


// ==================================================
// Update Comment
// PUT /api/comments/:id
// ==================================================

export const updateComment = async (
    commentId,
    text
) => {

    const response = await fetch(
        `${API_URL}/comments/${commentId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify({
                text,
            }),
        }
    );

    const data = await parseResponse(response);

    if (!response.ok) {

        throw new Error(
            data.message || "Failed to update comment"
        );

    }

    return data;
};


// ==================================================
// Delete Comment
// DELETE /api/comments/:id
// ==================================================

export const deleteComment = async (
    commentId
) => {

    const response = await fetch(
        `${API_URL}/comments/${commentId}`,
        {
            method: "DELETE",
            headers: getAuthHeaders(),
        }
    );

    const data = await parseResponse(response);

    if (!response.ok) {

        throw new Error(
            data.message || "Failed to delete comment"
        );

    }

    return data;
};