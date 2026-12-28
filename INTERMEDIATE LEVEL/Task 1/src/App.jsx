import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

/**
 * App shell: a persistent navbar and footer wrap the routed page content.
 *
 * The page wrapper is keyed by the current pathname, so React remounts it on
 * every navigation — that is what triggers the small fade/slide transition
 * defined in index.css (`.page` animation).
 */
export default function App() {
  const location = useLocation();

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <ScrollToTop />
      <Navbar />

      <main className="main" id="main">
        <div className="page" key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      <Footer />
    </div>
  );
}
