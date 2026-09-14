import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const loggedIn = localStorage.getItem("loggedIn");

  return loggedIn === "true" ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;