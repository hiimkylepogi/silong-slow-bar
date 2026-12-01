import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink pb-20 text-white md:pb-0">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1.3fr_1fr]">
        <div>
          <Image src="/images/silong-logo-light.png" alt={site.name} width={1600} height={738} sizes="180px" className="h-16 w-auto" />
          <p className="mt-4 max-w-60 text-white/75">Slow coffee and Filipino comfort food in Tagaytay.</p>
        </div>
        <div>
          <h2 className="font-display text-xl">Explore</h2>
          <ul className="mt-2">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block py-1.5 text-white/75 hover:text-matcha">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl">Address</h2>
          <p className="mt-3 text-white/75">{site.address}</p>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-matcha underline underline-offset-4">Open in Google Maps</a>
        </div>
        <div>
          <h2 className="font-display text-xl">Follow</h2>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-white/75 hover:text-matcha">Instagram @silongtagaytay</a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="block py-2 text-white/75 hover:text-matcha">Facebook</a>
        </div>
      </div>
      <div className="wrap"><p className="border-t border-white/15 py-6 text-center text-base text-white/70">
        Unofficial portfolio concept. Not affiliated with or endorsed by Silong. Name, logo and photos belong to their owners. Check details with the shop before visiting.
      </p></div>
    </footer>
  );
}
