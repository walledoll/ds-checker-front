import { Route, Routes } from 'react-router';
import { HomePage } from '@pages/homepage';
import { ROUTES } from './routes';
import { Layout } from '@pages/layout';
import { Login } from '@pages/login';
import { Register } from '@pages/register';
import { HistoryPageAsync } from '@pages/history-page';
import { ProtectedRoute } from 'src/features/auth/ui/ProtectedRoute';
import { NotFound } from '@pages/not-found';

export const AppRouter = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.HOMEPAGE} element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.HISTORY_PAGE} element={<HistoryPageAsync />} />
        </Route>
      </Route>

      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route path={ROUTES.NOT_FOUND_PAGE} element={<NotFound />} />
    </Routes>
  );
};
