import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuthContext();

  if (loading) return <LoadingSpinner label="Checking session..." />;

  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
