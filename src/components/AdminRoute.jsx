import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

const AdminRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuthContext();

  if (loading) return <LoadingSpinner label="Checking session..." />;

  if (!user) return <Navigate to="/login" replace />;

  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  return children;
};

export default AdminRoute;
