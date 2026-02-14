import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Suspense fallback={<div id="splashscreen"><img src="/vecnotest.png" alt="Vecno" className="logo" /></div>}>
      <BrowserRouter>
        <App />
        <Toaster position="top-right" theme="dark" richColors />
      </BrowserRouter>
    </Suspense>
  </React.StrictMode>,
);
