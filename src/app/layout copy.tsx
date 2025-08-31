// app/layout.js

import { ReactNode } from "react";
import { AuthProvider } from "./context/AuthContext"
import { cookies } from "next/headers";
import './globals.css';

import Sidebar from "@/components/sidebar-component";
import Navbar from "@/components/navbar-component";
import { redirect } from "next/navigation";
import LoginForm from "@/components/login-component";

interface AuthProviderProps {
  children: ReactNode;
  initialToken: string | null;
}

export default async function RootLayout({ children }: AuthProviderProps) {
  const cookieStore = cookies();
  const initialToken = (await cookieStore).get("auth_token")?.value || null;
  const isAuthenticated = !!initialToken;

  // if (initialToken === null) {
  //     redirect('/login');
  // }

  console.log("====")

  return (
    <html lang="en">
      <body>
        <AuthProvider initialToken={initialToken}>
          {isAuthenticated ? (
            <div className="flex">
              <Sidebar />
              <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-y-auto">
                  {children}
                </main>
              </div>
            </div>
          ) : (
            children
          )}
        </AuthProvider>
      </body>
    </html>
  )
}