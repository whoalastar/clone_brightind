import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}
    >
      <div className="text-center">
        <h1 className="mb-4" style={{ fontSize: "4rem", fontWeight: 700 }}>
          404
        </h1>
        <p className="mb-4" style={{ fontSize: "1.25rem", color: "#6c757d" }}>
          Oops! Page not found
        </p>
        <a href="/" className="btn btn-primary py-2 px-4">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
