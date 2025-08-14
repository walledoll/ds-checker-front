import { Navigate, Outlet, useLocation } from "react-router";
import { ROUTES } from "@app/router";
import { TokenService } from "@entities/session/libs/token";

export const ProtectedRoute = () => {
    const location = useLocation();
    const isValid = TokenService.isValid;
    if (!isValid) {
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }
    return <Outlet />;
}