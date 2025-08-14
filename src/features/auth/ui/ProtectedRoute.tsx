import { Navigate, Outlet, useLocation } from "react-router";
import { ROUTES } from "@app/router";

export const ProtectedRoute = () => {
    const location = useLocation();
    const isAuthenticated = localStorage.getItem('token');
    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }
    return <Outlet />;
}