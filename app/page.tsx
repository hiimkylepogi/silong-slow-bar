import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import { HoursTable, OpenStatus } from "@/components/Hours";
import Reviews from "@/components/Reviews";
import SlowBar from "@/components/SlowBar";
import Story from "@/components/Story";
import { espressoBeans, filterBeans } from "@/lib/menu";
import { site } from "@/lib/site";

const stats = [
  { value: `${filterBeans.items.length}+`, label: "Filter beans" },
  { value: `${espressoBeans.length}`, label: "Espresso beans" },
  { value: `${site.rating}★`, label: `${site.reviewCount} Google reviews` },
];

const picks = [
  { name: "Silong Duet", price: "₱260", text: "One coffee, served black and white", src: "/images/silong-duet.jpg", alt: "A black coffee and a white coffee on a wooden board", href: "/menu#sets" },
  { name: "Creamy Adobo Bao", price: "₱320", text: "Chicken adobo, coconut cream, pickled onions", src: "/images/adobo-bao.jpg", alt: "Creamy Adobo Bao with pickled onions and potato chips", href: "/menu#bao" },
  { name: "Crispy Kare-kare Bao", price: "₱300", text: "Pork belly, kare-kare sauce, bagoong mayo", src: "/images/kare-kare-bao.jpg", alt: "Crispy Kare-kare Bao with potato chips", href: "/menu#bao" },
  { name: "Matcha Oat Latte", price: "₱285", text: "Matcha, oat milk, agave", src: "/images/matcha-dark.jpg", alt: "Iced matcha in a glass", href: "/menu#non-coffee" },
];

export default function Home() {
  return (
    <>
      <section id="home" className="@container relative bg-ink text-white">
        <div className="grid pt-18 lg:min-h-[min(46rem,100svh)] lg:grid-cols-[1.12fr_1fr]">
          <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:py-24 lg:pl-[max(2.5rem,calc((100cqw-72rem)/2+2.5rem))]">
            <OpenStatus />
            <h1 className="font-display text-[clamp(2.75rem,1.6rem+4.6vw,5rem)] leading-[1.05] text-balance">Take it slow in Tagaytay.</h1>
            <p className="mt-5 max-w-md text-xl text-white/80">Single-origin coffee, matcha and Filipino comfort food, made for long and quiet afternoons.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/menu" className="rounded-md bg-matcha px-6 py-3 font-bold text-ink hover:bg-white">See the menu</Link>
              <a href={site.directions} target="_blank" rel="noopener noreferrer" className="rounded-md border border-white/50 px-6 py-3 hover:border-matcha hover:text-matcha">Get directions</a>
            </div>
            <dl className="mt-11 flex flex-wrap gap-x-5 gap-y-5 sm:gap-x-9">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-base text-white/80 sm:text-lg">{s.label}</dt>
                  <dd className="font-display text-4xl text-matcha sm:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-h-96 md:min-h-[34rem] lg:min-h-0">
            <Image src="/images/tagaytay-fog.jpg" alt="Tagaytay Fog topped with cream and dried cascara" fill loading="eager" fetchPriority="high" sizes="(width >= 64rem) 48vw, 100vw" className="object-cover" />
            <Link href="/menu#signatures" className="absolute left-4 top-4 rounded-md bg-ink/85 px-3 py-1.5 text-base lg:left-auto lg:right-5 lg:top-5 hover:text-matcha">Tagaytay Fog, ₱245</Link>
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px flex justify-center">
          <a href="#picks" aria-label="Scroll to explore" className="relative grid h-24 w-56 place-items-center">
            <svg viewBox="0 0 224 96" className="absolute inset-0 text-paper" fill="currentColor" aria-hidden="true"><path d="M0 96C44 96 48 8 112 8s68 88 112 88Z" /></svg>
            <span className="absolute top-5 grid size-28 place-items-center text-ink">
              <svg viewBox="0 0 112 112" className="ring-text absolute inset-0" aria-hidden="true">
                <defs><path id="ring" d="M18 56a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" /></defs>
                <text fontSize="11" fill="currentColor"><textPath href="#ring" textLength="222">SCROLL TO EXPLORE</textPath></text>
              </svg>
              <svg viewBox="0 0 56 56" className="size-14 rounded-full bg-ink text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M28 18v20m-7-7 7 7 7-7" /></svg>
            </span>
          </a>
        </div>
      </section>

      <section id="picks" className="wrap pb-16 pt-28">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="h2">A taste of Silong</h2>
          <Link href="/menu" className="py-2 underline underline-offset-4 hover:text-leaf">Full menu →</Link>
        </div>
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-10 md:mx-0 md:grid md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-6 md:overflow-visible md:px-0">
          {picks.map((p) => (
            <li key={p.name} className="w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgb(25_27_22/.12)] sm:w-[45%] md:w-auto">
              <Link href={p.href} className="group block h-full">
                <div className="relative aspect-6/5">
                  <Image src={p.src} alt={p.alt} fill sizes="(width >= 64rem) 280px, (width >= 48rem) 50vw, 78vw" className="object-cover" />
                  <span aria-hidden="true" className="absolute -bottom-6 right-5 grid size-12 place-items-center rounded-full bg-ink text-2xl text-white group-hover:bg-leaf">→</span>
                </div>
                <div className="p-6">
                  <p className="font-display text-3xl">{p.price}</p>
                  <h3 className="mt-1 text-xl font-bold">{p.name}</h3>
                  <p className="text-muted">{p.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Story />

      <SlowBar />

      <section id="reviews" aria-label="Guest reviews" className="wrap py-20">
        <div className="relative isolate overflow-hidden rounded-2xl bg-ink px-5 py-14 text-white sm:px-10">
          <Image src="/images/cascara.jpg" alt="" fill sizes="(width >= 72rem) 1072px, 100vw" className="-z-10 object-cover opacity-25" />
          <Reviews />
        </div>
      </section>

      <section id="gallery" className="wrap pb-20">
        <h2 className="h2 text-center">Slow moments</h2>
        <p className="mt-3 text-center text-muted">Tap a photo to see it larger.</p>
        <Gallery />
      </section>

      <Faq />

      <section id="visit" className="bg-cream py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="h2">Visit us</h2>
            <address className="mt-4 not-italic">{site.address}</address>
            <HoursTable />
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.directions} target="_blank" rel="noopener noreferrer" className="rounded-md bg-ink px-6 py-3 text-white hover:bg-leaf">Get directions</a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="rounded-md border border-ink/40 px-6 py-3 hover:border-leaf hover:text-leaf">Instagram</a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="rounded-md border border-ink/40 px-6 py-3 hover:border-leaf hover:text-leaf">Facebook</a>
            </div>
          </div>
          <iframe src={site.mapEmbed} title={`Map to ${site.listing}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-2xl border-0 lg:h-full" />
        </div>
      </section>
    </>
  );
}
