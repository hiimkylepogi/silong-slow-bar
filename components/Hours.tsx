"use client";
import { useSyncExternalStore } from "react";
import { getStatus, isDecemberSchedule, toManila, weekRows } from "@/lib/hours";

const MINUTE = 60_000;
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};

/** Current time rounded to the minute, or null while prerendering. */
function useNow() {
  return useSyncExternalStore(subscribe, () => Math.floor(Date.now() / MINUTE) * MINUTE, () => null);
}

export function OpenStatus() {
  const now = useNow();
  const status = now === null ? null : getStatus(now);
  return (
    <p className="mb-5 flex min-h-7 items-center gap-2.5">
      {status && (
        <>
          <span aria-hidden="true" className={`size-2.5 rounded-full ${status.open ? "bg-matcha" : "bg-[#f0897f]"}`} />
          {status.text}
        </>
      )}
    </p>
  );
}

export function HoursTable() {
  const now = useNow();
  return (
    <>
      <dl className="mt-6">
        {weekRows(now).map((r) => (
          <div key={r.day} className={`flex justify-between border-b border-ink/15 py-2 ${r.today ? "font-bold" : ""}`}>
            <dt>{r.day}{r.today && " (today)"}</dt>
            <dd className={r.time === "Closed" ? "font-bold text-maroon" : "tabular-nums"}>{r.time}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 min-h-14 text-base text-muted">
        {now !== null && isDecemberSchedule(toManila(now)) && "Open on Tuesdays this December. "}
        Hours can change on holidays, so check Facebook first.
      </p>
    </>
  );
}
