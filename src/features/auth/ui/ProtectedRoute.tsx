import { Navigate, Outlet, useLocation } from 'react-router';
import { ROUTES } from '@app/router';
import { TokenService } from '@entities/session/libs/token';
import { useAuthMe } from '@entities/session/model/useAuth';
import { Loader } from '@mantine/core';
import styles from './ProtectedRoute.module.scss';

export const ProtectedRoute = () => {
  const location = useLocation();
  const isAuthenticated = TokenService.get();
  const { error, isLoading, data } = useAuthMe();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (isLoading) {
    return (
      <div className={styles.loader}>
        <Loader color="blue" type="bars" />
      </div>
    );
  }

  if (error) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet context={{data}}/>;
};
