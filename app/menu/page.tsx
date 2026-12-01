import type { Metadata } from "next";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <div className="bg-ink pb-7 pt-32 text-white">
        <div className="wrap">
          <h1 className="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-tight">Menu</h1>
          <p className="mt-2 max-w-xl text-white/80">Prices in Philippine pesos, taken from a photo of the printed menu. Items marked ✱ are starred on that menu. Prices and availability may change, and anyone with allergies should confirm ingredients with the shop.</p>
        </div>
      </div>
      <MenuBrowser />
    </>
  );
}
