// Path: lib/auth.ts
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    // Decode the token to extract the user's ID, email, AND admin status
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { 
      userId: number; 
      email: string;
      isAdmin: boolean; 
    };
    return decoded;
  } catch (error) {
    // Add a specific log tag to help track down authentication failures in production
    console.error("[AUTH_ERROR] Invalid or expired token:", error);
    return null;
  }
}

/**
 * A strict server-side wrapper that guarantees the requesting user 
 * is both authenticated AND holds administrator privileges.
 */
export async function requireAdmin() {
  const user = await getSessionUser();
  
  // Instantly reject if there is no valid session OR if the user is not an admin
  if (!user || !user.isAdmin) {
    return null;
  }
  
  return user;
}