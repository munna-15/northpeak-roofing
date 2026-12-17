import { validate } from "@/config/validate";

/* Set CONTACT_WEBHOOK_URL (Zapier, Make, etc.) to receive requests. Without it the form reports an error. */
export async function POST(req: Request) {
  const data: Record<string, unknown> | null = await req.json().catch(() => null);
  if (data?.company) return Response.json({ ok: true });
  if (!data || !validate(data)) return Response.json({ ok: false }, { status: 400 });
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false }, { status: 503 });
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => null);
  return Response.json({ ok: !!res?.ok }, { status: res?.ok ? 200 : 502 });
}
