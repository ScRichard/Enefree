"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import demoCatalog from "../../testapi.json";

type Option = { value: string; label: string; default?: boolean; price?: number };
type ChoiceField = { key: string; value: boolean; label: string; default?: boolean; price?: number };
type FormField = { key: string; label: string; type: "text" | "email" | "tel" | "textarea"; required?: boolean; placeholder?: string; default?: string };
type PaymentChoice = { value: string; label: string; default?: boolean };
type PaymentConsent = { key: string; label: string; required?: boolean };
type PaymentConfig = { title: string; accountChoices: PaymentChoice[]; paymentMethods: PaymentChoice[]; consents: PaymentConsent[] };
type Step = {
  id: string;
  title: string;
  description?: string;
  component: "choice" | "range" | "form" | "summary";
  selection?: "single" | "multiple";
  columns?: number;
  field?: string;
  min?: number;
  max?: number;
  step?: number;
  default?: number;
  pricePerUnit?: number;
  options?: Option[];
  fields?: ChoiceField[];
  formFields?: FormField[];
  optionsByField?: Record<string, Record<string, Option[]>>;
  payment?: PaymentConfig;
};
type SummaryItem = { field: string; label: string; suffix?: string; calculation?: "panel-count"; dependsOn?: string; panelWatts?: number };
type Schema = { id: string; title: string; eyebrow: string; submitLabel: string; basePrice?: number; currency?: string; steps: Step[]; summary: SummaryItem[] };

