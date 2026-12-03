import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0d261f] text-white">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-14 sm:w-[calc(100%-64px)] sm:py-16">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" aria-label="enefree – domov"><Image src="/logo/logo.svg" alt="enefree" width={112} height={30} /></a>
            <p className="mt-6 max-w-[230px] text-sm leading-6 text-white/65">Sme pripravení poradiť a nájsť riešenie pre váš projekt.</p>
          </div>
          <div>
            <h3 className="mb-5 text-sm font-semibold">Obchodný kontakt</h3>
            <p className="mb-2 text-xs text-white/50">Telefón</p>
            <a href="tel:+421907817683" className="mb-5 block text-sm hover:text-emerald-400">+421 907 817 683</a>
            <p className="mb-2 text-xs text-white/50">Email</p>
            <a href="mailto:info@enefree.eu" className="text-sm hover:text-emerald-400">info@enefree.eu</a>
          </div>
          <div>
            <h3 className="mb-5 text-sm font-semibold">Kontakt na backoffice</h3>
            <p className="mb-2 text-xs text-white/50">Telefón</p>
            <a href="tel:+421948025347" className="mb-5 block text-sm hover:text-emerald-400">+421 948 025 347</a>
            <p className="mb-2 text-xs text-white/50">Email</p>
            <a href="mailto:backoffice@enefree.eu" className="text-sm hover:text-emerald-400">backoffice@enefree.eu</a>
          </div>
        </div>
        <div className="grid gap-6 pt-8 text-xs leading-6 text-white/55 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="mb-1 font-semibold text-white">Fakturácia</p>
            <p><strong className="text-white/80">ZA FACILITY, s. r. o.</strong><br />Jánošíkova 276/6, 010 01 Žilina, Slovensko<br /><strong>IČO:</strong> 52132811 &nbsp; <strong>DIČ:</strong> 2120905347 &nbsp; <strong>IČ DPH:</strong> SK2120905347</p>
          </div>
          <div className="flex items-center justify-between gap-6 sm:justify-end"><span>© 2026 enefree</span><a href="#top" className="text-white">Späť hore ↑</a></div>
        </div>
      </div>
    </footer>
  );
}
