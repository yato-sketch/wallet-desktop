import { Navigate, Outlet, Route, Routes } from "react-router-dom";

// Layout
import { ProtectedHomeLayout, AuthLayout } from "./components/layout";

// Pages
import HomePage from "./pages/home";
import { LoginPage, RegisterPage } from "./pages/auth";
import PageNotFound from "./pages/PageNotFound";

// Styles
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProtectedHomeLayout />}>
        <Route index element={<HomePage />} />
      </Route>
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
