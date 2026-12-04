
export default function Loading() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "42px",
          height: "42px",
          border: "4px solid #ddd",
          borderTop: "4px solid #2563eb",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      <h2>Loading ShipYard...</h2>

      <p>Please wait while we prepare your products.</p>

      <style>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  );
}
