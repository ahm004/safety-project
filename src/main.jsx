import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { loadCatalogue } from "./data/api.js";
import "./styles.css";

// Clean addresses (/about, /product/u3pro). When the site sits in a sub-folder, build with
// VITE_BASE=/folder/ and the router follows it.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

// Fetch the live catalogue first (2.5 s at most, then the bundled data is used), then load the
// app, so every page starts with the same products the admin shows.
loadCatalogue().finally(async () => {
  const { default: App } = await import("./App.jsx");
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
});
