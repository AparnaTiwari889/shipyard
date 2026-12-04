
"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ShipYard error:", error);
  }, [error]);

  return (
    <main className="container">
      <section className="error-state" role="alert">
        <h1>Oops! Something went wrong.</h1>

        <p>
          We could not load this page.
          Please try again.
        </p>

        <button
          className="retry-button"
          onClick={() => reset()}
        >
          Try Again
        </button>
      </section>
    </main>
  );
}
