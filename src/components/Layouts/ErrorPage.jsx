import React, { useEffect } from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import { Link, useNavigate } from "react-router";

const ErrorPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const navigationEntries = performance.getEntriesByType("navigation");
    const navigationType = navigationEntries.length
      ? navigationEntries[0].type
      : performance.navigation.type;

    if (navigationType === "reload" || navigationType === 1) {
      // User reloaded the page, redirect to home
      navigate("/", { replace: true });
    }
    // else: first time visit, do nothing and show error page
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 max-w-7xl mx-auto px-4 text-center">
      <FaExclamationTriangle className="text-yellow-500 text-6xl mb-4" />
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-2xl text-gray-700 mt-4">Oops! Page not found.</p>
      <p className="text-gray-500 mb-6">
        The page you are looking for might have been removed or is temporarily
        unavailable.
      </p>
      <Link to="/" className="btn btn-success text-white px-6 py-2">
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
