import { isCronRequest } from "@/lib/cronAuth";
import { adminDb } from "@/lib/db";

/**
 * Runs daily (see vercel.json). Supabase's free plan pauses a project after a
 * stretch with no activity, which takes the whole app down; one small read a
 * day keeps it awake.
 */
export async function GET(request: Request) {
  if (!isCronRequest(request)) return new Response("Unauthorised", { status: 401 });
  const { error } = await adminDb().from("settings").select("id").eq("id", 1).single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, at: new Date().toISOString() });
}
