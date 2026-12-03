import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <>
      <section className="relative h-[650px] overflow-hidden text-white sm:h-[760px]">
        <Image src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=2200&q=90" alt="Fotovoltická elektráreň na moderne postavenom dome" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,29,22,.92)_0%,rgba(8,29,22,.66)_43%,rgba(8,29,22,.12)_100%),linear-gradient(0deg,rgba(8,29,22,.3),transparent_45%)]" />
        <div className="relative mx-auto flex h-full w-[calc(100%-32px)] max-w-[1180px] items-center sm:w-[calc(100%-64px)]">
          <div className="max-w-[660px] pt-10 sm:pt-16">
            <h1 className="mb-7 text-5xl font-semibold leading-[.98] tracking-[-4px] text-balance sm:text-7xl lg:text-[88px]">Budúcnosť<br />energie je <span>u vás.</span></h1>
            <p className="mb-8 max-w-[520px] text-base leading-7 text-white/82 sm:text-lg">Komplexná fotovoltaika, tepelné čerpadlá a inteligentné využitie energie pre domácnosti aj firmy.</p>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <a href="#kontakt" className="flex h-[52px] items-center gap-3 rounded-[12px] bg-emerald-400 px-6 text-sm font-bold text-emerald-950 transition hover:-translate-y-0.5">Navrhnúť riešenie <ArrowRight className="h-5 w-5" /></a>
              <a href="#domacnosti" className="flex items-center gap-3 border-b border-current pb-2 text-sm font-bold">Preskúmať riešenia <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
