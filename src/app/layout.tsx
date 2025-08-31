// app/layout.js

import { ReactNode } from "react";
import { AuthProvider } from "./context/AuthContext"
import { cookies } from "next/headers";
import './globals.css';
import React from "react";

import AppLayout from "@/components/layout-component";

interface RootLayoutProps  {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps ) {
  const cookieStore = cookies();
  const initialToken = (await cookieStore).get("auth_token")?.value || null;

  return (
    <html lang="en">
      <body>
        <AuthProvider initialToken={initialToken}>
          <AppLayout>
            {children}
          </AppLayout>
        </AuthProvider>
      </body>
    </html>
  )
}