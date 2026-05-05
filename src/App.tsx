import { useCallback, useEffect, useState } from "react";

const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

type RandomResponse = {
  number: number;
};

type Status = "idle" | "loading" | "success" | "error";

export default function App() {
  const [number, setNumber] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const fetchNumber = useCallback(async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch(`${API_URL}/random`);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = (await response.json()) as RandomResponse;
      if (typeof data.number !== "number") {
        throw new Error("Unexpected response shape: 'number' field missing");
      }
      setNumber(data.number);
      setStatus("success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setErrorMessage(message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void fetchNumber();
  }, [fetchNumber]);

  return (
    <main className="page">
      <section className="card" aria-live="polite">
        <h1 className="title">Random number</h1>

        <div className="display" role="status">
          {status === "loading" && <span className="muted">Loading…</span>}
          {status === "error" && (
            <span className="error">Error: {errorMessage}</span>
          )}
          {status === "success" && number !== null && (
            <span className="number">{number}</span>
          )}
          {status === "idle" && <span className="muted">—</span>}
        </div>

        <button
          type="button"
          className="button"
          onClick={() => {
            void fetchNumber();
          }}
          disabled={status === "loading"}
        >
          {status === "loading" ? "Fetching…" : "Get new number"}
        </button>

        <p className="hint">
          API: <code>{API_URL}/random</code>
        </p>
      </section>
    </main>
  );
}
