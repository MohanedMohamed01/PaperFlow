
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext/AuthContext";

function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth();

  // المستخدم غير مسجل دخول
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // المستخدم ليس لديه الصلاحية
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
