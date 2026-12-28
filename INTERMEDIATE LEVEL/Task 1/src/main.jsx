import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import "./index.css";

/**
 * SkillBridge entry point.
 *
 * BrowserRouter → client-side routing (no full page reloads)
 * UserProvider  → shared learner state for every route
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <App />
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);
