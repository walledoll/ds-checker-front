import { AppRouter } from "./router";
import "./styles/index.scss";

export const App = () => {
  return (
    <div className={`app light`}>
      <AppRouter />
    </div>
  );
};
