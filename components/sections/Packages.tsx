"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import demoCatalog from "../../testapi.json";

type PackageCard = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  features: string[];
  basePrice: number;
  currency: string;
};

export default function Packages() {
  const packages = (demoCatalog as unknown as { packages: PackageCard[] }).packages;
  const formatPrice = (price: number, currency: string) => new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <section id="balicky" className="scroll-mt-28 bg-[#fbfcfa] py-20 sm:py-28">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-64px)]">
        <SectionHeader
          title={<>Energetické <span>balíčky.</span></>}
          description="Zvoľte typ riešenia a postupne si nastavte parametre podľa vašich potrieb."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          {packages.map(({ id, title, description, features, href, image, basePrice, currency }) => (
            <article key={id} className="group grid min-h-[360px] overflow-hidden border rounded-[12px] border-slate-200 bg-white transition hover:border-emerald-700/40">
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <Image src={image} alt={title} fill sizes="(max-width: 1024px) 100vw, 590px" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 backdrop-blur">Balík na mieru</span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <h3 className="text-3xl font-semibold tracking-[-1.5px] text-slate-950">{title}</h3>
                  <div className="shrink-0 text-right"><span className="block text-xs text-slate-400">od</span><strong className="text-xl text-emerald-800">{formatPrice(basePrice, currency)}</strong></div>
                </div>
                <p className="max-w-[480px] leading-7 text-slate-500">{description}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{feature}
                    </li>
                  ))}
                </ul>
                <Link href={href} className="mt-8 flex h-12 w-fit cursor-pointer items-center gap-3 rounded-[12px] bg-emerald-500 px-5 text-sm font-bold text-emerald-950 transition hover:-translate-y-0.5">
                  Vybrať riešenie <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
