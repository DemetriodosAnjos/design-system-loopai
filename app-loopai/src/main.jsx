import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

if (process.env.NODE_ENV === "development") {
  import("./mocks/browser").then(({ worker }) => worker.start());
}
