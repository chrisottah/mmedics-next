"use client";
import { useState } from "react";
import Progress from "./Progress";
import { chapters } from "@/lib/data";

const options = [
  "Walking through a season of waiting",
  "Actively pursuing breakthrough",
  "Reflecting on a recent healing",
  "Supporting someone else's journey",
];

export default function WorkbookPreview() {
  const [pick, setPick] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);

  return (
    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <div className="mb-3 flex justify-between text-sm text-navy"><span>Your progress</span><span className="text-gold-deep">4 of 10 chapters</span></div>
        <Progress value={40} />
        <ul className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
          {chapters.map((c) => (
            <li key={c.n} className={`flex items-center gap-4 py-3 text-sm ${c.done ? "text-navy/50" : "font-medium text-navy"}`}>
              <span className="w-5 text-gold-deep">{c.done ? "✓" : c.n}</span>
              Chapter {c.n}: {c.title}
              {!c.done && <span className="ml-auto text-gold-deep">Current</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-paper p-8 ring-1 ring-navy/10">
        <h3 className="font-serif text-2xl text-navy">Chapter 5, exercise 2</h3>
        <label htmlFor="reflection" className="mt-6 block text-sm text-navy">[Placeholder] Where have you recently experienced healing you did not expect?</label>
        <textarea id="reflection" value={text} onChange={(e) => setText(e.target.value)} rows={4}
          className="mt-2 w-full border border-navy/20 bg-white p-3 text-sm text-text focus:border-gold-deep focus:outline-none" placeholder="Write your reflection here" />

        <fieldset className="mt-6">
          <legend className="text-sm text-navy">[Placeholder] Which best describes your current season?</legend>
          <div className="mt-3 space-y-2">
            {options.map((o, i) => (
              <label key={o} className={`flex cursor-pointer items-center gap-3 border p-3 text-sm transition-colors ${pick === i ? "border-gold-deep bg-gold/10" : "border-navy/15 hover:border-navy/40"}`}>
                <input type="radio" name="season" checked={pick === i} onChange={() => { setPick(i); setShown(false); }} className="accent-[#8f6f2a]" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>

        <button onClick={() => setShown(true)} disabled={pick === null}
          className="mt-6 bg-navy px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-deep disabled:opacity-40">
          Show what happens next
        </button>
        {shown && (
          <p role="status" className="mt-5 border-l-2 border-gold-deep pl-4 text-sm leading-relaxed text-text/80">
            In the full workbook, your answer can lead to a follow-up exercise or teaching chosen for you. This preview does not save anything.
          </p>
        )}
      </div>
    </div>
  );
}
