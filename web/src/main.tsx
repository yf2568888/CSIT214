import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/global.css";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root container not found");
}

// Pick up the deployment base path from the <base href> tag the Go backend
// injects, so the SPA works the same when mounted at "/" or behind a
// reverse proxy on "/<some-path>/".
function resolveBasename(): string {
  const baseEl = document.querySelector("base");
  const href = baseEl?.getAttribute("href") ?? "/";
  try {
    const path = new URL(href, window.location.origin).pathname;
    return path === "/" ? "/" : path.replace(/\/$/, "");
  } catch {
    return "/";
  }
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter basename={resolveBasename()}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
