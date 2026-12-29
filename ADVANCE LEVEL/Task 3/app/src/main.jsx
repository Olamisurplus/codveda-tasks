import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

/* Base layers first: same cascade order the library entry point used to set up,
   so component CSS that follows still wins where it is meant to. */
import "./styles/tokens.css";
import "./styles/forms.css";

import App from "./App.jsx";
import "./index.css";
/* Motion layer: registers ScrollTrigger once and loads the few CSS rules GSAP
   cannot express (nav underline). Everything else is created per component. */
import "./motion/index.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
