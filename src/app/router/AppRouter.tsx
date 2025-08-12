import { Route, Routes } from "react-router";
import { HomePage } from "@pages/homepage";
import { ROUTES } from "./routes";
import { Layout } from "@pages/layout";
import { Login } from "@pages/login";
import { Register } from "@pages/register";



export const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOMEPAGE} element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
    </Routes>
  );
};
