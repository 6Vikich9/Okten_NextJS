"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void })
{
    return (
        <div>
            <h1>Cannot download the car</h1>
            <p className="error">{error.message}</p>
            <button className="btn" onClick={reset}>Try again</button>
        </div>
    );
}
