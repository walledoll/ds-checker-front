import { JSX } from "react";
import { useRefresh } from "../api/useRefresh";
import { Loader } from "@mantine/core";
import { Navigate, useLocation } from "react-router";
import { ROUTES } from "@app/router";

export const ProtectedRoute = ({children}: { children: JSX.Element }) => {
    const {data: refresh, isLoading, error} = useRefresh();
    const location = useLocation();
    if(isLoading)
        return <Loader size="xl"/>;
    if (error || !refresh) {
        return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
    }
    return children;
}