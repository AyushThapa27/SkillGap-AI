import { RouterProvider } from "react-router";
import { router } from "./app.routes.jsx";
import AuthProvider from "./features/auth/services/auth.contex.jsx";

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
