const API_URL = "http://localhost:5000/api/users";


// ==================================================
// Get Authentication Token
// ==================================================

const getToken = () => {

    return localStorage.getItem("token");

};


// ==================================================
// Get Logged-in User Profile
// GET /api/users/profile
// ==================================================

export const getProfile = async () => {

    const token = getToken();


    const response = await fetch(
        `${API_URL}/profile`,
        {
            method: "GET",

            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );


    const contentType =
        response.headers.get(
            "content-type"
        ) || "";


    // ==============================================
    // Check JSON Response
    // ==============================================

    if (
        !contentType.includes(
            "application/json"
        )
    ) {

        const text =
            await response.text();

        throw new Error(
            `Server returned ${response.status}: ${text.slice(0, 200)}`
        );

    }


    const data =
        await response.json();


    if (!response.ok) {

        throw new Error(
            data.message ||
            "Failed to fetch profile"
        );

    }


    return data;

};


// ==================================================
// Upload Profile Image
// PUT /api/users/profile/image
// ==================================================

export const uploadProfileImage = async (
    file
) => {

    // ==============================================
    // Check File
    // ==============================================

    if (!file) {

        throw new Error(
            "Please select an image first."
        );

    }


    // ==============================================
    // Get Token
    // ==============================================

    const token =
        getToken();


    if (!token) {

        throw new Error(
            "Authentication token is missing. Please login again."
        );

    }


    // ==============================================
    // Create FormData
    // ==============================================

    const formData =
        new FormData();


    // IMPORTANT:
    // This name MUST match:
    // profileUpload.single("profileImage")

    formData.append(
        "profileImage",
        file
    );


    // ==============================================
    // Send Request
    // ==============================================

    const response = await fetch(
        `${API_URL}/profile/image`,
        {
            method: "PUT",

            headers: {
                // DO NOT add Content-Type here.
                // Browser automatically sets multipart/form-data
                // boundary for FormData.

                Authorization:
                    `Bearer ${token}`,
            },

            body: formData,
        }
    );


    // ==============================================
    // Check Response Type
    // ==============================================

    const contentType =
        response.headers.get(
            "content-type"
        ) || "";


    if (
        !contentType.includes(
            "application/json"
        )
    ) {

        const text =
            await response.text();

        throw new Error(
            `Server returned ${response.status}: ${text.slice(0, 200)}`
        );

    }


    // ==============================================
    // Parse JSON
    // ==============================================

    const data =
        await response.json();


    // ==============================================
    // Check Request
    // ==============================================

    if (!response.ok) {

        throw new Error(
            data.message ||
            "Failed to upload profile image"
        );

    }


    return data;

};


// ==================================================
// Remove Profile Image
// DELETE /api/users/profile/image
// ==================================================

export const removeProfileImage = async () => {

    // ==============================================
    // Get Token
    // ==============================================

    const token =
        getToken();


    if (!token) {

        throw new Error(
            "Authentication token is missing. Please login again."
        );

    }


    // ==============================================
    // Send Request
    // ==============================================

    const response = await fetch(
        `${API_URL}/profile/image`,
        {
            method: "DELETE",

            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );


    // ==============================================
    // Check Response Type
    // ==============================================

    const contentType =
        response.headers.get(
            "content-type"
        ) || "";


    if (
        !contentType.includes(
            "application/json"
        )
    ) {

        const text =
            await response.text();

        throw new Error(
            `Server returned ${response.status}: ${text.slice(0, 200)}`
        );

    }


    // ==============================================
    // Parse JSON
    // ==============================================

    const data =
        await response.json();


    // ==============================================
    // Check Request
    // ==============================================

    if (!response.ok) {

        throw new Error(
            data.message ||
            "Failed to remove profile image"
        );

    }


    return data;

};