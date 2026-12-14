
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import "./index.css";
import App from "./App.jsx";
import keycloak from "./keycloak.js";

function Root() {
  const [authenticated, setAuthenticated] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    keycloak
      .init({
        onLoad: "check-sso",
        pkceMethod: "S256",
        checkLoginIframe: false,
      })
      .then((auth) => {
        setAuthenticated(auth);
        setInitialized(true);
        console.log("Authentication status:", auth);
      })
      .catch((error) => {
        console.error("Keycloak initialization failed:", error);
        setInitialized(true);
      });
  }, []);

  if (!initialized) {
    return <p>Loading...</p>;
  }

  return (
    <App
      authenticated={authenticated}
      setAuthenticated={setAuthenticated}
    />
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
