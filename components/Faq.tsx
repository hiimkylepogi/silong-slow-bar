import Image from "next/image";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faqs" className="wrap grid gap-10 pb-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <div>
        <h2 className="h2">Good to know</h2>
        <p className="mt-3 text-muted">Answers from the shop&apos;s Instagram FAQs.</p>
        <div className="mt-8 grid max-w-sm grid-cols-2 gap-3">
          <div className="relative aspect-3/4 overflow-hidden rounded-xl">
            <Image src="/images/faq-pet.jpg" alt="A fluffy white dog sitting outside the cafe" fill sizes="190px" className="object-cover object-top" />
          </div>
          <div className="relative aspect-3/4 overflow-hidden rounded-xl">
            <Image src="/images/faq-boards.jpg" alt="Glasses and a dripper on Silong boards" fill sizes="190px" className="object-cover" />
          </div>
        </div>
      </div>
      <div className="border-t border-ink/20">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group border-b border-ink/20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-2xl hover:text-leaf [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="text-3xl text-maroon transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
            </summary>
            <div className="pb-6">
              {f.a.map((p) => <p key={p} className="mt-2 max-w-prose leading-relaxed text-muted first:mt-0">{p}</p>)}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
