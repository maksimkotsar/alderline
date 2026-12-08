import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter/wght-italic.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./styles.css";
import "./page-layout.css";
import "./motion.css";

const { pathname, search, hash } = window.location;
if (/^\/(airy|compact)\/?$/.test(pathname)) {
  window.history.replaceState(window.history.state, "", `/${search}${hash}`);
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
