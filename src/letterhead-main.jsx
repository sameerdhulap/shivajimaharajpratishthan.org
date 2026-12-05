import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Letterhead from "./pages/Letterhead.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Letterhead />
  </StrictMode>
);
