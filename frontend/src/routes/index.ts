import SignInPage from "../pages/auth/SignInPage";
import SignUpPage from "../pages/auth/SignUpPage";
import ForbiddenPage from "../pages/ForbiddenPage";
import NotFound from "../pages/NotFound";

import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/products/ProductsPage";
import ProductDetailPage from "../pages/products/ProductDetailPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import OrdersPage from "../pages/orders/OrdersPage";
import OrderDetailPage from "../pages/orders/OrderDetailPage";
import ProfilePage from "../pages/ProfilePage";
import DashboardPage from "../pages/dashboard";

export const publicRoutes = [
  { path: "/", component: HomePage },
  { path: "/products", component: ProductsPage },
  { path: "/products/:slug", component: ProductDetailPage },
];

export const authRoutes = [
  { path: "/signin", component: SignInPage },
  { path: "/signup", component: SignUpPage },
  { path: "/403", component: ForbiddenPage },
];

export const privateRoutes = [
  { path: "/cart", component: CartPage },
  { path: "/checkout", component: CheckoutPage },
  { path: "/orders", component: OrdersPage },
  { path: "/orders/:id", component: OrderDetailPage },
  { path: "/profile", component: ProfilePage },
];

export const adminRoutes = [{ path: "/dashboard", component: DashboardPage }];

export { NotFound };
