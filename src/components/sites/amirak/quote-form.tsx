"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-line bg-white px-4 py-[13px] text-[15.5px] text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";
const label = "mb-2 block text-[13px] font-semibold tracking-[0.02em] text-ink";

export function QuoteForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `Quote request: ${data.pack_size ?? ""}, ${data.city ?? ""}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="border border-line bg-white p-10">
        <p className="font-serif text-[30px] text-ink">Thank you.</p>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">
          Your request has reached our sales team. We&apos;ll contact you with a quote, usually within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 border border-line bg-white p-6 md:grid-cols-2 md:p-10">
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div>
        <label htmlFor="name" className={label}>Full name *</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="company" className={label}>Business name</label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone *</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+251 …" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="city" className={label}>Delivery city *</label>
        <input id="city" name="city" required placeholder="e.g. Addis Ababa" className={field} />
      </div>
      <div>
        <label htmlFor="buyer" className={label}>Type of business</label>
        <select id="buyer" name="business_type" className={field} defaultValue="Retail shop / supermarket">
          <option>Retail shop / supermarket</option>
          <option>Distributor / wholesaler</option>
          <option>Restaurant / hotel / caterer</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="pack" className={label}>Pack size</label>
        <select id="pack" name="pack_size" className={field} defaultValue="5 L bottles">
          <option>1 L bottles</option>
          <option>3 L bottles</option>
          <option>5 L bottles</option>
          <option>20 L jerrycans</option>
          <option>Mixed sizes</option>
        </select>
      </div>
      <div>
        <label htmlFor="qty" className={label}>Quantity *</label>
        <input id="qty" name="quantity" required placeholder="e.g. 500 cartons" className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="msg" className={label}>Message</label>
        <textarea id="msg" name="message" rows={4} placeholder="Delivery timing, repeat orders, anything else" className={field} />
      </div>
      <div className="flex flex-wrap items-center gap-5 md:col-span-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="bg-gold px-8 py-[15px] text-[15px] font-semibold tracking-[0.02em] text-navy transition hover:bg-gold-light disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send Request"}
        </button>
        {state === "error" && (
          <p className="text-[14px] text-red-700">
            Something went wrong. Please email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
