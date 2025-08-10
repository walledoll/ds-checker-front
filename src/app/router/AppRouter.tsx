import { Route, Routes } from "react-router";
import { HomePage } from "@pages/homepage";
import { ROUTES } from "./routes";
import { Login } from "@pages/login";
import { Register } from "@pages/register/ui/Register";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOMEPAGE} element={<HomePage />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
    </Routes>
  );
};
