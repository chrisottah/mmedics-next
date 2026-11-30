"use client";
import { useState } from "react";
import { messages } from "@/lib/data";

const speakers = ["All", "Dr Val", "Dr Uzo", "Guest"];

export default function MessageList() {
  const [speaker, setSpeaker] = useState("All");
  const [q, setQ] = useState("");
  const list = messages.filter((m) =>
    (speaker === "All" || m.speaker === speaker) &&
    `${m.title} ${m.topic}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {speakers.map((s) => (
          <button key={s} onClick={() => setSpeaker(s)} aria-pressed={speaker === s}
            className={`px-4 py-2 text-sm transition-colors ${speaker === s ? "bg-navy text-paper" : "border border-navy/25 text-navy hover:border-navy"}`}>{s}</button>
        ))}
        <label className="sr-only" htmlFor="msg-search">Search messages</label>
        <input id="msg-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title or topic"
          className="ml-auto w-full border border-navy/20 bg-white px-4 py-2 text-sm sm:w-64" />
      </div>
      <ul className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
        {list.map((m) => (
          <li key={m.title} className="flex flex-wrap items-center gap-4 py-5">
            <div className="min-w-0 flex-1">
              <p className="font-medium text-navy">{m.title}</p>
              <p className="text-sm text-text/60">{m.speaker}, {m.topic}, {m.date}</p>
            </div>
            <a href="#" className="border-b border-gold pb-0.5 text-sm text-navy">Stream</a>
            <a href="#" className="border-b border-gold pb-0.5 text-sm text-navy">Download</a>
          </li>
        ))}
        {list.length === 0 && <li className="py-8 text-text/70">No messages match. Clear the search or choose All.</li>}
      </ul>
    </div>
  );
}
