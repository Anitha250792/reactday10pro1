// App.jsx
import React, { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  // Update document title whenever count changes
  useEffect(() => {
  if (count !== 0) {
    document.title = `Count: ${count}`;
  }
}, [count]);


  return (
    <div style={styles.app}>
      <div style={styles.card}>
        <h1 style={styles.h1}>Counter with Title Update</h1>
        <p>
          Current count: <strong>{count}</strong>
        </p>

        <div style={styles.controls}>
          <button
            onClick={() => setCount((c) => c - 1)}
            style={styles.button}
            aria-label="decrement"
          >
            -
          </button>
          <button
            onClick={() => setCount((c) => c + 1)}
            style={styles.button}
            aria-label="increment"
          >
            +
          </button>
          <button onClick={() => setCount(0)} style={styles.reset}>
            Reset
          </button>
        </div>

        <p style={styles.note}>
          Tip: look at the browser tab title — it shows the current count.
        </p>
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily:
      "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    background: "#f6f8fa",
    padding: "2rem",
  },
  card: {
    background: "white",
    padding: "1.5rem 2rem",
    borderRadius: "10px",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.08)",
    maxWidth: "520px",
    width: "100%",
    textAlign: "center",
  },
  h1: { margin: 0, marginBottom: "8px" },
  controls: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    marginTop: "12px",
  },
  button: {
    padding: "0.45rem 0.9rem",
    fontSize: "1.2rem",
    cursor: "pointer",
    borderRadius: "6px",
  },
  reset: {
    padding: "0.45rem 0.9rem",
    cursor: "pointer",
    borderRadius: "6px",
  },
  note: { marginTop: "12px", color: "#6b7280", fontSize: "0.9rem" },
};
