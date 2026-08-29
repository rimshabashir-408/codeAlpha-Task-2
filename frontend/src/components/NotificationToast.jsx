function NotificationToast({ message }) {

    if (!message) {
        return null;
    }

    return (

        <div
            className="fixed right-6 top-6 z-50 w-80 rounded-xl border p-4 shadow-lg"
            style={{
                backgroundColor: "#FFFFFF",
                borderColor: "#DBEAFE",
            }}
        >

            <div className="flex items-start gap-3">

                <div
                    className="h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                        backgroundColor: "#DBEAFE",
                        color: "#1D4ED8",
                    }}
                >
                    !
                </div>

                <div>

                    <p
                        className="text-sm font-semibold"
                        style={{
                            color: "#172033",
                        }}
                    >
                        Real-Time Update
                    </p>

                    <p
                        className="mt-1 text-sm"
                        style={{
                            color: "#64748B",
                        }}
                    >
                        {message}
                    </p>

                </div>

            </div>

        </div>
    );
}

export default NotificationToast;