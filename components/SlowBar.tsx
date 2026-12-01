import Image from "next/image";
import Link from "next/link";

const steps = [
  { title: "Choose your beans", text: "Start with the Silong Blend, with notes of hazelnut, caramel, dried berries and dark chocolate, or pick a single origin.", src: "/images/beans.jpg", alt: "Coffee beans poured into a dosing cup", pos: "object-[50%_40%]" },
  { title: "Choose your brew", text: "Have it black, white or as a filter coffee. Can't decide? The Silong Duet serves one coffee two ways.", src: "/images/drippers.jpg", alt: "Three pour-over drippers on the slow bar", pos: "" },
  { title: "Slow down", text: "Take a seat and let the cup take its time. The bar is here for walk-ins and long conversations.", src: "/images/cup.jpg", alt: "A foam-topped coffee on a wooden table", pos: "" },
];

export default function SlowBar() {
  return (
    <section id="slow-bar" className="bg-ink py-20 text-white">
      <div className="wrap">
        <h2 className="h2"><span lang="fil">Silong ka muna.</span></h2>
        <p className="mt-4 max-w-xl text-xl text-white/80">“Take shelter for a while.” Here is how the slow bar works.</p>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[7rem_1fr] gap-5 md:block">
              <div className="relative aspect-3/4 overflow-hidden rounded-xl md:aspect-5/4">
                <Image src={s.src} alt={s.alt} fill sizes="(width >= 48rem) 360px, 112px" className={`object-cover ${s.pos}`} />
              </div>
              <div className="self-center md:mt-5">
                <h3 className="font-display text-2xl"><span className="mr-2 text-matcha">{i + 1}.</span>{s.title}</h3>
                <p className="mt-2 text-white/80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link href="/menu#classics" className="mt-10 inline-block rounded-md bg-matcha px-6 py-3 font-bold text-ink hover:bg-white">See the beans</Link>
      </div>
    </section>
  );
}
