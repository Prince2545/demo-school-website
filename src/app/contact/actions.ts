"use server";

import { redirect } from "next/navigation";

export async function submitContact(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent");

  if (!name || !email || !message || consent !== "on") {
    redirect("/contact?status=missing");
  }

  redirect("/contact?status=sent");
}
