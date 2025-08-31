// components/AppLayout.js
"use client";

import { useAuth } from "../app/context/AuthContext";
import Navbar from "./navbar-component";
import Sidebar from "./sidebar-component";

interface AppLayoutProps  {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps ) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}