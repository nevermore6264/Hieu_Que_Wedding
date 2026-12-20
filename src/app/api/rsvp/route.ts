import { addRsvp, parseRsvp, readPublicWishes } from "@/lib/rsvp-book";

export const instant = false;

export async function GET() {
  const wishes = await readPublicWishes();
  return Response.json(
    { wishes },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Không đọc được." }, { status: 400 });
  }
  const entry = parseRsvp(body);
  if (!entry) return Response.json({ error: "Xin quý khách cho biết họ tên." }, { status: 400 });
  await addRsvp(entry);
  return Response.json({ ok: true });
}
