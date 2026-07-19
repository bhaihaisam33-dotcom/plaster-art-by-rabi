import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "./Loader.jsx";

// Guards every /admin/* route. Only a logged-in user with role "admin" gets
// through — everyone else (including logged-in regular shoppers) is bounced
// to /admin/login. There is no UI anywhere in this app that can promote a
// user to admin, so this is the only door into the admin panel.
const AdminRoute = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) return <Loader fullScreen />;

  if (!isAuthenticated || user?.role !== "admin") {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
};

export default AdminRoute;
