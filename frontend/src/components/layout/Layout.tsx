import Header from "./Header";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t mt-16 py-8 text-center text-sm text-gray-400">
        © 2025 MOJI. All rights reserved.
      </footer>
    </div>
  );
}