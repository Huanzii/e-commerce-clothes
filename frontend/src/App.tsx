import { BrowserRouter, Route, Routes } from "react-router";
import { Toaster } from "sonner";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import { publicRoutes, privateRoutes, adminRoutes } from "./routes";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Toaster richColors position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* Lặp để render các public routes */}
          {publicRoutes.map((route, index) => {
            const Page = route.component;
            
            return (
              <Route
                key={index}
                path={route.path}
                element={<Page />}
              />
            );
          })}



          {/* Lặp để render các protected routes */}
          <Route element={<ProtectedRoute />}>
            {privateRoutes.map((route, index) => {
              const Page = route.component;
              
              return (
                <Route
                  key={index}
                  path={route.path}
                  element={<Page />}
                />
              );
            })}
          </Route>

          //render các admin routes
          <Route element={<ProtectedRoute adminOnly={true} />}>
            {adminRoutes.map((route, index) => (
              <Route key={index} path={route.path} element={<route.component />} />
            ))}
          </Route>


          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;