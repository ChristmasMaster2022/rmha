import { cookies } from "next/headers";
import {
  type AdminRoleType,
  SESSION_COOKIE_NAME,
  type SessionPayload,
  verifySessionToken,
} from "./session";

export function authorizeSession(
  token: string | undefined | null,
  allowedRoles?: AdminRoleType[]
): { ok: true; session: SessionPayload } | { ok: false; status: 401 | 403 } {
  const session = verifySessionToken(token);
  if (!session) {
    return { ok: false, status: 401 };
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(session.role)) {
    return { ok: false, status: 403 };
  }

  return { ok: true, session };
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdmin(
  allowedRoles?: AdminRoleType[]
): Promise<{ ok: true; session: SessionPayload } | { ok: false; status: 401 | 403 }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return authorizeSession(token, allowedRoles);
}
