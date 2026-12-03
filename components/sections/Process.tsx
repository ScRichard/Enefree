import SectionHeader from "./SectionHeader";

export default function Process() {
  const steps = [
    ["Porozumieme sa", "Počúvame vaše potreby a vysvetlíme možnosti jasne."],
    ["Navrhneme systém", "Analyzujeme spotrebu a pripravíme technicky vhodnú variantu."],
    ["Zrealizujeme projekt", "Koordinujeme dokumentáciu, dodávky a samotnú montáž."],
    ["Postaráme sa o výsledok", "Pomôžeme spustiť systém a vysvetlíme jeho prevádzku."],
  ];

  return (
    <section id="poradenstvo" className="scroll-mt-28 bg-white py-20 sm:py-28">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-64px)]">
        <SectionHeader
          title={<>Od prvého rozhovoru<br /><span>k fungujúcemu riešeniu.</span></>}
        />
        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-0">
          {steps.map(([title, text], index) => (
            <li key={title} className="relative md:pr-8">
              {index < steps.length - 1 && (
                <div className="absolute left-7 top-7 hidden h-px w-[calc(100%-28px)] bg-slate-200 md:block" aria-hidden="true" />
              )}
              <div className="relative z-10 grid h-14 w-14 place-items-center rounded-[12px] border border-emerald-700/20 bg-emerald-50 text-sm font-bold text-emerald-800">
                0{index + 1}
              </div>
              <div className="mt-5 border-l border-slate-200 pl-5 md:border-l-0 md:pl-0">
                <h3 className="mb-3 text-xl font-semibold leading-tight tracking-[-1px]">{title}</h3>
                <p className="max-w-[250px] text-sm leading-6 text-slate-500">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
