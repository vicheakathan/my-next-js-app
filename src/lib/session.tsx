// lib/session.js
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "auth_token";
const isProduction = process.env.NODE_ENV === "production";

/**
 * Creates a new session by setting the authentication token as a secure, HTTP-only cookie.
 * @param {string} token - The authentication token to store.
 */
export async function createSession(accessToken: any) {
  (await cookies()).set(SESSION_COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: isProduction,
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  });
}

/**
 * Destroys the current session by deleting the authentication cookie.
 */
export async function destroySession() {
  (await cookies()).set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isProduction,
    expires: new Date(0), // Set expiration to the past
    path: "/",
  });
}