import Link from "next/link";
import { site } from "@/lib/site";

/** Phone-only shortcuts to the two main actions. */
export default function MobileBar() {
  const cls = "flex-1 rounded-md py-3 text-center font-bold";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-white/15 bg-ink px-5 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden">
      <Link href="/menu" className={`${cls} border border-white/50 text-white`}>Menu</Link>
      <a href={site.directions} target="_blank" rel="noopener noreferrer" className={`${cls} bg-matcha text-ink`}>Directions</a>
    </nav>
  );
}
