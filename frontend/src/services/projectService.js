const API_URL = "http://localhost:5000/api/projects";


// ========================================
// Get Authentication Token
// ========================================

const getToken = () => {
    return localStorage.getItem("token");
};


// ========================================
// Get All Projects
// GET /api/projects
// ========================================

export const getProjects = async () => {

    const token = getToken();

    const response = await fetch(API_URL, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to fetch projects"
        );
    }

    return data;
};


// ========================================
// Create Project
// POST /api/projects
// ========================================

export const createProject = async (projectData) => {

    const token = getToken();

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(projectData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to create project"
        );
    }

    return data;
};


// ========================================
// Get Single Project
// GET /api/projects/:id
// ========================================

export const getProjectById = async (projectId) => {

    const token = getToken();

    const response = await fetch(
        `${API_URL}/${projectId}`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to fetch project"
        );
    }

    return data;
};


// ========================================
// Update Project
// PUT /api/projects/:id
// ========================================

export const updateProject = async (
    projectId,
    projectData
) => {

    const token = getToken();

    const response = await fetch(
        `${API_URL}/${projectId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(projectData),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to update project"
        );
    }

    return data;
};


// ========================================
// Delete Project
// DELETE /api/projects/:id
// ========================================

export const deleteProject = async (projectId) => {

    const token = getToken();

    const response = await fetch(
        `${API_URL}/${projectId}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to delete project"
        );
    }

    return data;
};

// ========================================
// Add Project Member
// POST /api/projects/:id/members
// ========================================

export const addProjectMember = async (
    projectId,
    userId
) => {

    const token = getToken();

    const response = await fetch(
        `${API_URL}/${projectId}/members`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                userId,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to add project member"
        );
    }

    return data;
};


// ========================================
// Remove Project Member
// DELETE /api/projects/:id/members
// ========================================

export const removeProjectMember = async (
    projectId,
    userId
) => {

    const token = getToken();

    const response = await fetch(
        `${API_URL}/${projectId}/members`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                userId,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to remove project member"
        );
    }

    return data;
};