import { handleLead, sameSite, tooMany, type LeadAnswer } from "@/lib/lead";

/*
 * The e-coupon form on Vercel. The form posts to /api/lead.php on both hosts: on SiteGround that is
 * public/api/lead.php, here it is this route (only the Vercel build has it, see next.config.ts). It answers
 * {"ok": true} only when GoHighLevel has taken the sign-up; a missing setting is an error the guest sees.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const reply = ({ status, body }: LeadAnswer) => Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
const error = (status: number, message: string) => reply({ status, body: { ok: false, error: message } });

export async function POST(req: Request) {
  if (!sameSite(req.headers)) return error(403, "Forbidden.");
  const ip = (req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "").trim();
  if (ip && tooMany(ip)) return error(429, "Too many requests. Please try again later or call (847) 972-2540.");

  const raw = await req.text();
  let input: unknown = null;
  try {
    if (raw.length <= 64 * 1024) input = JSON.parse(raw);
  } catch {
    /* answered as an invalid request */
  }
  return reply(await handleLead(input));
}
