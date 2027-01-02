import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import App from "./App";
import GrowthLanding from "./GrowthLanding";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    {new URLSearchParams(window.location.search).get("view") === "privacy" ? <App /> : <GrowthLanding />}
  </StrictMode>
);
