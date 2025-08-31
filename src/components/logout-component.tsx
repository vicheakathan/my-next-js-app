"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
      });

      if (res.ok) {
        // Redirect to the login page after successful logout
        router.push("/login");
      } else {
        console.error("Logout failed on the server.");
      }
    } catch (error) {
      console.error("An unexpected error occurred during logout:", error);
    }
  };

  return (
    <button onClick={handleLogout} className="py-2 px-4 bg-red-500 text-white rounded">
      Log Out
    </button>
  );
}