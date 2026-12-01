"use client";
import { useEffect, useRef, useState } from "react";
import { drinks, espressoBeans, filterBeans, food, type MenuSection } from "@/lib/menu";

type Group = "Drinks" | "Beans" | "Food";
type Entry = { id: string; title: string; group: Group; section?: MenuSection };

const toEntry = (group: Group) => (section: MenuSection): Entry => ({ id: section.id, title: section.title, group, section });
const entries: Entry[] = [
  ...drinks.map(toEntry("Drinks")),
  { id: "classics", title: "Specialty Classics", group: "Beans" },
  toEntry("Beans")(filterBeans),
  ...food.map(toEntry("Food")),
];
const filters = ["All", "Drinks", "Beans", "Food"] as const;

function Items({ section }: { section: MenuSection }) {
  return (
    <ul className="mt-3 grid gap-x-16 lg:grid-cols-2">
      {section.items.map((item) => (
        <li key={item.name} className="flex justify-between gap-6 border-b border-ink/12 py-4">
          <div>
            <h3 className="text-xl font-bold leading-snug">
              {item.starred && (
                <span className="text-maroon"><span aria-hidden="true">✱ </span><span className="sr-only">Starred: </span></span>
              )}
              {item.name}
              {item.note && <span className="ml-2 text-base font-normal text-maroon">{item.note}</span>}
            </h3>
            {item.description && <p className="text-muted">{item.description}</p>}
            {item.allergens && <p className="text-base italic text-muted"><b>Allergens:</b> {item.allergens}</p>}
          </div>
          <p className="shrink-0 text-xl tabular-nums">₱{item.price}</p>
        </li>
      ))}
    </ul>
  );
}

function EspressoTable() {
  return (
    <table className="mt-3 w-full text-left">
      <caption className="sr-only">Espresso drink prices by bean</caption>
      <thead>
        <tr className="border-b border-ink/30 align-bottom">
          <th scope="col" className="py-3 pr-3">Espresso beans</th>
          <th scope="col" className="py-3 pr-3">Black<span className="block text-base font-normal text-muted">Americano, Aerocano, Long Black</span></th>
          <th scope="col" className="py-3">White<span className="block text-base font-normal text-muted">Latte, Cortado, Dirty Latte</span></th>
        </tr>
      </thead>
      <tbody>
        {espressoBeans.map((b) => (
          <tr key={b.name} className="border-b border-ink/12">
            <th scope="row" className="py-3 pr-3 text-xl">{b.name}</th>
            <td className="text-xl tabular-nums">₱{b.black}</td>
            <td className="text-xl tabular-nums">₱{b.white}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function MenuBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState(entries[0].id);
  const strip = useRef<HTMLUListElement>(null);
  const shown = entries.filter((e) => filter === "All" || e.group === filter);

  // Highlight the last section whose heading has passed under the sticky bars.
  useEffect(() => {
    const ids = entries.filter((e) => filter === "All" || e.group === filter).map((e) => e.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) current = id;
      }
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [filter]);

  // Keep the highlighted chip visible on phones without moving the page.
  useEffect(() => {
    const ul = strip.current;
    const chip = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && chip) ul.scrollTo({ left: chip.offsetLeft - ul.clientWidth / 2 + chip.offsetWidth / 2 });
  }, [active, filter]);

  return (
    <>
      <div className="bg-ink pb-12 text-white">
        <div role="group" aria-label="Filter the menu" className="wrap flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`cursor-pointer rounded-md border px-5 py-2.5 ${filter === f ? "border-matcha bg-matcha font-bold text-ink" : "border-white/50 hover:border-matcha hover:text-matcha"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <nav aria-label="Menu sections" className="sticky top-18 z-20 border-b border-ink/10 bg-paper">
        <ul ref={strip} className="wrap relative flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {shown.map((e) => (
            <li key={e.id} className="shrink-0">
              <a href={`#${e.id}`} aria-current={active === e.id ? "location" : undefined} className="block rounded-full border border-ink/25 px-4 py-2 text-base hover:border-leaf aria-[current]:border-leaf aria-[current]:bg-leaf aria-[current]:text-white">{e.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="wrap grid gap-14 py-14">
        {shown.map((e) => (
          <section key={e.id} id={e.id} className="scroll-mt-40!">
            <h2 className="font-display text-3xl text-maroon">{e.title}</h2>
            {e.section ? <Items section={e.section} /> : <EspressoTable />}
          </section>
        ))}
      </div>
    </>
  );
}
