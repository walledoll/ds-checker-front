import { Navigate, Outlet, useLocation } from "react-router";
import { ROUTES } from "@app/router";
import { TokenService } from "@entities/session/libs/token";
import { useAuthMe } from "@entities/session/model/useAuth";

export const ProtectedRoute = () => {
    const location = useLocation();
    const isAuthenticated = TokenService.get();
    if (!isAuthenticated) {
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }

    const { error, isLoading } = useAuthMe();

    if (isLoading) {
        return <div>Загрузка...</div>; 
    }

    if (error) {
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }

    return <Outlet />;
}