import Image from "next/image";
import { ArrowRight, BatteryCharging, Building2, ThermometerSun, Zap } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function Business() {
  const features = [
    { icon: Building2, label: "Komerčné a priemyselné FVE" },
    { icon: BatteryCharging, label: "Batériové úložiská" },
    { icon: Zap, label: "Nabíjacia infraštruktúra" },
    { icon: ThermometerSun, label: "Priemyselné tepelné riešenia" },
  ];

  return (
    <section id="firmy" className="scroll-mt-28 bg-slate-100 py-20 sm:py-28">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-64px)] lg:grid-cols-[1.12fr_.88fr]">
        <div className="relative min-h-[430px] lg:min-h-[560px]"><Image src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=85" alt="Priemyselná budova s fotovoltaickou strechou" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
        <div className="bg-[#15372b] p-8 text-white sm:p-14 lg:p-[68px]">
          <SectionHeader
            title={<>Energia ako<br /><span className="text-[#cfe9d9]">konkurencná výhoda.</span></>}
            description="Navrhneme rozsah výroby, ukladania a nabíjania podľa prevádzky, spotreby aj plánov rastu."
            className="mb-7 [&_h2]:text-5xl [&_p]:text-white/70 [&_p]:max-w-[430px]"
          />
          <div className="mb-8 divide-y divide-white/10">
            {features.map(({ icon: Icon, label }) => <div key={label} className="flex min-h-12 items-center gap-3 text-sm"><Icon className="h-5 w-5 text-emerald-400" />{label}</div>)}
          </div>
          <a href="#kontakt" className="inline-flex items-center gap-2 border-b border-current pb-2 text-sm font-bold">Poradiť sa o firme <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
