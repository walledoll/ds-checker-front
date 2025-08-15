import { AppRouter } from "./router";
import { ToastContainer } from "react-toastify";
import "./styles/index.scss";

export const App = () => {
  return (
    <div className={`app light`}>
      <AppRouter />
      <ToastContainer position="bottom-right" limit={3} />
    </div>
  );
};
