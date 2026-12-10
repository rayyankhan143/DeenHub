import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { UserStateProvider } from "./state/userState.jsx";
import { AuthProvider } from "./state/auth.jsx";
import "./styles.css";
import "./polish.css";
import "./premium.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <UserStateProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </UserStateProvider>
    </BrowserRouter>
  </StrictMode>
);

// Install support (PWA): lets people add DeenHub to their home screen and open it offline.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
