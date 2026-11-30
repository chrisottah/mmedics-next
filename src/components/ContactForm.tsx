"use client";
import { useState } from "react";

const topics = ["General question", "Speaking invitation", "Books and workbooks", "SWAT community", "School of Healing"];
const field = "mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-text focus:border-gold-deep focus:outline-none";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <p role="status" className="border-l-2 border-gold-deep pl-4 text-text/80">
        Thank you. This is a prototype, so your message has not been sent anywhere yet.
      </p>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
      <div><label htmlFor="name" className="text-sm text-navy">Your name</label><input id="name" required className={field} /></div>
      <div><label htmlFor="email" className="text-sm text-navy">Email address</label><input id="email" type="email" required className={field} /></div>
      <div><label htmlFor="topic" className="text-sm text-navy">What is this about?</label>
        <select id="topic" className={field}>{topics.map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><label htmlFor="msg" className="text-sm text-navy">Message</label><textarea id="msg" rows={5} required className={field} /></div>
      <button className="bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Send message</button>
    </form>
  );
}
