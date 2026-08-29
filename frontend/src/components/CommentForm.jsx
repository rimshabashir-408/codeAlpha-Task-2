import { useState } from "react";

import { createComment } from "../services/commentService";


function CommentForm({
    taskId,
    onCommentCreated,
}) {

    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    // ========================================
    // Submit Comment
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (!text.trim()) {

            setError("Comment cannot be empty.");

            return;
        }


        try {

            setLoading(true);

            const data = await createComment(
                taskId,
                text.trim()
            );


            if (onCommentCreated) {

                onCommentCreated(data.comment);

            }


            setText("");

        } catch (error) {

            console.error(
                "Create comment error:",
                error
            );

            setError(
                error.message ||
                "Failed to create comment."
            );

        } finally {

            setLoading(false);

        }
    };


    return (

        <div
            className="rounded-xl border p-5"
            style={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E2E8F0",
            }}
        >

            {/* ========================================
                Heading
            ======================================== */}

            <h3
                className="text-base font-semibold"
                style={{
                    color: "#172033",
                }}
            >
                Add Comment
            </h3>


            {/* ========================================
                Error
            ======================================== */}

            {error && (

                <div
                    className="mt-3 rounded-lg border px-3 py-2 text-sm"
                    style={{
                        backgroundColor: "#FEF2F2",
                        borderColor: "#FECACA",
                        color: "#DC2626",
                    }}
                >
                    {error}
                </div>

            )}


            {/* ========================================
                Form
            ======================================== */}

            <form
                onSubmit={handleSubmit}
                className="mt-4"
            >

                <textarea
                    value={text}
                    onChange={(e) =>
                        setText(e.target.value)
                    }
                    placeholder="Write a comment..."
                    rows="4"
                    disabled={loading}
                    className="w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none"
                    style={{
                        borderColor: "#CBD5E1",
                        color: "#172033",
                        backgroundColor: "#FFFFFF",
                    }}
                />


                <div className="mt-3 flex justify-end">

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
                        style={{
                            backgroundColor: "#2563EB",
                        }}
                    >
                        {loading
                            ? "Posting..."
                            : "Post Comment"}
                    </button>

                </div>

            </form>

        </div>
    );
}


export default CommentForm;