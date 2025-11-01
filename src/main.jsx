import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux"; // ✅ Import Provider
import { store } from "./redux/store";   // ✅ Import your store
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrap your App with Redux Provider */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
