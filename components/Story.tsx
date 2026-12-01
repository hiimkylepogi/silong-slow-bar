import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** The shop's own words, from its "Our Story" Instagram post (31 Aug 2026). */
export default function Story() {
  return (
    <section id="about" className="bg-wine py-20 text-white">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 className="h2">Our story</h2>
          <blockquote cite={site.story}>
            <p className="mt-5 font-display text-2xl leading-snug text-balance">Silong Slow Bar was created from our love for slow coffee, Filipino culture, and the simple moments that bring people together.</p>
            <p className="mt-5 max-w-prose leading-relaxed text-white/90">We believe that every cup of coffee is more than just a drink. It is an opportunity to slow down, connect, and appreciate the craft behind what we enjoy.</p>
            <p className="mt-4 max-w-prose leading-relaxed text-white/90">We intentionally source local beans and prepare each cup with care, creating a coffee experience that feels both thoughtful and familiar. Our space is designed to feel warm and welcoming, like a quiet corner of home where you can pause, have a conversation, or simply enjoy a moment to yourself.</p>
            <p className="mt-4 max-w-prose leading-relaxed text-white/90">At the heart of Silong is our desire to build a community through coffee. We hope to share stories, encourage curiosity, and make specialty coffee feel approachable without losing the craftsmanship behind it.</p>
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/menu" className="rounded-md bg-white px-6 py-3 text-wine hover:bg-matcha hover:text-ink">Explore the menu</Link>
            <a href={site.story} target="_blank" rel="noopener noreferrer" className="px-4 py-3 underline underline-offset-4 hover:text-matcha">Read it on Instagram</a>
          </div>
        </div>
        <div className="relative aspect-5/4 w-full max-w-xl lg:ml-auto lg:aspect-square">
          <div className="absolute inset-y-0 right-0 w-[82%] overflow-hidden rounded-2xl">
            <Image src="/images/interior.jpg" alt="Silong interior with a capiz chandelier and carved wooden railing" fill sizes="(width >= 64rem) 440px, 80vw" className="object-cover" />
          </div>
          <div className="absolute bottom-[12%] left-0 aspect-square w-[38%] overflow-hidden rounded-2xl border-4 border-wine">
            <Image src="/images/lamps.jpg" alt="Warm lamps beside woven wall panels" fill sizes="(width >= 64rem) 220px, 40vw" className="object-cover object-left" />
          </div>
        </div>
      </div>
    </section>
  );
}
