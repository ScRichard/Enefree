"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  ["Balíčky", "#balicky"],
  ["Domácnosti", "#domacnosti"],
  ["Firmy", "#firmy"],
  ["Poradenstvo", "#poradenstvo"],
  ["Elektromobilita", "#elektromobilita"],
  ["Dotácie", "#dotacie"],
  ["O nás", "#o-nas"],
  ["Kontakt", "#kontakt"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        setActiveSection("#kontakt");
        return;
      }

      const marker = window.innerHeight * 0.28;
      let current = "";

      navigation.forEach(([, href]) => {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = href;
        }
      });

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-30 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="mx-auto flex h-[68px] w-full max-w-[1180px] items-center rounded-[12px] border-1 border-slate-900/10 bg-white/95 px-4 text-slate-900 shadow-[0_14px_40px_rgba(15,45,32,.14)] ring-1 ring-white/80 backdrop-blur-xl sm:px-6">
        <a href="#top" aria-label="enefree – domov" className="mr-auto flex items-center">
          <Image src="/logo/logo-black.svg" alt="enefree" width={112} height={30} priority />
        </a>

        <nav aria-label="Hlavná navigácia" className="hidden items-center gap-7 lg:flex">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setActiveSection(href)} aria-current={activeSection === href ? "page" : undefined} className={`text-[12px] font-medium transition-colors ${activeSection === href ? "text-emerald-700" : "text-slate-600 hover:text-emerald-700"}`}>
              {label}
            </a>
          ))}
        </nav>

        <a href="/prihlasit-sa" className="ml-7 hidden h-10 items-center gap-2 rounded-[12px] bg-emerald-600 px-4 text-xs font-bold text-white shadow-[0_5px_15px_rgba(5,150,105,.20)] transition hover:bg-emerald-700 lg:flex">
          Prihlásiť sa
        </a>

        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Zavrieť menu" : "Otvoriť menu"} className="grid h-11 w-11 place-items-center rounded-[10px] text-slate-800 lg:hidden">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobilná navigácia" className="mx-auto mt-2 grid w-full max-w-[1180px] rounded-[12px] border-1 border-slate-900/10 bg-white px-5 py-3 text-slate-900 shadow-xl lg:hidden">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={activeSection === href ? "page" : undefined} className={`flex min-h-12 items-center border-b border-slate-100 text-sm ${activeSection === href ? "font-bold text-emerald-700" : "text-slate-700"}`}>
              {label}
            </a>
          ))}
          <a href="/prihlasit-sa" onClick={() => setMenuOpen(false)} className="mt-2 flex min-h-12 items-center justify-center rounded-[12px] bg-emerald-600 text-sm font-bold text-white">
            Prihlásiť sa
          </a>
        </nav>
      )}
    </header>
  );
}
