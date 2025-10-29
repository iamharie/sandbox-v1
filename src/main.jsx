import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("sand-box")).render(
  // <StrictMode>
  <App />
  // </StrictMode>
);
