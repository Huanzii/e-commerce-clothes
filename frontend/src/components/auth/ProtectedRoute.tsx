import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";

interface ProtectedRouteProps {
  adminOnly?: boolean;
}

const ProtectedRoute = ({ adminOnly = false }: ProtectedRouteProps) => {
  const { accessToken, user, loading, refresh, fetchMe } = useAuthStore();
  const [starting, setStarting] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (!accessToken) {
        await refresh();
      }
      // Đảm bảo lấy thông tin user để có trường 'admin'
      if (accessToken && !user) {
        await fetchMe();
      }
      setStarting(false);
    };
    init();
  }, [accessToken, user, refresh, fetchMe]);

  if (starting || loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        {/* Bạn có thể thay bằng Spinner của Shadcn ở đây */}
        Đang tải trang...
      </div>
    );
  }

  // 1. Kiểm tra đăng nhập cơ bản
  if (!accessToken) {
    return <Navigate to="/signin" replace />;
  }

  // 2. Kiểm tra quyền Admin (nếu route yêu cầu)
  if (adminOnly && !user?.admin) {
    // Nếu không phải admin, đá về trang home hoặc trang 403
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
