import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { one } from "./db";
import { isDatabaseConfigured } from "./content";

const COOKIE_NAME = "gpiw_admin";

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if ((!secret || secret.length < 32 || secret === "replace-with-a-long-random-secret") && process.env.NODE_ENV === "production") throw new Error("Set a strong JWT_SECRET before enabling admin login.");
  return new TextEncoder().encode(secret || "development-secret-change-me");

}

export async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export async function createToken(user) {
  return new SignJWT({ id: user.id, email: user.email, role: user.role, name: user.name })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secretKey());
}

export async function setAuthCookie(token) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
}

export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return payload;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    const error = new Error("Unauthorized");
    error.status = 401;
    throw error;
  }
  return session;
}

export async function authenticate(email, password) {
  if (!isDatabaseConfigured()) {
    const localEmail=process.env.LOCAL_ADMIN_EMAIL;
    const localPassword=process.env.LOCAL_ADMIN_PASSWORD;
    if (process.env.NODE_ENV !== "production" && localEmail && localPassword && email === localEmail && password === localPassword) {
      return {id:1,name:"Local Administrator",email,role:"admin"};
    }
    return null;
  }
  const user = await one("SELECT * FROM users WHERE email = :email LIMIT 1", { email });
  if (!user || user.role !== "admin" || !(await verifyPassword(password, user.password))) return null;
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}
