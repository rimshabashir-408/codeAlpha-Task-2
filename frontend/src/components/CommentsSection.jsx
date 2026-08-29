import { useEffect, useState } from "react";

import {
    getComments,
    updateComment,
    deleteComment,
} from "../services/commentService";

import CommentForm from "./CommentForm";
import socket from "../services/socket";


function CommentsSection({
    taskId,
    currentUserId,
}) {

    const [comments, setComments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [editingCommentId, setEditingCommentId] =
        useState(null);

    const [editingText, setEditingText] =
        useState("");

    const [actionLoading, setActionLoading] =
        useState(false);


    // ==================================================
    // Normalize ID
    // ==================================================

    const normalizeId = (id) => {

        if (!id) {
            return "";
        }

        if (typeof id === "object") {

            return (
                id._id?.toString() ||
                id.id?.toString() ||
                ""
            );

        }

        return id.toString();

    };


    // ==================================================
    // Validate Task ID
    // ==================================================

    const isValidTaskId =
        typeof taskId === "string" &&
        /^[0-9a-fA-F]{24}$/.test(taskId);


    // ==================================================
    // Fetch Comments
    // ==================================================

    useEffect(() => {

        let mounted = true;


        const fetchComments = async () => {

            // ------------------------------------------
            // Task ID missing
            // ------------------------------------------

            if (!taskId) {

                setComments([]);

                setLoading(false);

                setError(
                    "Task ID is missing."
                );

                return;

            }


            // ------------------------------------------
            // Invalid MongoDB ObjectId
            // ------------------------------------------

            if (!isValidTaskId) {

                console.error(
                    "Invalid taskId:",
                    taskId
                );

                setComments([]);

                setLoading(false);

                setError(
                    "Invalid task ID."
                );

                return;

            }


            try {

                setLoading(true);

                setError("");

                // Clear previous task comments
                setComments([]);

                const data =
                    await getComments(taskId);


                if (!mounted) {
                    return;
                }


                setComments(
                    Array.isArray(data?.comments)
                        ? data.comments
                        : []
                );


            } catch (error) {

                console.error(
                    "Get comments error:",
                    error
                );


                if (!mounted) {
                    return;
                }


                const message =
                    error?.response?.data?.message ||
                    error?.message ||
                    "Failed to load comments.";


                setComments([]);


                if (
                    message
                        .toLowerCase()
                        .includes("task not found")
                ) {

                    setError(
                        "This task does not exist or has been deleted."
                    );

                } else {

                    setError(message);

                }


            } finally {

                if (mounted) {

                    setLoading(false);

                }

            }

        };


        fetchComments();


        return () => {

            mounted = false;

        };

    }, [taskId, isValidTaskId]);


    // ==================================================
    // Real-Time Comments
    // ==================================================

    useEffect(() => {

        if (!taskId) {
            return;
        }


        const currentTaskId =
            normalizeId(taskId);


        // ==================================================
        // Comment Created
        // ==================================================

        const handleCommentCreated = (data) => {

            if (!data) {
                return;
            }


            const {
                comment,
                taskId: eventTaskId,
            } = data;


            if (!comment) {
                return;
            }


            if (
                normalizeId(eventTaskId) !==
                currentTaskId
            ) {

                return;

            }


            setComments(
                (previousComments) => {

                    const exists =
                        previousComments.some(
                            (item) =>
                                normalizeId(
                                    item._id
                                ) ===
                                normalizeId(
                                    comment._id
                                )
                        );


                    if (exists) {

                        return previousComments;

                    }


                    return [
                        ...previousComments,
                        comment,
                    ];

                }
            );

        };


        // ==================================================
        // Comment Updated
        // ==================================================

        const handleCommentUpdated = (data) => {

            if (!data) {
                return;
            }


            const {
                comment,
                taskId: eventTaskId,
            } = data;


            if (!comment) {
                return;
            }


            if (
                normalizeId(eventTaskId) !==
                currentTaskId
            ) {

                return;

            }


            setComments(
                (previousComments) =>
                    previousComments.map(
                        (item) =>
                            normalizeId(item._id) ===
                            normalizeId(comment._id)
                                ? comment
                                : item
                    )
            );

        };


        // ==================================================
        // Comment Deleted
        // ==================================================

        const handleCommentDeleted = (data) => {

            if (!data) {
                return;
            }


            const {
                commentId,
                taskId: eventTaskId,
            } = data;


            if (
                normalizeId(eventTaskId) !==
                currentTaskId
            ) {

                return;

            }


            setComments(
                (previousComments) =>
                    previousComments.filter(
                        (comment) =>
                            normalizeId(
                                comment._id
                            ) !==
                            normalizeId(
                                commentId
                            )
                    )
            );

        };


        // ==================================================
        // Register Socket Events
        // ==================================================

        socket.on(
            "comment-created",
            handleCommentCreated
        );

        socket.on(
            "comment-updated",
            handleCommentUpdated
        );

        socket.on(
            "comment-deleted",
            handleCommentDeleted
        );


        // ==================================================
        // Cleanup
        // ==================================================

        return () => {

            socket.off(
                "comment-created",
                handleCommentCreated
            );

            socket.off(
                "comment-updated",
                handleCommentUpdated
            );

            socket.off(
                "comment-deleted",
                handleCommentDeleted
            );

        };

    }, [taskId]);


    // ==================================================
    // Add Comment
    // ==================================================

    const handleCommentCreated = (newComment) => {

        if (!newComment?._id) {
            return;
        }


        setComments(
            (previousComments) => {

                const exists =
                    previousComments.some(
                        (comment) =>
                            normalizeId(
                                comment._id
                            ) ===
                            normalizeId(
                                newComment._id
                            )
                    );


                if (exists) {

                    return previousComments;

                }


                return [
                    ...previousComments,
                    newComment,
                ];

            }
        );

    };


    // ==================================================
    // Start Edit
    // ==================================================

    const handleEditStart = (comment) => {

        setEditingCommentId(
            comment._id
        );

        setEditingText(
            comment.text || ""
        );

        setError("");

    };


    // ==================================================
    // Cancel Edit
    // ==================================================

    const handleEditCancel = () => {

        setEditingCommentId(null);

        setEditingText("");

    };


    // ==================================================
    // Save Edit
    // ==================================================

    const handleEditSave = async (commentId) => {

        const text =
            editingText.trim();


        if (!text) {

            setError(
                "Comment cannot be empty."
            );

            return;

        }


        try {

            setActionLoading(true);

            setError("");


            const data =
                await updateComment(
                    commentId,
                    text
                );


            if (!data?.comment) {

                throw new Error(
                    "Updated comment was not returned by server."
                );

            }


            setComments(
                (previousComments) =>
                    previousComments.map(
                        (comment) =>
                            normalizeId(
                                comment._id
                            ) ===
                            normalizeId(
                                commentId
                            )
                                ? data.comment
                                : comment
                    )
            );


            setEditingCommentId(null);

            setEditingText("");


        } catch (error) {

            console.error(
                "Update comment error:",
                error
            );


            setError(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to update comment."
            );


        } finally {

            setActionLoading(false);

        }

    };


    // ==================================================
    // Delete Comment
    // ==================================================

    const handleDelete = async (commentId) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this comment?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setActionLoading(true);

            setError("");


            await deleteComment(
                commentId
            );


            setComments(
                (previousComments) =>
                    previousComments.filter(
                        (comment) =>
                            normalizeId(
                                comment._id
                            ) !==
                            normalizeId(
                                commentId
                            )
                    )
            );


            if (
                normalizeId(
                    editingCommentId
                ) ===
                normalizeId(
                    commentId
                )
            ) {

                setEditingCommentId(null);

                setEditingText("");

            }


        } catch (error) {

            console.error(
                "Delete comment error:",
                error
            );


            setError(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to delete comment."
            );


        } finally {

            setActionLoading(false);

        }

    };


    // ==================================================
    // Format Date
    // ==================================================

    const formatDate = (date) => {

        if (!date) {
            return "";
        }


        const parsedDate =
            new Date(date);


        if (
            Number.isNaN(
                parsedDate.getTime()
            )
        ) {

            return "";

        }


        return parsedDate.toLocaleString();

    };


    // ==================================================
    // Render
    // ==================================================

    return (

        <div
            className="mt-8 rounded-2xl border p-6 shadow-sm"
            style={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E2E8F0",
            }}
        >

            {/* Header */}

            <div className="flex items-center justify-between">

                <div>

                    <h2
                        className="text-xl font-bold"
                        style={{
                            color: "#172033",
                        }}
                    >
                        Comments
                    </h2>

                    <p
                        className="mt-1 text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        Discuss this task with your team.
                    </p>

                </div>


                <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                        backgroundColor: "#F1F5F9",
                        color: "#475569",
                    }}
                >
                    {comments.length}
                </span>

            </div>


            {/* Error */}

            {error && (

                <div
                    className="mt-4 rounded-lg border px-4 py-3 text-sm"
                    style={{
                        backgroundColor: "#FEF2F2",
                        borderColor: "#FECACA",
                        color: "#DC2626",
                    }}
                >
                    {error}
                </div>

            )}


            {/* Add Comment */}

            <div className="mt-6">

                <CommentForm
                    taskId={taskId}
                    onCommentCreated={
                        handleCommentCreated
                    }
                />

            </div>


            {/* Loading */}

            {loading ? (

                <div className="mt-6 text-center">

                    <p
                        className="text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        Loading comments...
                    </p>

                </div>

            ) : comments.length === 0 ? (

                <div
                    className="mt-6 rounded-xl border border-dashed p-8 text-center"
                    style={{
                        borderColor: "#CBD5E1",
                        backgroundColor: "#F8FAFC",
                    }}
                >

                    <p
                        className="text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        {error ||
                            "No comments yet."}
                    </p>

                </div>

            ) : (

                <div className="mt-6 space-y-4">

                    {comments.map((comment) => {

                        const authorId =
                            comment.author?._id ||
                            comment.author;


                        const isOwner =
                            normalizeId(
                                authorId
                            ) ===
                            normalizeId(
                                currentUserId
                            );


                        return (

                            <div
                                key={comment._id}
                                className="rounded-xl border p-4"
                                style={{
                                    backgroundColor:
                                        "#F8FAFC",
                                    borderColor:
                                        "#E2E8F0",
                                }}
                            >

                                {/* Comment Header */}

                                <div className="flex items-start justify-between gap-4">

                                    <div className="flex items-center gap-3">

                                        <div
                                            className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold"
                                            style={{
                                                backgroundColor:
                                                    "#DBEAFE",
                                                color:
                                                    "#1D4ED8",
                                            }}
                                        >
                                            {comment.author?.name
                                                ?.charAt(0)
                                                ?.toUpperCase() ||
                                                "U"}
                                        </div>


                                        <div>

                                            <p
                                                className="text-sm font-semibold"
                                                style={{
                                                    color:
                                                        "#172033",
                                                }}
                                            >
                                                {comment.author?.name ||
                                                    comment.author?.email ||
                                                    "Unknown User"}
                                            </p>


                                            <p
                                                className="mt-1 text-xs"
                                                style={{
                                                    color:
                                                        "#94A3B8",
                                                }}
                                            >
                                                {formatDate(
                                                    comment.createdAt
                                                )}
                                            </p>

                                        </div>

                                    </div>


                                    {/* Actions */}

                                    {isOwner && (

                                        <div className="flex gap-2">

                                            <button
                                                type="button"
                                                disabled={
                                                    actionLoading
                                                }
                                                onClick={() =>
                                                    handleEditStart(
                                                        comment
                                                    )
                                                }
                                                className="rounded-lg px-3 py-1.5 text-xs font-medium"
                                                style={{
                                                    backgroundColor:
                                                        "#EFF6FF",
                                                    color:
                                                        "#2563EB",
                                                }}
                                            >
                                                Edit
                                            </button>


                                            <button
                                                type="button"
                                                disabled={
                                                    actionLoading
                                                }
                                                onClick={() =>
                                                    handleDelete(
                                                        comment._id
                                                    )
                                                }
                                                className="rounded-lg px-3 py-1.5 text-xs font-medium"
                                                style={{
                                                    backgroundColor:
                                                        "#FEF2F2",
                                                    color:
                                                        "#DC2626",
                                                }}
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    )}

                                </div>


                                {/* Edit */}

                                {normalizeId(
                                    editingCommentId
                                ) ===
                                normalizeId(
                                    comment._id
                                ) ? (

                                    <div className="mt-4">

                                        <textarea
                                            value={
                                                editingText
                                            }
                                            onChange={(e) =>
                                                setEditingText(
                                                    e.target.value
                                                )
                                            }
                                            rows={3}
                                            disabled={
                                                actionLoading
                                            }
                                            className="w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none"
                                            style={{
                                                borderColor:
                                                    "#CBD5E1",
                                                color:
                                                    "#172033",
                                                backgroundColor:
                                                    "#FFFFFF",
                                            }}
                                        />


                                        <div className="mt-3 flex justify-end gap-2">

                                            <button
                                                type="button"
                                                disabled={
                                                    actionLoading
                                                }
                                                onClick={
                                                    handleEditCancel
                                                }
                                                className="rounded-lg border px-4 py-2 text-sm font-medium"
                                                style={{
                                                    backgroundColor:
                                                        "#FFFFFF",
                                                    borderColor:
                                                        "#CBD5E1",
                                                    color:
                                                        "#172033",
                                                }}
                                            >
                                                Cancel
                                            </button>


                                            <button
                                                type="button"
                                                disabled={
                                                    actionLoading ||
                                                    !editingText.trim()
                                                }
                                                onClick={() =>
                                                    handleEditSave(
                                                        comment._id
                                                    )
                                                }
                                                className="rounded-lg px-4 py-2 text-sm font-semibold text-white"
                                                style={{
                                                    backgroundColor:
                                                        "#2563EB",
                                                }}
                                            >
                                                {actionLoading
                                                    ? "Saving..."
                                                    : "Save"}
                                            </button>

                                        </div>

                                    </div>

                                ) : (

                                    <p
                                        className="mt-4 whitespace-pre-wrap text-sm leading-relaxed"
                                        style={{
                                            color: "#475569",
                                        }}
                                    >
                                        {comment.text}
                                    </p>

                                )}

                            </div>

                        );

                    })}

                </div>

            )}

        </div>

    );

}


export default CommentsSection;