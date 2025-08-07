import { Route, Routes } from "react-router";
import { HomePage } from "@pages/homepage";
import { ROUTES } from "./routes";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOMEPAGE} element={<HomePage />} />
    </Routes>
  );
};
