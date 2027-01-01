import { useEffect, useRef, useState } from "react";
import { ApiClay, ApiClayError, validateAppId } from "@apiclay/web";

const SAMPLE_APP_ID = "app_YOUR_WEB_APP_ID"; // the value in .env.example
const INITIAL_APP_ID = import.meta.env.VITE_APICLAY_APP_ID || "";
const INITIAL_ROUTE = import.meta.env.VITE_APICLAY_ROUTE || "vendor/search";

function friendlyError(err) {
  if (err instanceof ApiClayError) {
    if (err.code === "INSUFFICIENT_BALANCE") {
      return "Service temporarily unavailable. The app owner needs to add ApiClay credits.";
    }
    if (err.code === "RATE_LIMIT_REACHED") {
      return err.retryAfter > 0
        ? `Too many requests. Try again in ${err.retryAfter}s.`
        : "Too many requests. Try again shortly.";
    }
    if (err.code === "ORIGIN_NOT_ALLOWED") {
      return "Add this site's exact https:// address in https://apiclay.com/dashboard/client-apps.";
    }
    if (err.code === "APP_PAUSED") {
      return "This Client App is currently paused by its owner.";
    }
    return `${err.code}: ${err.message}`;
  }
  return err instanceof Error ? err.message : String(err);
}

export default function App() {
  const [appId, setAppId] = useState(INITIAL_APP_ID);
  const [route, setRoute] = useState(INITIAL_ROUTE);
  const [query, setQuery] = useState("paneer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [output, setOutput] = useState("");
  const startedAppIdRef = useRef("");

  useEffect(() => {
    if (!appId || appId.trim() === SAMPLE_APP_ID) return;
    try {
      const cleanId = validateAppId(appId);
      ApiClay.start({
        appId: cleanId,
        appVersion: "1.0.0",
        storage: "session",
      });
      startedAppIdRef.current = cleanId;
    } catch {
      startedAppIdRef.current = "";
    }
    return () => {
      startedAppIdRef.current = "";
      ApiClay.stop();
    };
  }, [appId]);

  async function onSearch(ev) {
    ev.preventDefault();
    setError("");
    setOutput("");
    if (!appId.trim() || appId.trim() === SAMPLE_APP_ID) {
      setError("Paste your App ID. You can copy it from https://apiclay.com/dashboard/client-apps.");
      return;
    }
    try {
      const cleanId = validateAppId(appId);
      if (startedAppIdRef.current !== cleanId) {
        ApiClay.start({
          appId: cleanId,
          appVersion: "1.0.0",
          storage: "session",
        });
        startedAppIdRef.current = cleanId;
      }
      setLoading(true);
      const data = await ApiClay.call(route, { q: query });
      setOutput(typeof data === "string" ? data : JSON.stringify(data, null, 2));
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "40px auto",
        padding: "0 20px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <h1>ApiClay + Lovable Starter</h1>
      <p style={{ color: "#475569" }}>
        Direct browser calls via <code>@apiclay/web</code> with a public App ID - no backend server
        and no secret API keys in client code.
      </p>

      <form
        onSubmit={onSearch}
        style={{
          display: "grid",
          gap: 12,
          padding: 18,
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          background: "#fff",
        }}
      >
        <label>
          <div style={{ fontWeight: 600, fontSize: 13 }}>Public App ID (app_...)</div>
          <input
            value={appId}
            onChange={(e) => setAppId(e.target.value)}
            placeholder={SAMPLE_APP_ID}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </label>

        <label>
          <div style={{ fontWeight: 600, fontSize: 13 }}>Route (vendor/path)</div>
          <input
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            placeholder="vendor/search"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </label>

        <label>
          <div style={{ fontWeight: 600, fontSize: 13 }}>Search Query (q)</div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="paneer"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
            Example parameter passed as {"{ q }"}; edit src/App.jsx for routes expecting other parameters.
          </div>
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 14px",
            borderRadius: 8,
            border: "none",
            background: "#1d4ed8",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {loading ? "Loading..." : "Run ApiClay Call"}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          style={{
            marginTop: 14,
            padding: 12,
            borderRadius: 8,
            background: "#fef2f2",
            color: "#991b1b",
          }}
        >
          {error}
        </div>
      )}

      {output && (
        <pre
          style={{
            marginTop: 14,
            padding: 14,
            borderRadius: 8,
            background: "#0f172a",
            color: "#e2e8f0",
            overflowX: "auto",
            fontSize: 12,
          }}
        >
          {output}
        </pre>
      )}
    </main>
  );
}
