import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function Electromobility() {
  return (
    <section id="elektromobilita" className="scroll-mt-28 bg-[#0d261f] py-20 text-white sm:py-28">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] items-center gap-10 sm:w-[calc(100%-64px)] lg:grid-cols-[.82fr_1.18fr]">
        <div>
          <SectionHeader
            title={<>Nabíjajte z<br /><span className="text-[#b9dcca]">energii, ktorú máte.</span></>}
            description="Domáce aj firemné nabíjanie 11 kW, 22 kW a 30 kW. Riešenia možno prepojiť s fotovoltaikou aj batériovým úložiskom."
            className="mb-8 [&_h2]:text-5xl [&_p]:mb-0 [&_p]:text-white/70 [&_p]:max-w-[440px]"
          />
          <a href="#kontakt" className="inline-flex items-center gap-2 border-b border-current pb-2 text-sm font-bold">Navrhnúť nabíjanie <ArrowRight className="h-4 w-4" /></a>
        </div>
        <div className="relative h-[330px] sm:h-[500px]"><Image src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1400&q=85" alt="Elektrické auto pri modernej nabíjacej stanici" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" /></div>
      </div>
    </section>
  );
}
