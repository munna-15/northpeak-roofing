"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/config/site.config";
import { validate } from "@/config/validate";
import { Button } from "./ui";

const field = "mt-1 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-ink";
export function ContactForm() {
  const c = site.contact, l = c.labels;
  const [state, setState] = useState<"idle" | "sending" | "success" | "error" | "invalid">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form));
    if (!validate(data)) return setState("invalid");
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      form.reset();
      setState("success");
    } catch { setState("error"); }
  }
  return (
    <form onSubmit={submit} noValidate className="shadow-soft grid gap-4 rounded-3xl bg-surface p-6 md:p-10">
      <label>{l.name}<input name="name" autoComplete="name" required className={field} /></label>
      <label>{l.email}<input name="email" type="email" autoComplete="email" required className={field} /></label>
      <label>{l.phone}<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label>{l.service}<select name="service" required className={field}>{site.services.items.map((s) => <option key={s.title}>{s.title}</option>)}</select></label>
      <label>{l.message}<textarea name="message" rows={4} required className={field} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" disabled={state === "sending"}>{state === "sending" ? c.sending : c.submit}</Button>
      <p role="status">{state === "success" ? c.success : state === "error" ? c.error : state === "invalid" ? c.invalid : ""}</p>
    </form>
  );
}
