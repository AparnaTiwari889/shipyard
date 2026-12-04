
export default function Loading() {
  return (
    <main className="container">
      <section
        className="loading-state"
        role="status"
        aria-live="polite"
      >
        <div
          className="loading-spinner"
          aria-hidden="true"
        />

        <h1>Loading ShipYard...</h1>

        <p>
          Please wait while we prepare your products.
        </p>
      </section>
    </main>
  );
}
