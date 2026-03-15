// Path: app/admin/layout.tsx
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Get the current logged-in user session securely from the server
  const user = await getSessionUser();

  // 2. The Ultimate Bouncer: 
  // If no user is logged in, OR the logged-in user is NOT the admin, boot them to the Admin Login portal
  if (!user || !user.isAdmin) {
    redirect("/admin/login");
  }

  // 3. If they are the true admin, render the Command Center
  return <>{children}</>;
}