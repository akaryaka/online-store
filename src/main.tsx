import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import App from "./app/App";
import "./shared/assets/styles/fonts.css";
import "./app/styles/index.css";
import store from "./store/store";
import { Provider } from "react-redux";
import ScrollToTop from "./scrollToTop";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* библиотека для заголовков страниц */}
    <HelmetProvider>
      {/* роутинг */}
      <BrowserRouter>
        <Provider store={store}>
          <ScrollToTop />
          <App />
        </Provider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
