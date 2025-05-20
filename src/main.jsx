import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router";
import router from "./components/Routes/Route.jsx";
import AuthProvider from "./Context/AuthProvider.jsx";

// export const AuthContext = createContext(null);

// const userInfo = {
//   email: "alu@borta.com",
// };

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
