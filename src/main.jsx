
import { HelmetProvider } from "react-helmet-async";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { router } from "./Routes/Routes.jsx";
import Preloader from "./Components/Common/Preloader";

import "slick-carousel/slick/slick.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./assets/main.css";

// Preloader appears once per browser tab in production,
// except on the business-solution page.

const PRELOADER_KEY = "sbros_preloader_seen";

const shouldShowPreloader = () => {
  try {
    // Do not show preloader on business-solution page
    const currentPath = window.location.pathname.replace(/\/+$/, "");

    if (currentPath === "/business-solution") {
      return false;
    }

    // Show when ?preloader is added to the URL
    if (new URLSearchParams(window.location.search).has("preloader")) {
      return true;
    }

    // Show on every development reload
    if (import.meta.env.DEV) {
      return true;
    }

    return !sessionStorage.getItem(PRELOADER_KEY);
  } catch {
    return true;
  }
};

const markPreloaderSeen = () => {
  try {
    sessionStorage.setItem(PRELOADER_KEY, "1");
  } catch {
    // Ignore storage errors.
  }
};

const App = () => {
  const [loading, setLoading] = useState(shouldShowPreloader);

  const handleComplete = () => {
    markPreloaderSeen();
    setLoading(false);
  };

  return (
    <>
      {/* Website loads behind the preloader */}
      <RouterProvider router={router} />

      {/* Only the preloader disappears */}
      {loading && (
        <div className="preloader-overlay">
          <Preloader onComplete={handleComplete} />
        </div>
      )}
    </>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);
