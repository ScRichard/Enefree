"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [returnTo, setReturnTo] = useState("/");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("returnTo") ?? "/";
    setReturnTo(value.startsWith("/") && !value.startsWith("//") ? value : "/");
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.assign(returnTo);
  };

  return (
    <main className="grid min-h-screen bg-[#f4f7f5] lg:grid-cols-[1fr_1fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85"
          alt="Fotovoltická energia"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d261f]/85 to-[#0d261f]/20" />
        <Link href="/" className="absolute left-10 top-8"><Image src="/logo/logo.svg" alt="enefree" width={112} height={30} /></Link>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px]">
          <Link href={returnTo} className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700"><ArrowLeft className="h-4 w-4" />Späť</Link>
          <div className="mb-8 lg:hidden"><Image src="/logo/logo.svg" alt="enefree" width={112} height={30} /></div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Zákaznícky portál</p>
          <h1 className="mb-3 text-4xl font-semibold tracking-[-3px] text-slate-950">Prihlásenie</h1>
          <p className="mb-8 leading-7 text-slate-500">Prihláste sa do vášho účtu enefree.</p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-800">E-mail</span>
              <input type="email" name="email" autoComplete="email" required placeholder="vas@email.sk" className="h-13 w-full rounded-[12px] border border-slate-300 bg-white px-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-800">Heslo</span>
              <input type="password" name="password" autoComplete="current-password" required placeholder="Vaše heslo" className="h-13 w-full rounded-[12px] border border-slate-300 bg-white px-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
            </label>
            <div className="flex items-center justify-between gap-4 text-sm">
              <label className="flex items-center gap-2 text-slate-600"><input type="checkbox" className="h-4 w-4 accent-emerald-600" />Zapamätať si</label>
              <a href="#" className="font-semibold text-emerald-700">Zabudnuté heslo?</a>
            </div>
            <button type="submit" className="flex h-13 w-full items-center justify-center gap-3 rounded-[12px] bg-emerald-500 px-5 text-sm font-bold text-emerald-950 transition hover:-translate-y-0.5">Prihlásiť sa <ArrowRight className="h-4 w-4" /></button>
          </form>
        </div>
      </section>
    </main>
  );
}
