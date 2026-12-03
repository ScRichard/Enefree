"use client";

import { useState } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import SectionHeader from "./SectionHeader";

export function Grants() {
  return (
    <section id="dotacie" className="scroll-mt-28 bg-emerald-400 py-20 text-emerald-950 sm:py-24">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] items-end gap-8 sm:w-[calc(100%-64px)] lg:grid-cols-2">
        <SectionHeader
          title={<>Môžete mať nárok<br /><span>aj na podporu.</span></>}
          className="[&_h2]:text-5xl"
        />
        <div className="max-w-[470px] lg:justify-self-end">
          <p className="mb-5 leading-7">Pre občanov môžu existovať podpory na fotovoltaiku aj tepelné čerpadlá. Podmienky, výška podpory aj dostupnosť sa menia.</p>
          <a href="https://zelenadomacnostiam.sk/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-current pb-2 text-sm font-bold">Overiť aktuálne podmienky <ArrowRight className="h-4 w-4" /></a>
          <small className="mt-5 block text-[10px] opacity-70">Informácie nie sú záväzné; pred publikovaním alebo investíciou vždy overte aktuálne pravidlá.</small>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="o-nas" className="scroll-mt-28 bg-white py-24 sm:py-36">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-64px)]">
        <SectionHeader
          title={<>Čistá energia<br />nie je luxus. <span>Je to rozhodnutie.</span></>}
          description="Premýšľame v súvislostiach: spotrebe, technológii, budúcnosti budovy aj nákladoch. Preto navrhujeme riešenia, ktoré dávajú zmysel aj po začatí prevádzky."
        />
      </div>
    </section>
  );
}

export function Contact() {
  const [interest, setInterest] = useState("Fotovoltika");

  return (
    <section id="kontakt" className="scroll-mt-28 bg-slate-100 py-20 sm:py-24">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] gap-10 sm:w-[calc(100%-64px)] lg:grid-cols-[.72fr_1.28fr] lg:items-start">
        <div>
          <SectionHeader
            title={<>Máte záujem?<br /><span>Poradíme vám.</span></>}
            description="Máte záujem o fotovoltiku a energetické riešenia na mieru? Pošlite nám e-mail s informáciami o službách, o ktoré máte záujem, a náš tím vás čo najskôr kontaktuje."
            className="mb-8 [&_h2]:text-5xl"
          />
          <a href="mailto:info@enefree.eu" className="mb-6 inline-flex items-center gap-2 border-b border-slate-800 pb-2 text-sm font-bold text-slate-900">Napísať e-mail <ArrowRight className="h-4 w-4" /></a>
          <div className="grid gap-4 border-t border-slate-300 pt-5 sm:grid-cols-2 lg:grid-cols-1">
            <a href="mailto:info@enefree.eu" className="flex items-center gap-3 text-sm"><Mail className="h-4 w-4 text-emerald-700" /><strong>info@enefree.eu</strong></a>
            <a href="tel:+421907817683" className="flex items-center gap-3 text-sm"><Phone className="h-4 w-4 text-emerald-700" /><strong>+421 907 817 683</strong></a>
          </div>
        </div>

        <form action="mailto:info@enefree.eu" method="post" encType="text/plain" className="grid gap-4 rounded-[12px] bg-white p-5 shadow-[0_12px_40px_rgba(15,45,32,.06)] sm:grid-cols-2 sm:p-8">
          <p className="text-xs text-slate-500 sm:col-span-2"><span className="font-bold text-red-600">*</span> Povinné polia</p>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-800">Meno a priezvisko <span className="text-red-600">*</span></span>
            <input name="Meno a priezvisko" required placeholder="Vaše meno" className="h-12 w-full rounded-[12px] border border-slate-300 px-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-800">Telefón <span className="text-red-600">*</span></span>
            <input name="Telefón" type="tel" required placeholder="+421" className="h-12 w-full rounded-[12px] border border-slate-300 px-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold text-slate-800">E-mail</span>
            <input name="E-mail" type="email" required placeholder="vas@email.sk" className="h-12 w-full rounded-[12px] border border-slate-300 px-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
          </label>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 block text-sm font-semibold text-slate-800">Zaujíma ma</legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Zaujímam sa o">
              {["Fotovoltika", "Tepelné čerpadlo", "Elektromobilita", "Riešenie pre firmu", "Poradenstvo"].map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={interest === option}
                  onClick={() => setInterest(option)}
                  className={`min-h-11 cursor-pointer rounded-[12px] border px-4 text-sm font-semibold transition ${interest === option ? "border-emerald-700 bg-emerald-50 text-emerald-950" : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"}`}
                >
                  {option}
                </button>
              ))}
            </div>
            <input type="hidden" name="Zaujíma ma" value={interest} />
          </fieldset>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold text-slate-800">Správa</span>
            <textarea name="Správa" rows={4} placeholder="Napíšte nám stručný popis vašej situácie..." className="w-full resize-y rounded-[12px] border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
          </label>
          <div className="space-y-3 sm:col-span-2">
            <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
              <input name="GDPR súhlas" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
              <span>Súhlasím so spracovaním osobných údajov na účel spracovania tejto požiadavky. <strong className="text-slate-900"><span className="text-red-600">*</span> Povinné</strong></span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
              <input name="Marketingový súhlas" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
              <span>Súhlasím s oslovením e-mailom v rámci marketingových ponúk.</span>
            </label>
          </div>
          <button type="submit" className="flex h-12 items-center justify-center gap-3 rounded-[12px] bg-emerald-500 px-5 text-sm font-bold text-emerald-950 transition hover:-translate-y-0.5 sm:col-span-2 sm:w-fit">
            Odoslať správu <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