export default function JsonConfigurator({ slug }: { slug: string }) {
  const [schema, setSchema] = useState<Schema | null>(null);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setStep(1);
    setSubmitted(false);
    setNotFound(false);

    const data = (demoCatalog as unknown as { configurators: Record<string, Schema> }).configurators[slug] ?? null;
    if (!data) {
      setSchema(null);
      setNotFound(true);
      setValues({});
      return;
    }

    const initial: Record<string, string | boolean> = {};
    data.steps.forEach((item) => {
      if (item.component === "range" && item.field) {
        initial[item.field] = String(item.default ?? item.min ?? 0);
      }
      if (item.field && item.options) {
        initial[item.field] = item.options.find((option) => option.default)?.value ?? item.options[0]?.value ?? "";
      }
      if (item.field && item.optionsByField) {
        const controllingField = Object.keys(item.optionsByField)[0];
        const controllingValue = String(initial[controllingField] ?? "");
        const options = item.optionsByField[controllingField]?.[controllingValue] ?? [];
        initial[item.field] = options.find((option) => option.default)?.value ?? options[0]?.value ?? "";
      }
      item.fields?.forEach((field) => { initial[field.key] = field.default ?? false; });
      item.formFields?.forEach((field) => { initial[field.key] = field.default ?? ""; });
      if (item.payment) {
        initial.checkoutMode = item.payment.accountChoices.find((choice) => choice.default)?.value ?? item.payment.accountChoices[0]?.value ?? "guest";
        initial.paymentMethod = item.payment.paymentMethods.find((choice) => choice.default)?.value ?? item.payment.paymentMethods[0]?.value ?? "";
        initial.accountEmail = "";
        initial.accountPassword = "";
        item.payment.consents.forEach((consent) => { initial[consent.key] = false; });
      }
    });
    setValues(initial);
    setSchema(data);
  }, [slug]);

  if (!schema) return <main className="min-h-[70vh] bg-[#f6f8f6] pt-28"><div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 text-slate-500 sm:w-[calc(100%-64px)]">{notFound ? "Konfigurátor nebol nájdený." : "Načítavam konfigurátor…"}</div></main>;

  const current = schema.steps[step - 1];
  const totalSteps = schema.steps.length;

  const optionsFor = (item: Step) => {
    if (!item.optionsByField) return item.options ?? [];
    const controllingField = Object.keys(item.optionsByField)[0];
    const controllingValue = String(values[controllingField] ?? "");
    return item.optionsByField[controllingField]?.[controllingValue] ?? item.options ?? [];
  };

  const selectSingle = (item: Step, option: Option) => {
    if (!item.field) return;
    setValues((currentValues) => {
      const next = { ...currentValues, [item.field!]: option.value };
      if (option.value === "Firma" || option.value === "Domácnosť / malá firma") {
        schema.steps.forEach((stepItem) => {
          if (stepItem.optionsByField?.[item.field!]) {
            const options = stepItem.optionsByField[item.field!] [option.value] ?? [];
            if (stepItem.field) next[stepItem.field] = options.find((entry) => entry.default)?.value ?? options[0]?.value ?? "";
          }
        });
      }
      return next;
    });
  };

  const displayValue = (item: SummaryItem) => {
    if (item.calculation === "panel-count") {
      const power = String(values[item.dependsOn ?? "power"] ?? "10 kW");
      const wattage = item.panelWatts ?? 550;
      const raw = Math.round(Number(power.replace(" kW", "")) * 1000 / wattage);
      const panels = raw % 2 === 0 ? raw : raw + 1;
      return `${panels} × ${wattage} Wp`;
    }
    const value = values[item.field];
    const displayed = typeof value === "boolean" ? (value ? "Áno" : "Nie") : String(value ?? "—");
    return item.suffix && displayed !== "—" ? `${displayed}${item.suffix}` : displayed;
  };

  const submit = () => {
    const requiredFields = schema.steps.flatMap((item) => item.formFields ?? []).filter((field) => field.required);
    const missing = requiredFields.find((field) => !String(values[field.key] ?? "").trim());
    if (missing) {
      const contactStep = schema.steps.findIndex((item) => item.formFields?.some((field) => field.key === missing.key));
      if (contactStep >= 0) setStep(contactStep + 1);
      return;
    }

    const hasInstallation = Boolean(values.installation);

    const paymentStep = schema.steps.find((item) => item.payment);
    const payment = hasInstallation ? undefined : paymentStep?.payment;
    if (payment) {
      const missingConsent = payment.consents.find((consent) => consent.required && !values[consent.key]);
      if (missingConsent) {
        setStep(schema.steps.indexOf(paymentStep!) + 1);
        return;
      }

    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
    }, 400);
  };

  const formatPrice = (price: number) => new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency: schema.currency ?? "EUR",
    maximumFractionDigits: 0,
  }).format(price);

  const calculateTotal = () => {
    let total = schema.basePrice ?? 0;

    schema.steps.forEach((item) => {
      if (item.selection === "multiple") {
        item.fields?.forEach((field) => {
          if (values[field.key]) total += field.price ?? 0;
        });
      } else if (item.component === "range" && item.field) {
        const selected = Number(values[item.field] ?? item.min ?? 0);
        total += selected * (item.pricePerUnit ?? 0);
      } else if (item.field) {
        const selected = String(values[item.field] ?? "");
        const directOption = item.options?.find((option) => option.value === selected);
        const dependentOptions = item.optionsByField
          ? Object.entries(item.optionsByField).flatMap(([sourceField, optionsByValue]) =>
              optionsByValue[String(values[sourceField] ?? "")] ?? [])
          : [];
        const selectedOption = directOption ?? dependentOptions.find((option) => option.value === selected);
        total += selectedOption?.price ?? 0;
      }
    });

    return total;
  };

  const gridClass = current.columns === 4 ? "sm:grid-cols-4" : current.columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <main className="min-h-screen bg-[#f6f8f6] pt-28">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] pb-16 sm:w-[calc(100%-64px)]">
        <div className="mb-6"><Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700"><ArrowLeft className="h-4 w-4" />Späť na web</Link></div>
        <div className="overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,45,32,.08)]">
          <header className="flex min-h-24 items-center justify-between border-b border-slate-200 px-5 py-5 sm:px-10">
            <div><p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">{schema.eyebrow}</p><h1 className="text-3xl font-semibold tracking-[-2px] text-slate-950 sm:text-4xl">{schema.title}</h1></div>
            <span className="text-sm font-semibold text-slate-500">{String(step).padStart(2, "0")} / {String(totalSteps).padStart(2, "0")}</span>
          </header>
          <div className="h-1 bg-slate-100"><div className="h-full bg-emerald-500 transition-[width] duration-300" style={{ width: `${step / totalSteps * 100}%` }} /></div>

          <div>
            <div className="min-h-[420px] p-5 sm:p-10">
              <p className="mb-5 text-lg font-semibold">{current.title}</p>
              {current.description && <p className="mb-5 max-w-xl leading-7 text-slate-600">{current.description}</p>}

              {current.component === "form" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {current.formFields?.map((field) => (
                    <label key={field.key} className={field.type === "textarea" ? "block sm:col-span-2" : "block"}>
                      <span className="mb-2 block text-sm font-semibold text-slate-800">{field.label}{field.required && <span className="text-red-600"> *</span>}</span>
                      {field.type === "textarea" ? (
                        <textarea required={field.required} value={String(values[field.key] ?? "")} onChange={(event) => setValues((next) => ({ ...next, [field.key]: event.target.value }))} rows={4} placeholder={field.placeholder} className="w-full resize-y rounded-[12px] border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
                      ) : (
                        <input required={field.required} type={field.type} value={String(values[field.key] ?? "")} onChange={(event) => setValues((next) => ({ ...next, [field.key]: event.target.value }))} placeholder={field.placeholder} className="h-12 w-full rounded-[12px] border border-slate-300 px-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10" />
                      )}
                    </label>
                  ))}
                </div>
              )}

              {current.component === "range" && (
                <div className="rounded-[12px] border border-slate-200 bg-slate-50 p-5 sm:p-8">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <span className="text-sm font-semibold text-slate-600">Počet panelov</span>
                    <strong className="text-4xl font-semibold tracking-[-2px] text-slate-950">{String(values[current.field!] ?? current.default ?? current.min)} ks</strong>
                  </div>
                  <input
                    type="range"
                    min={current.min}
                    max={current.max}
                    step={current.step}
                    value={Number(values[current.field!] ?? current.default ?? current.min)}
                    onChange={(event) => setValues((next) => ({ ...next, [current.field!]: event.target.value }))}
                    className="h-2 w-full cursor-pointer accent-emerald-600"
                    aria-label={current.title}
                  />
                  <div className="mt-3 flex justify-between text-xs font-semibold text-slate-400">
                    <span>{current.min} ks</span>
                    <span>{current.max} ks</span>
                  </div>
                  <p className="mt-5 text-sm font-semibold text-emerald-800">
                    Cena panelov: {formatPrice(Number(values[current.field!] ?? current.default ?? current.min) * (current.pricePerUnit ?? 0))}
                  </p>
                </div>
              )}

              {current.component === "choice" && (
                <div className={`grid grid-cols-1 gap-2 ${gridClass}`}>
                  {current.selection === "multiple" ? current.fields?.map((field) => (
                    <button key={field.key} type="button" onClick={() => setValues((next) => ({ ...next, [field.key]: !Boolean(next[field.key]) }))} className={`flex min-h-20 items-center justify-between gap-3 rounded-[12px] border px-4 text-left text-sm transition-colors ${values[field.key] ? "border-emerald-700 bg-emerald-50 text-emerald-950" : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"}`}>
                      <span><span className="block">{field.label}</span><span className="mt-1 block text-xs font-semibold text-slate-500">{formatPrice(field.price ?? 0)}</span></span>{values[field.key] && <Check className="h-4 w-4 shrink-0 text-emerald-700" strokeWidth={3} />}
                    </button>
                  )) : optionsFor(current).map((option) => (
                    <button key={option.value} type="button" onClick={() => selectSingle(current, option)} className={`flex min-h-20 items-center justify-between gap-3 rounded-[12px] border px-4 text-left text-sm transition-colors ${values[current.field!] === option.value ? "border-emerald-700 bg-emerald-50 text-emerald-950" : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"}`}>
                      <span><span className="block">{option.label}</span><span className="mt-1 block text-xs font-semibold text-slate-500">{option.price === 0 ? "Zahrnuté" : formatPrice(option.price ?? 0)}</span></span>{values[current.field!] === option.value && <Check className="h-4 w-4 shrink-0 text-emerald-700" strokeWidth={3} />}
                    </button>
                  ))}
                </div>
              )}

              {current.component === "summary" && (
                <section className="mt-6 border-t border-slate-200 pt-6">
                  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">Vaša konfigurácia</p>
                  <dl className="grid divide-y divide-slate-200 border-y border-slate-200 text-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                    {schema.summary.map((item) => (
                      <div key={item.field} className="flex min-h-14 items-center justify-between gap-4 px-0 py-3 sm:px-4">
                        <dt className="text-slate-500">{item.label}</dt>
                        <dd className="text-right font-semibold text-slate-900">{displayValue(item)}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 grid gap-3 rounded-[12px] border border-emerald-700/15 bg-emerald-50 p-5 sm:grid-cols-2">
                    <div className="flex items-center justify-between text-sm text-slate-600"><span>Základná cena</span><strong className="text-slate-900">{formatPrice(schema.basePrice ?? 0)}</strong></div>
                    <div className="flex items-center justify-between text-sm sm:border-l sm:border-emerald-700/15 sm:pl-5"><span className="font-semibold text-slate-900">Celková cena</span><strong className="text-xl text-emerald-800">{formatPrice(calculateTotal())}</strong></div>
                  </div>

                  {current.payment && !values.installation && (
                    <div className="mt-6 border-t border-slate-200 pt-6">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">{current.payment.title}</p>

                      <p className="mb-3 text-sm font-semibold text-slate-900">Ako chcete pokračovať?</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => {
                            const returnTo = `${window.location.pathname}${window.location.search}`;
                            window.location.assign(`/prihlasit-sa?returnTo=${encodeURIComponent(returnTo)}`);
                          }}
                          className="flex min-h-14 items-center justify-between rounded-[12px] bg-emerald-600 px-4 text-sm font-bold text-white shadow-[0_5px_15px_rgba(5,150,105,.16)] transition hover:bg-emerald-700"
                        >
                          <span>Prihlásiť sa do účtu</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setValues((next) => ({ ...next, checkoutMode: "guest" }))}
                          className={`flex min-h-14 items-center justify-between rounded-[12px] border px-4 text-sm font-semibold ${values.checkoutMode === "guest" ? "border-emerald-700 bg-emerald-50 text-emerald-950" : "border-slate-200 bg-white text-slate-700"}`}
                        >
                          <span>Pokračovať ako hosť</span>
                          {values.checkoutMode === "guest" && <Check className="h-4 w-4 text-emerald-700" strokeWidth={3} />}
                        </button>
                      </div>


                      <p className="mb-3 mt-6 text-sm font-semibold text-slate-900">Spôsob platby</p>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {current.payment.paymentMethods.map((choice) => (
                          <button key={choice.value} type="button" onClick={() => setValues((next) => ({ ...next, paymentMethod: choice.value }))} className={`flex min-h-14 items-center justify-between rounded-[12px] border px-4 text-sm font-semibold ${values.paymentMethod === choice.value ? "border-emerald-700 bg-emerald-50 text-emerald-950" : "border-slate-200 bg-white text-slate-700"}`}>
                            <span>{choice.label}</span>{values.paymentMethod === choice.value && <Check className="h-4 w-4 text-emerald-700" strokeWidth={3} />}
                          </button>
                        ))}
                      </div>

                      {values.paymentMethod === "card" && (
                        <div className="mt-4 grid gap-3 rounded-[12px] border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
                          <label className="block sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-slate-800">Číslo platobnej karty</span><input inputMode="numeric" placeholder="4242 4242 4242 4242" className="h-12 w-full rounded-[12px] border border-slate-300 bg-white px-4 outline-none focus:border-emerald-600" /></label>
                          <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-800">Platnosť</span><input placeholder="MM / RR" className="h-12 w-full rounded-[12px] border border-slate-300 bg-white px-4 outline-none focus:border-emerald-600" /></label>
                          <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-800">CVC</span><input inputMode="numeric" placeholder="123" className="h-12 w-full rounded-[12px] border border-slate-300 bg-white px-4 outline-none focus:border-emerald-600" /></label>
                        </div>
                      )}

                      <div className="mt-6 space-y-3">
                        {current.payment.consents.map((consent) => (
                          <label key={consent.key} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                            <input type="checkbox" checked={Boolean(values[consent.key])} onChange={(event) => setValues((next) => ({ ...next, [consent.key]: event.target.checked }))} className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
                            <span>{consent.label}{consent.required && <strong className="text-slate-900"> *</strong>}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {submitted && <p className="mt-5 rounded-[12px] bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">{values.installation ? "Požiadavka na cenovú ponuku bola prijatá." : "Platba a objednávka boli úspešne simulované."}</p>}
            </div>
          </div>
          <footer className="flex min-h-16 items-center justify-between border-t border-slate-200 px-5 py-3 sm:px-10">
            <button type="button" disabled={step === 1} onClick={() => setStep((next) => Math.max(1, next - 1))} className="flex cursor-pointer items-center gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-30"><ArrowLeft className="h-4 w-4" />Späť</button>
            <button type="button" disabled={submitting} onClick={step === totalSteps ? submit : () => setStep((next) => Math.min(totalSteps, next + 1))} className="flex h-12 cursor-pointer items-center justify-center gap-3 rounded-[12px] bg-emerald-500 px-5 text-sm font-bold text-emerald-950 disabled:cursor-wait disabled:opacity-60">
              {step === totalSteps
                ? (submitting
                    ? "Odosielam…"
                    : submitted
                      ? (values.installation ? "Požiadavka odoslaná" : "Platba ukončená")
                      : (values.installation ? "Vyžiadať cenovú ponuku" : "Pokračovať na platbu"))
                : "Pokračovať"}<ArrowRight className="h-4 w-4" />
            </button>
          </footer>
        </div>
      </div>
    </main>
  );
}
