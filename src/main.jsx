import { createRoot } from "react-dom/client";
import { Provider as ReduxProvider } from "./libs/react-redux.jsx";
import { store } from "./store/index.js";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <ReduxProvider store={store}>
    <App />
  </ReduxProvider>
);
