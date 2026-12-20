import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import "./index.css";

const Fallback = (
  <div
    style={{
      minHeight: "100vh",
      background: "#000",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "system-ui, sans-serif",
      padding: "2rem",
      textAlign: "center",
    }}
  >
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: 800 }}>Siddhi Mohol</h1>
      <p style={{ color: "#9ca3af", marginTop: "0.5rem" }}>
        Something went wrong loading the page. Please refresh.
      </p>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <ErrorBoundary fallback={Fallback}>
    <App />
  </ErrorBoundary>
);
