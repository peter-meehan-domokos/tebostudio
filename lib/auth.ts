import "server-only";

import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { ObjectId, type WithId } from "mongodb";
import { getDb } from "./mongodb";

export const SESSION_COOKIE_NAME = "switchplay_session";

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export interface SwitchplayUser {
  email: string;
  username: string;
  passwordHash: string;
  decksData: unknown[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SafeUser {
  id: string;
  email: string;
  username: string;
}

interface SessionPayload {
  userId: string;
  email: string;
  username: string;
}

function getSessionSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("Missing SESSION_SECRET environment variable");
  }

  return new TextEncoder().encode(secret);
}

export function toSafeUser(user: WithId<SwitchplayUser>): SafeUser {
  return {
    id: user._id.toString(),
    email: user.email,
    username: user.username,
  };
}

export async function getUsersCollection() {
  const db = await getDb();
  return db.collection<SwitchplayUser>("users");
}

export async function createSessionToken(user: SafeUser): Promise<string> {
  return new SignJWT({
    userId: user.id,
    email: user.email,
    username: user.username,
  } satisfies SessionPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSessionSecret());
}

export async function verifySessionToken(
  token: string,
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSessionSecret());

    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.username !== "string"
    ) {
      return null;
    }

    return {
      userId: payload.userId,
      email: payload.email,
      username: payload.username,
    };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const session = await verifySessionToken(token);

  if (!session || !ObjectId.isValid(session.userId)) {
    return null;
  }

  const users = await getUsersCollection();
  const user = await users.findOne({ _id: new ObjectId(session.userId) });

  return user ? toSafeUser(user) : null;
}

