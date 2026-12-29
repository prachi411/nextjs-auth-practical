
"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function Error({
  error,
  retry,
}: ErrorProps) {
  return (
    <div>
      <h2>Something went wrong!</h2>

      <p>{error.message}</p>

      <button onClick={() => retry()}>
        Try Again
      </button>
    </div>
  );
}
