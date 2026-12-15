"use client";

import React, { useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import { getSiteConfig } from "@/lib/content-data";
import type { Locale } from "@/lib/i18n";
import { useDemoModal } from "./demo-modal";

type Cycle = {
  id: string;
  label: string;
  badge: string;
  discount: number;
  summary: string;
  short: string;
};

type MenuItem = { code: string; name: string };
type MenuGroup = { title: string; items: MenuItem[] };

type Plan = {
  id: string;
  tag: string;
  name: string;
  description: string;
  priceType: string;
  monthlyPrice: number;
  headline: string;
  priceNote: string;
  stepPrice: string;
  seatLabel: string;
  userBase: number | null;
  // Harga tambah user per paket (null = pakai harga bawaan addOns.user.price)
  userPrice: number | null;
  // ID menu tambahan yang sudah termasuk di paket ini (tidak ditagih)
  includedMenus: string[];
  // ID layanan yang sudah termasuk di paket ini (tidak ditagih)
  includedServices: string[];
  // Harga layanan sekali bayar per paket (id layanan -> harga).
  // Layanan yang tidak tercantum memakai harga bawaan di addOns.services.
  servicePrices: Partial<Record<string, number>>;
  inherits: string | null;
  inheritLabel: string;
  menuGroups: MenuGroup[];
  features: string[];
  addOnsEnabled: boolean;
  addOnNote: string;
  pill: string;
  estimateNote: string;
  estimateValue: string;
  popular: boolean;
};

type MenuBundle = {
  id: string;
  name: string;
  price: number;
  items: MenuItem[];
};

type ServiceItem = {
  id: string;
  name: string;
  description: string;
  price: number;
};

type HargaConfig = {
  plans: Plan[];
  cycles: Cycle[];
  defaultPlan: string;
  defaultCycle: string;
  discountAddOns: boolean;
  whatsapp: string;
  badge: string;
  title: string;
  subtitle: string;
  cycleNote: string;
  step1Badge: string;
  step1Title: string;
  step2Badge: string;
  step2Title: string;
  step2Subtitle: string;
  compareTitle: string;
  compareSubtitle: string;
  perMonth: string;
  chosenLabel: string;
  chooseLabel: string;
  addOns: {
    menus: MenuBundle[];
    services: ServiceItem[];
    user: {
      price: number;
      max: number;
      title: string;
      hint: string;
      label: string;
      perUser: string;
      baseLabel: string;
      baseUnlimited: string;
      baseUser: string;
    };
    menuTitle: string;
    menuHint: string;
    menuIncluded: string;
    serviceTitle: string;
    serviceHint: string;
    serviceIncluded: string;
  };
  summary: {
    label: string;
    reset: string;
    usersLabel: string;
    menuCountLabel: string;
    packageLabel: string;
    menuLabel: string;
    userLabel: string;
    serviceLabel: string;
    unavailable: string;
    estimateLabel: string;
    waButton: string;
    demoButton: string;
  };
  faq: {
    badge: string;
    title: string;
    items: { question: string; answer: string }[];
  };
};

type HargaKalkulatorProps = {
  locale?: Locale;
};

/* -------------------------------------------------------------------------- */
/*  Teks UI yang tidak berasal dari siteConfig (per bahasa)                   */
/* -------------------------------------------------------------------------- */

type UiText = {
  cycleGroupLabel: string;
  decreaseUserLabel: string;
  increaseUserLabel: string;
  oneTimeTitle: string;
  oneTimeTotalLabel: string;
  perMonthShort: string;
  unlimited: string;
  menuWord: string;
  userWord: (count: number) => string;
  waCustom: (planName: string) => string;
  waGreeting: string;
  waEdition: string;
  waCycle: string;
  waExtraUser: string;
  waExtraMenus: string;
  waServices: string;
  waEstimate: (amount: string) => string;
  waOneTime: string;
  waClosing: string;
};

const UI_TEXT: { id: UiText; en: UiText } = {
  id: {
    cycleGroupLabel: "Siklus tagihan",
    decreaseUserLabel: "Kurangi user aktif",
    increaseUserLabel: "Tambah user aktif",
    oneTimeTitle: "Biaya sekali bayar",
    oneTimeTotalLabel: "Total sekali bayar",
    perMonthShort: "/bln",
    unlimited: "Unlimited",
    menuWord: "Menu",
    userWord: () => "User",
    waCustom: (planName) =>
      `Halo PT You profit Indonesia, saya tertarik dengan paket ${planName} MyERP Plus. Mohon dijadwalkan konsultasi untuk kebutuhan perusahaan kami.`,
    waGreeting:
      "Halo PT You profit Indonesia, saya tertarik dengan paket MyERP Plus:",
    waEdition: "Edisi",
    waCycle: "Siklus",
    waExtraUser: "Extra User",
    waExtraMenus: "Menu Tambahan",
    waServices: "Layanan",
    waEstimate: (amount) => `Estimasi: ${amount} per bulan`,
    waOneTime: "Biaya Sekali Bayar",
    waClosing: "Mohon informasi penawaran resminya.",
  },
  en: {
    cycleGroupLabel: "Billing cycle",
    decreaseUserLabel: "Decrease active users",
    increaseUserLabel: "Add active users",
    oneTimeTitle: "One-time fees",
    oneTimeTotalLabel: "One-time total",
    perMonthShort: "/mo",
    unlimited: "Unlimited",
    menuWord: "Menu",
    userWord: (count) => (count === 1 ? "User" : "Users"),
    waCustom: (planName) =>
      `Hello PT You profit Indonesia, I am interested in the MyERP Plus ${planName} package. Please schedule a consultation for our company's needs.`,
    waGreeting:
      "Hello PT You profit Indonesia, I am interested in the MyERP Plus package:",
    waEdition: "Edition",
    waCycle: "Cycle",
    waExtraUser: "Extra Users",
    waExtraMenus: "Additional Menus",
    waServices: "Services",
    waEstimate: (amount) => `Estimate: ${amount} per month`,
    waOneTime: "One-time Fees",
    waClosing: "Please send me the official quotation.",
  },
};

// Font monospace untuk angka (sama dengan testimoni.tsx)
const monoFont =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
const monoStyle = { fontFamily: monoFont };

// Format rupiah dengan titik pemisah ribuan (hasil sama di server dan browser)
const formatRupiah = (value: number) =>
  "Rp" + Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export function HargaKalkulator({ locale = "id" }: HargaKalkulatorProps) {
  const { openDemo } = useDemoModal();
  const t = locale === "en" ? UI_TEXT.en : UI_TEXT.id;
  const config = getSiteConfig(locale) as unknown as { harga: HargaConfig };
  const data = config.harga;
  const plans: Plan[] = data.plans;
  const cycles: Cycle[] = data.cycles;
  const menus: MenuBundle[] = data.addOns.menus;
  const services: ServiceItem[] = data.addOns.services;
  const userAddOn = data.addOns.user;
  const summaryText = data.summary;
  const faq = data.faq;

  const [planId, setPlanId] = useState<string>(data.defaultPlan);             //paket dipilih
  const [cycleId, setCycleId] = useState<string>(data.defaultCycle);          // bulanan / tahunan
  const [extraUsers, setExtraUsers] = useState<number>(0);                    // jumlah tambahan user
  const [selectedMenus, setSelectedMenus] = useState<string[]>([]);           // id menu yang dicentang
  const [selectedServices, setSelectedServices] = useState<string[]>([]);     // id layanan yang dicentang
  const calculatorRef = useRef<HTMLDivElement>(null);

  // Data turunan dari pilihan saat ini
  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const cycle = cycles.find((c) => c.id === cycleId) ?? cycles[0];
  const isPaid = plan.priceType === "paid";
  const addOnsOn = plan.addOnsEnabled;

  // Potongan siklus: paket dasar selalu, add-on mengikuti pengaturan discountAddOns
  const cycleFactor = 1 - cycle.discount;
  const addOnFactor = data.discountAddOns ? cycleFactor : 1;
  const priceFor = (p: Plan) => Math.round(p.monthlyPrice * cycleFactor);
  const addOnPrice = (value: number) => Math.round(value * addOnFactor);
  const packagePrice = isPaid ? priceFor(plan) : 0;

  // Kumpulkan kode menu dan ID menu tambahan yang sudah termasuk paket
  // (termasuk paket di bawahnya)
  const findPlan = (id: string) => plans.find((p) => p.id === id);
  const includedCodes = new Set<string>();
  const includedMenuIds = new Set<string>();
  const visited = new Set<string>();
  let cursor: string | null = plan.id;
  while (cursor !== null && !visited.has(cursor)) {
    visited.add(cursor);
    const current = findPlan(cursor);
    if (!current) break;
    current.menuGroups.forEach((group) =>
      group.items.forEach((item) => includedCodes.add(item.code))
    );
    current.includedMenus.forEach((id) => includedMenuIds.add(id));
    cursor = current.inherits;
  }

  // Menu tambahan yang sudah termasuk di paket ini tidak ditagih
  const isMenuIncluded = (menu: MenuBundle) =>
    addOnsOn && includedMenuIds.has(menu.id);

  const chargeableMenus = addOnsOn
    ? menus.filter((m) => selectedMenus.includes(m.id) && !isMenuIncluded(m))
    : [];
  const menuCost = chargeableMenus.reduce((sum, m) => sum + addOnPrice(m.price), 0);

  // Harga tambah user mengikuti paket yang dipilih
  const usersExtra = addOnsOn ? extraUsers : 0;
  const userUnit = addOnPrice(plan.userPrice ?? userAddOn.price);
  const userCost = usersExtra * userUnit;

  // Layanan sekali bayar: harga mengikuti paket, yang sudah termasuk tidak ditagih
  const isServiceIncluded = (service: ServiceItem) =>
    addOnsOn && plan.includedServices.includes(service.id);
  const servicePriceFor = (service: ServiceItem) =>
    plan.servicePrices[service.id] ?? service.price;

  const activeServices = addOnsOn
    ? services.filter(
        (s) => selectedServices.includes(s.id) && !isServiceIncluded(s)
      )
    : [];
  const serviceCost = activeServices.reduce(
    (sum, s) => sum + servicePriceFor(s),
    0
  );

  // Biaya berulang per bulan (layanan sekali bayar dihitung terpisah)
  const monthlyTotal = packagePrice + menuCost + userCost;

  // Label ringkasan
  const totalUsersLabel =
    plan.userBase === null
      ? t.unlimited
      : `${plan.userBase + usersExtra} ${t.userWord(plan.userBase + usersExtra)}`;
  const menuCountLabel = addOnsOn ? `${chargeableMenus.length} ${t.menuWord}` : "-";
  const baseText =
    plan.userBase === null
      ? `${userAddOn.baseLabel} ${plan.name}: ${userAddOn.baseUnlimited}.`
      : `${userAddOn.baseLabel} ${plan.name}: ${userAddOn.baseUser} ${plan.userBase}.`;

  // Link WhatsApp membawa seluruh hasil perhitungan
  let waText: string;
  if (plan.priceType === "custom") {
    waText = t.waCustom(plan.name);
  } else {
    const lines = [
      t.waGreeting,
      `- ${t.waEdition}: ${plan.name}`,
      `- ${t.waCycle}: ${cycle.id}`,
      `- ${t.waExtraUser}: +${usersExtra}`,
    ];
    if (chargeableMenus.length > 0) {
      lines.push(
        `- ${t.waExtraMenus}: ${chargeableMenus.map((m) => m.name).join(", ")}`
      );
    }
    if (activeServices.length > 0) {
      lines.push(
        `- ${t.waServices}: ${activeServices.map((s) => s.name).join(", ")}`
      );
    }
    lines.push(`- ${t.waEstimate(formatRupiah(monthlyTotal))}`);
    if (serviceCost > 0) {
      lines.push(`- ${t.waOneTime}: ${formatRupiah(serviceCost)}`);
    }
    lines.push(t.waClosing);
    waText = lines.join("\n");
  }
  const waParams = new URLSearchParams({
    phone: data.whatsapp,
    text: waText,
    type: "phone_number",
    app_absent: "0",
  });
  const waUrl = `https://api.whatsapp.com/send/?${waParams.toString()}`;

  // Aksi
  const choosePlan = (id: string) => setPlanId(id);

  // Dari kartu perbandingan: pilih paket lalu gulir ke kalkulator
  const chooseAndScroll = (id: string) => {
    setPlanId(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    calculatorRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const toggleMenu = (id: string) =>
    setSelectedMenus((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const toggleService = (id: string) =>
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const resetAll = () => {
    setPlanId(data.defaultPlan);
    setCycleId(data.defaultCycle);
    setExtraUsers(0);
    setSelectedMenus([]);
    setSelectedServices([]);
  };

  return (
    <>
      {/* Kalkulator */}
      <section className="w-full overflow-x-clip bg-[#f8fafc]">
        <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28">
          {/* Judul */}
          <div className="mx-auto max-w-2xl text-center">
            <span data-reveal className="inline-flex items-center rounded-full border border-[#005FB1]/25 bg-[#005FB1]/[0.06] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#005FB1] sm:text-[11px]">
              {data.badge}
            </span>
            <h1 data-reveal data-reveal-delay="1" className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-4xl lg:text-[44px]">
              {data.title}
            </h1>
            <p data-reveal data-reveal-delay="2" className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {data.subtitle}
            </p>
          </div>

          <div ref={calculatorRef} className="scroll-mt-28">
            {/* Pilihan siklus tagihan */}
            <div className="mt-8 flex flex-col items-center gap-2">
              <div
                role="group"
                aria-label={t.cycleGroupLabel}
                className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white p-1"
              >
                {cycles.map((c) => {
                  const active = c.id === cycle.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCycleId(c.id)}
                      disabled={!isPaid}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${
                        active
                          ? "bg-[#005FB1] text-white"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span>{c.label}</span>
                      {c.badge && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {c.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {!isPaid && (
                <p className="text-[11px] text-slate-500">{data.cycleNote}</p>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
              {/* Kolom kiri: langkah 1 dan 2 */}
              <div className="space-y-5">
                {/* Langkah 1: paket dasar */}
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-[#005FB1] px-2 py-1 text-[10px] font-bold text-white">
                      {data.step1Badge}
                    </span>
                    <h2 className="text-base font-extrabold tracking-tight text-[#0B132B]">
                      {data.step1Title}
                    </h2>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {plans.map((p) => {
                      const selected = p.id === plan.id;
                      const priceText =
                        p.priceType === "paid"
                          ? formatRupiah(priceFor(p))
                          : p.stepPrice;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => choosePlan(p.id)}
                          aria-pressed={selected}
                          className={`flex flex-col rounded-xl border p-3 text-left ${
                            selected
                              ? "border-[#005FB1] bg-[#005FB1] text-white shadow-lg shadow-[#005FB1]/25"
                              : "border-slate-200 bg-white text-slate-900 hover:border-[#005FB1]/40"
                          }`}
                        >
                          <span
                            className={`block min-h-[12px] text-[9px] font-bold uppercase tracking-wide ${
                              selected ? "text-[#d8ecfd]" : "text-[#005FB1]"
                            }`}
                          >
                            {p.tag}
                          </span>
                          <span className="mt-1 text-sm font-bold leading-tight">
                            {p.name}
                          </span>
                          <span
                            className={`mt-3 block border-t pt-2 ${
                              selected ? "border-white/20" : "border-slate-100"
                            }`}
                          >
                            <span
                              className="block text-xs font-bold"
                              style={monoStyle}
                            >
                              {priceText}
                            </span>
                            <span
                              className={`block text-[10px] ${
                                selected ? "text-[#d8ecfd]" : "text-slate-400"
                              }`}
                            >
                              {p.seatLabel}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Langkah 2: menu tambahan, kapasitas, layanan */}
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-indigo-600 px-2 py-1 text-[10px] font-bold text-white">
                      {data.step2Badge}
                    </span>
                    <h2 className="text-base font-extrabold tracking-tight text-[#0B132B]">
                      {data.step2Title}
                    </h2>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    {data.step2Subtitle}
                  </p>

                  {!addOnsOn && (
                    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
                      {plan.addOnNote}
                    </p>
                  )}

                  <div className={`mt-4 space-y-3 ${addOnsOn ? "" : "opacity-50"}`}>
                    {/* 1. Menu tambahan */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                      <p className="text-xs font-bold text-slate-900">
                        {data.addOns.menuTitle}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {data.addOns.menuHint}
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {menus.map((menu) => {
                          const included = isMenuIncluded(menu);
                          const checked =
                            addOnsOn && (included || selectedMenus.includes(menu.id));
                          const disabled = !addOnsOn || included;
                          return (
                            <label
                              key={menu.id}
                              className={`flex items-start gap-2.5 rounded-xl border p-3 ${
                                disabled ? "cursor-not-allowed" : "cursor-pointer"
                              } ${
                                included
                                  ? "border-emerald-300 bg-emerald-50/60"
                                  : checked
                                  ? "border-[#005FB1] bg-[#005FB1]/[0.06]"
                                  : "border-slate-200 bg-white"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                disabled={disabled}
                                onChange={() => toggleMenu(menu.id)}
                                className="mt-0.5 h-4 w-4 shrink-0 accent-[#005FB1]"
                              />
                              <span className="flex min-w-0 flex-1 flex-col">
                                <span className="flex items-start justify-between gap-2">
                                  <span className="text-xs font-semibold text-slate-900">
                                    {menu.name}
                                  </span>
                                  <span
                                    className={`shrink-0 text-[10px] ${
                                      included ? "text-emerald-600" : "text-[#005FB1]"
                                    }`}
                                    style={monoStyle}
                                  >
                                    {included
                                      ? data.addOns.menuIncluded
                                      : `+${formatRupiah(addOnPrice(menu.price))}${t.perMonthShort}`}
                                  </span>
                                </span>
                                <span className="mt-2 flex flex-wrap gap-1.5">
                                  {menu.items.map((item) => {
                                    const itemIncluded =
                                      addOnsOn &&
                                      (included || includedCodes.has(item.code));
                                    return (
                                      <span
                                        key={item.code}
                                        className={`rounded border px-1.5 py-0.5 text-[10px] ${
                                          itemIncluded
                                            ? "border-emerald-300 bg-emerald-100 text-emerald-700"
                                            : "border-slate-200 bg-slate-50 text-slate-600"
                                        }`}
                                      >
                                        <b className="font-bold">{item.code}</b>{" "}
                                        {item.name}
                                      </span>
                                    );
                                  })}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Kapasitas: tambah user aktif */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                      <p className="text-xs font-bold text-slate-900">
                        {userAddOn.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {userAddOn.hint}
                      </p>

                      <p className="mt-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-500">
                        {baseText}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            {userAddOn.label}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {formatRupiah(userUnit)} {userAddOn.perUser}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setExtraUsers((v) => Math.max(0, v - 1))}
                            disabled={!addOnsOn || extraUsers === 0}
                            aria-label={t.decreaseUserLabel}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span
                            className="min-w-[78px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-center text-xs font-bold text-[#005FB1]"
                            style={monoStyle}
                            aria-live="polite"
                          >
                            +{usersExtra} {t.userWord(usersExtra)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setExtraUsers((v) => Math.min(userAddOn.max, v + 1))
                            }
                            disabled={!addOnsOn || extraUsers >= userAddOn.max}
                            aria-label={t.increaseUserLabel}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#005FB1] text-white hover:bg-[#004c91] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* 3. Layanan sekali bayar */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                      <p className="text-xs font-bold text-slate-900">
                        {data.addOns.serviceTitle}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {data.addOns.serviceHint}
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {services.map((service) => {
                          const included = isServiceIncluded(service);
                          const checked =
                            addOnsOn &&
                            (included || selectedServices.includes(service.id));
                          const disabled = !addOnsOn || included;
                          return (
                            <label
                              key={service.id}
                              className={`flex items-start gap-2.5 rounded-xl border p-3 ${
                                disabled ? "cursor-not-allowed" : "cursor-pointer"
                              } ${
                                included
                                  ? "border-emerald-300 bg-emerald-50/60"
                                  : checked
                                  ? "border-[#005FB1] bg-[#005FB1]/[0.06]"
                                  : "border-slate-200 bg-white"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                disabled={disabled}
                                onChange={() => toggleService(service.id)}
                                className="mt-0.5 h-4 w-4 shrink-0 accent-[#005FB1]"
                              />
                              <span className="flex min-w-0 flex-col">
                                <span className="text-xs font-semibold text-slate-900">
                                  {service.name}
                                </span>
                                <span className="mt-0.5 text-[10px] leading-snug text-slate-500">
                                  {service.description}
                                </span>
                                <span
                                  className={`mt-1.5 text-[10px] ${
                                    included ? "text-emerald-600" : "text-[#005FB1]"
                                  }`}
                                  style={monoStyle}
                                >
                                  {included
                                    ? data.addOns.serviceIncluded
                                    : formatRupiah(servicePriceFor(service))}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kolom kanan: ringkasan */}
              <aside
                aria-label={summaryText.label}
                className="rounded-3xl bg-[#0B132B] p-5 text-white shadow-xl shadow-slate-900/20 lg:sticky lg:top-28"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[#4ea3ef]">
                      {summaryText.label}
                    </p>
                    <p className="mt-1 text-lg font-extrabold leading-tight">
                      {plan.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-[11px] text-slate-300 underline underline-offset-2 hover:text-white"
                  >
                    {summaryText.reset}
                  </button>
                </div>

                <p className="mt-4 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[11px] text-slate-200">
                  {isPaid ? cycle.summary : plan.pill}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
                    <p className="text-[9px] text-slate-400">
                      {summaryText.usersLabel}
                    </p>
                    <p
                      className="mt-1 text-xs font-bold"
                      style={monoStyle}
                      aria-live="polite"
                    >
                      {totalUsersLabel}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
                    <p className="text-[9px] text-slate-400">
                      {summaryText.menuCountLabel}
                    </p>
                    <p
                      className="mt-1 text-xs font-bold"
                      style={monoStyle}
                      aria-live="polite"
                    >
                      {menuCountLabel}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[11px]">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-400">
                      {summaryText.packageLabel} {plan.name}
                    </dt>
                    <dd className="text-right font-bold" style={monoStyle}>
                      {isPaid ? formatRupiah(packagePrice) : plan.headline}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-400">{summaryText.menuLabel}</dt>
                    <dd
                      className="text-right font-bold text-emerald-400"
                      style={monoStyle}
                    >
                      {addOnsOn ? formatRupiah(menuCost) : summaryText.unavailable}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-400">{summaryText.userLabel}</dt>
                    <dd
                      className="text-right font-bold text-emerald-400"
                      style={monoStyle}
                    >
                      {addOnsOn ? formatRupiah(userCost) : summaryText.unavailable}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-400">{summaryText.serviceLabel}</dt>
                    <dd
                      className="text-right font-bold text-emerald-400"
                      style={monoStyle}
                    >
                      {addOnsOn ? formatRupiah(serviceCost) : summaryText.unavailable}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-[10px] text-slate-400">
                    {summaryText.estimateLabel}
                  </p>
                  <p
                    className="mt-1 break-words text-3xl font-bold text-[#4ea3ef]"
                    style={monoStyle}
                    aria-live="polite"
                  >
                    {isPaid ? formatRupiah(monthlyTotal) : plan.estimateValue}
                  </p>
                  <p className="mt-1.5 text-[10px] text-slate-400">
                    {plan.estimateNote}
                  </p>
                </div>

                {/* Rincian biaya sekali bayar: hanya tampil bila ada layanan berbayar yang dipilih */}
                {activeServices.length > 0 && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-[10px] text-slate-400">{t.oneTimeTitle}</p>
                    <ul className="mt-2 space-y-2.5">
                      {activeServices.map((service) => (
                        <li key={service.id}>
                          <div className="flex items-start justify-between gap-3 text-[11px]">
                            <span className="font-semibold text-slate-200">
                              {service.name}
                            </span>
                            <span
                              className="shrink-0 text-right font-bold"
                              style={monoStyle}
                            >
                              {formatRupiah(servicePriceFor(service))}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[10px] leading-snug text-slate-400">
                            {service.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex items-start justify-between gap-3 border-t border-white/10 pt-3 text-[11px]">
                      <span className="font-bold text-white">
                        {t.oneTimeTotalLabel}
                      </span>
                      <span
                        className="text-right font-bold text-white"
                        style={monoStyle}
                        aria-live="polite"
                      >
                        {formatRupiah(serviceCost)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-5 space-y-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{summaryText.waButton}</span>
                  </a>
                  <button
                    type="button"
                    onClick={openDemo}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold text-white hover:bg-white/10"
                  >
                    {summaryText.demoButton}
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Perbandingan paket */}
      <section
        id="perbandingan"
        className="w-full border-t border-slate-100 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 data-reveal className="text-2xl font-extrabold leading-tight tracking-tight text-[#0B132B] sm:text-3xl lg:text-4xl">
              {data.compareTitle}
            </h2>
            <p data-reveal data-reveal-delay="1" className="mt-3 text-sm text-slate-600 sm:text-base">
              {data.compareSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {plans.map((p, index) => {
              const selected = p.id === plan.id;
              const dark = p.popular;
              return (
                <div
                  key={p.id}
                  data-reveal
                  data-reveal-delay={index > 0 ? Math.min(index, 5) : undefined}
                  className={`flex flex-col rounded-3xl border p-6 ${
                    dark
                      ? "border-[#005FB1] bg-[#0B132B] text-white shadow-2xl shadow-[#005FB1]/20"
                      : "border-slate-200 bg-white text-slate-900"
                  } ${selected ? "ring-2 ring-[#005FB1] ring-offset-2" : ""}`}
                >
                  <div className="min-h-[24px]">
                    {p.tag && (
                      <span
                        className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${
                          dark
                            ? "bg-[#005FB1] text-white"
                            : "bg-slate-100 text-[#005FB1]"
                        }`}
                      >
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold tracking-tight">
                    {p.name}
                  </h3>
                  <p
                    className={`mt-2 min-h-[72px] text-xs leading-relaxed ${
                      dark ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {p.description}
                  </p>

                  <div
                    className={`mt-3 min-h-[104px] border-t pt-4 ${
                      dark ? "border-white/10" : "border-slate-100"
                    }`}
                  >
                    {p.priceType === "paid" ? (
                      <>
                        <p
                          className="min-h-[16px] text-[11px] text-slate-400 line-through"
                          style={monoStyle}
                        >
                          {cycle.discount > 0
                            ? `${formatRupiah(p.monthlyPrice)}${t.perMonthShort}`
                            : ""}
                        </p>
                        <p
                          className={`text-2xl font-bold ${
                            dark ? "text-[#4ea3ef]" : "text-[#0B132B]"
                          }`}
                          style={monoStyle}
                        >
                          {formatRupiah(priceFor(p))}
                        </p>
                        <p
                          className={`mt-1 text-[11px] ${
                            dark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {data.perMonth}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="min-h-[16px]" />
                        <p
                          className="text-2xl font-bold text-[#0B132B]"
                          style={monoStyle}
                        >
                          {p.headline}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {p.priceNote}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="mt-4 flex-1 space-y-4">
                    {p.inherits && (
                      <p
                        className={`flex items-center gap-1.5 text-xs font-semibold ${
                          dark ? "text-emerald-400" : "text-emerald-600"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        <span>{p.inheritLabel}</span>
                      </p>
                    )}

                    {p.menuGroups.map((group) => (
                      <div key={group.title}>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                          {group.title}
                        </p>
                        <ul className="mt-1.5 space-y-1.5">
                          {group.items.map((item) => (
                            <li
                              key={item.code}
                              className="flex gap-2 text-xs leading-snug"
                            >
                              <span
                                className={`w-14 shrink-0 font-bold ${
                                  dark ? "text-white" : "text-slate-900"
                                }`}
                              >
                                {item.code}
                              </span>
                              <span
                                className={dark ? "text-slate-300" : "text-slate-500"}
                              >
                                {item.name}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {p.features.length > 0 && (
                      <ul className="space-y-2.5">
                        {p.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                dark ? "text-emerald-400" : "text-[#005FB1]"
                              }`}
                            />
                            <span
                              className={`text-xs leading-snug ${
                                dark ? "text-slate-100" : "text-slate-700"
                              }`}
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => chooseAndScroll(p.id)}
                    aria-pressed={selected}
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold ${
                      dark
                        ? "bg-[#005FB1] text-white hover:bg-[#004c91]"
                        : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                    <span>
                      {selected
                        ? `${data.chosenLabel}: ${p.name}`
                        : `${data.chooseLabel} ${p.name}`}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq-harga"
        className="w-full border-t border-slate-100 bg-[#f8fafc] py-14 sm:py-16"
      >
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span data-reveal className="inline-flex items-center rounded-full border border-[#005FB1]/25 bg-[#005FB1]/[0.06] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#005FB1] sm:text-[11px]">
              {faq.badge}
            </span>
            <h2 data-reveal data-reveal-delay="1" className="mt-4 text-2xl font-extrabold tracking-tight text-[#0B132B] sm:text-3xl">
              {faq.title}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {faq.items.map((item, index) => (
              <details
                key={item.question}
                data-reveal
                data-reveal-delay={index > 0 ? Math.min(index, 5) : undefined}
                className="group rounded-2xl border border-slate-200 bg-white px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}