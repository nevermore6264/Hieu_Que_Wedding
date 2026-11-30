"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { codesMatch, viewToken } from "@/lib/rsvp-book";

const cookie = "hieu-que-khach";

export async function unlockKhach(formData: FormData) {
  const code = String(formData.get("code") ?? "");
  if (!codesMatch(code)) redirect("/khach?sai=1");
  const jar = await cookies();
  jar.set(cookie, viewToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/khach");
}

export async function lockKhach() {
  const jar = await cookies();
  jar.delete(cookie);
  redirect("/khach");
}
