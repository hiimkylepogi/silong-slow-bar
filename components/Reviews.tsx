"use client";
import { useState } from "react";
import { reviews, site } from "@/lib/site";

export default function Reviews() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const go = (step: number) => setI((i + step + reviews.length) % reviews.length);
  const btn = "grid size-11 cursor-pointer place-items-center rounded-md border border-white/40 hover:bg-matcha hover:text-ink";
  return (
    <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
      <h2 className="h2">From our guests</h2>
      <p aria-hidden="true" className="mt-4 h-9 font-display text-6xl leading-none text-matcha">“</p>
      <figure aria-live="polite" className="flex min-h-56 flex-col justify-center sm:min-h-40">
        <blockquote className="text-xl leading-relaxed">{r.quote}</blockquote>
        <figcaption className="mt-4 text-white/80">
          <span className="font-bold text-white">{r.author}</span>,{" "}
          <span role="img" aria-label={`${r.stars} out of 5 stars`} className="text-matcha">{"★".repeat(r.stars)}</span> on Google
        </figcaption>
      </figure>
      <div className="mt-5 flex items-center gap-4">
        <button type="button" aria-label="Previous review" onClick={() => go(-1)} className={btn}>←</button>
        <span>{i + 1} / {reviews.length}</span>
        <button type="button" aria-label="Next review" onClick={() => go(1)} className={btn}>→</button>
      </div>
      <a href={site.directions} target="_blank" rel="noopener noreferrer" className="mt-4 py-2 underline underline-offset-4 hover:text-matcha">Read all reviews on Google</a>
    </div>
  );
}
