import { createBrowserRouter } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Home</h1>
      <p>Try: <code>/runs</code></p>
    </div>
  );
}

function Runs() {
  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Runs</h1>
      <button
        onClick={async () => {
          const r = await fetch("/api/health");
          alert(JSON.stringify(await r.json(), null, 2));
        }}
      >
        Ping API
      </button>
    </div>
  );
}

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/runs", element: <Runs /> }
]);
