"use client";
import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  { src: "/images/bao-series.jpg", alt: "A crispy bao held in two hands", w: 1500, h: 1090, cls: "lg:col-span-2" },
  { src: "/images/grinder.jpg", alt: "Wooden lid with the Silong logo", w: 1500, h: 1875, cls: "" },
  { src: "/images/latte.jpg", alt: "Layered coffee in a ribbed glass", w: 1080, h: 730, cls: "" },
  { src: "/images/tables.jpg", alt: "Wooden tables on a terracotta floor", w: 1500, h: 804, cls: "lg:col-span-2" },
  { src: "/images/lime-foam.jpg", alt: "Iced coffee topped with foam and citrus zest", w: 1220, h: 1400, cls: "" },
  { src: "/images/hand-latte.jpg", alt: "A hand resting on a glass of latte", w: 1140, h: 1260, cls: "" },
];

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [p, setP] = useState(photos[0]);
  return (
    <>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {photos.map((photo) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Enlarge photo: ${photo.alt}`}
            onClick={() => { setP(photo); dialog.current?.showModal(); }}
            className={`group relative h-56 cursor-pointer overflow-hidden rounded-xl sm:h-72 ${photo.cls}`}
          >
            <Image src={photo.src} alt="" fill sizes="(width >= 64rem) 440px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[92dvh] max-w-[92vw] overflow-visible bg-transparent"
      >
        <Image src={p.src} alt={p.alt} width={p.w} height={p.h} className="max-h-[80dvh] w-auto rounded-xl object-contain" sizes="92vw" />
        <form method="dialog" className="mt-3 text-center">
          <button className="cursor-pointer rounded-md bg-white px-5 py-2.5 text-ink">Close</button>
        </form>
      </dialog>
    </>
  );
}
