import Image from "next/image";
import { ArrowRight, BatteryCharging, Sun, ThermometerSun } from "lucide-react";
import SectionHeader from "./SectionHeader";

const services = [
  { title: "Fotovoltika", headline: "Vlastná elektrina zo slnka.", text: "Fotovoltaické riešenia navrhnuté podľa spotreby, dispozície strechy a vašich cieľov.", icon: Sun, image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1100&q=85", href: "#kontakt" },
  { title: "Tepelné čerpadlá", headline: "Efektívne teplo pre domov.", text: "Účinné vykurovanie a príprava teplej vody s nižšou závislosťou od energetických cien.", icon: ThermometerSun, image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1100&q=85", href: "#kontakt" },
  { title: "Nabíjanie elektromobilov", headline: "Inteligentné nabíjanie.", text: "Nabíjačka, ktorá môže používať energiu zo solárnej výroby aj batérie.", icon: BatteryCharging, image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1100&q=85", href: "#elektromobilita" },
];

export default function Services() {
  return (
    <section id="domacnosti" className="scroll-mt-28 bg-[#fbfcfa] py-20 sm:py-28">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-64px)]">
        <SectionHeader
          title={<>Jedno riešenie.<br /><span>Viac možností.</span></>}
          description="Od prvého návrhu až po uvedenie do prevádzky vám pomôžeme vybrať energetickú kombináciu podľa vášho domu."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="group relative h-[390px] overflow-hidden text-white lg:h-[520px]">
                <Image src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a21]/95 via-[#0b2a21]/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                  <Icon className="mb-8 h-7 w-7 text-emerald-400" />
                  <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/70">{item.title}</p>
                  <h3 className="mb-4 text-3xl font-semibold leading-tight tracking-[-1.5px]">{item.headline}</h3>
                  <p className="min-h-14 max-w-[310px] text-sm leading-6 text-white/75">{item.text}</p>
                  <a href={item.href} className="mt-6 inline-flex items-center gap-2 text-xs font-bold">Preskúmať možnosť <ArrowRight className="h-4 w-4" /></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
