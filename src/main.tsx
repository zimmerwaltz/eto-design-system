import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/main.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing #root element for the ETO Design System portal.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
