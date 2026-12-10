import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function RequireBuyer() {
  const location = useLocation();
  const token = localStorage.getItem("buyerAuthToken");
  if (!token)
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return <Outlet />;
}
