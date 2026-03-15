// Path: components/LogoutButton.tsx
"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear the cookie by expiring it
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    // Force a hard refresh and redirect to login
    router.push("/login");
    router.refresh(); 
  };

  return (
    <button 
      onClick={handleLogout}
      className="px-5 py-2.5 text-sm font-semibold text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors shadow-sm"
    >
      Sign Out
    </button>
  );
}