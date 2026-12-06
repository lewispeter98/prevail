import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

/** Vercel cron jobs send "Authorization: Bearer <CRON_SECRET>". */
export function isCronRequest(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = request.headers.get("authorization") ?? "";
  const hash = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(hash(given), hash(`Bearer ${secret}`));
}
