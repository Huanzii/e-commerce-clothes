import dashboard from "@/pages/dashboard";
import routesConfig from "../config/routes";

import SignInPage from "../pages/auth/SignInPage";
import SignUpPage from "../pages/auth/SignUpPage";
import ChatAppPage from "../pages/ChatAppPage";
import ForbiddenPage from "@/pages/ForbiddenPage";



// Mảng các route không cần đăng nhập
export const publicRoutes = [
  { 
    path: routesConfig.signIn, 
    component: SignInPage 
  },
  { 
    path: routesConfig.signUp, 
    component: SignUpPage 
  },
  { 
    path: "/403", 
    component: ForbiddenPage 
  },
];


// Mảng các route bắt buộc phải đăng nhập
export const privateRoutes = [
  { 
    path: routesConfig.home, 
    component: ChatAppPage 
  },
];

// Mảng các route chỉ dành cho admin
export const adminRoutes = [
  {
    path: routesConfig.dashboard,
    component: dashboard
  }
];