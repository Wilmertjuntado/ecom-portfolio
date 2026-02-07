// app/page.tsx
import React from "react";
import { cookies } from "next/headers";

type PropsWithChildren = { children: React.ReactNode };

function Badge({ children }: PropsWithChildren) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--accent-soft)] bg-[color:var(--accent-soft)]/40 px-3 py-1 text-xs font-medium text-[color:var(--accent)]">
      {children}
    </span>
  );
}

function Divider() {
  return (
    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
  );
}

function Card({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative rounded-3xl bg-[var(--card-bg)] p-5 sm:p-6 shadow-[0_12px_34px_rgba(0,0,0,0.08)]">
      {kicker ? (
        <div className="mb-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent)]">
          {kicker}
        </div>
      ) : null}
      <div className="text-base sm:text-lg font-semibold text-[color:var(--text-main)]">
        {title}
      </div>
      <div className="mt-2.5 text-sm leading-[1.55] text-[color:var(--text-body)]">
        {children}
      </div>
    </div>
  );
}

function PricingCard({
  name,
  forWhom,
  price,
  includes,
  guardrails,
  highlight,
}: {
  name: string;
  forWhom: string;
  price: string;
  includes: string[];
  guardrails: string[];
  highlight?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/70 bg-gradient-to-b from-slate-950/75 to-slate-950/35 p-5 sm:p-6 shadow-[0_0_0_1px_rgba(15,23,42,0.25)] backdrop-blur">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/12 blur-3xl" />
        <div className="absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-cyan-500/12 blur-3xl" />
        <div className="absolute right-6 top-12 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[color:var(--text-on-dark)]">
              {name}
            </div>
            <div className="mt-1 text-xs text-[color:var(--text-body)]">
              {forWhom}
            </div>
          </div>

          {highlight ? (
            <span className="shrink-0 rounded-full bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] px-3 py-1 text-xs font-semibold text-white">
              {highlight}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex items-baseline gap-2">
          <div className="text-2xl font-semibold tracking-tight text-[color:var(--text-on-dark-muted)]">
            {price}
          </div>
          <div className="text-xs text-[color:var(--text-body)]">USD</div>
        </div>

        <div className="mt-5 grid gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text-body)]">
              What you get
            </div>
            <ul className="mt-2 space-y-1.5 text-sm leading-[1.5] text-[color:var(--text-on-dark-muted)]">
              {includes.map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                  <span className="min-w-0">{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text-body)]">
              Filters (non-negotiable)
            </div>
            <ul className="mt-2 space-y-1.5 text-sm leading-[1.5] text-[color:var(--text-on-dark-muted)]">
              {guardrails.map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300/80" />
                  <span className="min-w-0">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* mobile-friendly CTA: full width on small, inline on larger */}
        <a
          href={APPLY_HERO}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] px-4 py-3 text-sm font-semibold text-white shadow sm:w-auto sm:px-4 sm:py-2 sm:text-xs"
        >
          Apply
        </a>

        <div className="mt-3 text-xs text-[color:var(--text-body)]">
          If you’re not a fit, I’ll say it fast (and save you weeks).
        </div>
      </div>
    </div>
  );
}

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-[28px] sm:rounded-[34px] md:rounded-[40px] bg-[var(--panel-bg)] p-5 sm:p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur"
    >
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight leading-[1.2] text-[color:var(--text-main)]">
          {title}
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-[1.6] text-[color:var(--text-muted)]">
          {subtitle}
        </p>
      </div>

      {children}
    </section>
  );
}

function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-slate-900">
            E-commerce outcomes: conversion ↑, AOV ↑, repeat rate ↑
          </div>
          <div className="truncate text-xs text-[color:var(--text-body)]">
            Hard filters: decision-maker, data access, weekly shipping cadence.
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#proof"
            className="hidden rounded-xl border border-slate-700/80 bg-slate-900/35 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-900 sm:inline-flex"
          >
            Proof
          </a>

          <a
            href={APPLY_HERO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] px-4 py-3 text-sm font-semibold text-white shadow sm:w-auto sm:px-4 sm:py-2 sm:text-xs"
          >
            Apply
          </a>
        </div>
      </div>
    </div>
  );
}

const APPLY_LINK_BASE =
  "https://docs.google.com/forms/d/e/1FAIpQLSenAByqKcfFyPCVW25_zGEb7d3B02T_jZXXx_YGY280uFRdGg/viewform?usp=header";

const APPLY_HEADER = `${APPLY_LINK_BASE}?utm_source=portfolio&utm_medium=header&utm_campaign=apply`;
const APPLY_HERO = `${APPLY_LINK_BASE}?utm_source=portfolio&utm_medium=hero&utm_campaign=apply`;
const APPLY_STICKY = `${APPLY_LINK_BASE}?utm_source=portfolio&utm_medium=sticky&utm_campaign=apply`;

function CanvaBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-[#fdf4ff] to-[#ecfeff]" />
      <div className="absolute -top-48 -left-48 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-cyan-200/30 to-indigo-200/30 blur-[120px]" />
      <div className="absolute bottom-[-260px] right-[10%] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-indigo-200/25 to-sky-200/25 blur-[140px]" />
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(circle,black_1px,transparent_1px)] bg-[size:24px_24px]" />
    </div>
  );
}

async function toggleTheme() {
  "use server";

  const cookieStore = await cookies();
  const current = cookieStore.get("theme")?.value ?? "pastel";

  cookieStore.set("theme", current === "pastel" ? "bold" : "pastel", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

function FeaturedTile({
  tone = "warm",
  heightClass,
  href = "#proof",
  children,
}: {
  tone?: "warm" | "sage" | "clay";
  heightClass: string;
  href?: string;
  children?: React.ReactNode;
}) {
  const tones: Record<string, string> = {
    warm: "bg-[#efe7e2]",
    sage: "bg-[#e7eee8]",
    clay: "bg-[#f2e3da]",
  };

  return (
    <a
      href={href}
      className="group block overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg-main)] cursor-pointer"
      aria-label="Open case study"
    >
      <div
        className={`relative ${heightClass} ${tones[tone]} transition-colors duration-300`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.35),transparent_55%)]" />
        <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/50 blur-3xl opacity-70" />
        <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-white/40 blur-3xl opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.55),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(0,0,0,0.08),transparent_60%)] opacity-30" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(circle,black_1px,transparent_1px)] bg-[size:22px_22px]" />
        <div className="relative h-full p-5 sm:p-6">{children}</div>
      </div>
    </a>
  );
}

function WorkCaption({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta: string;
}) {
  return (
    <div className="mt-4 flex items-start gap-3 transition-colors duration-300 group-hover:text-[color:var(--text-main)]">
      <div className="min-w-[2.25rem] text-[10px] sm:text-xs tracking-[0.22em] text-[color:var(--accent)]">
        {index}
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold text-[color:var(--text-main)] underline-offset-4 group-hover:underline">
          {title}
        </div>
        <div className="mt-1 text-xs text-[color:var(--text-muted)]">{meta}</div>
      </div>
    </div>
  );
}

function BackToFeatured() {
  return (
    <div className="sticky top-24 z-10 mb-8">
      <a
        href="#proof"
        className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-[color:var(--text-main)] backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg-main)]"
      >
        <span aria-hidden>←</span>
        Back to featured work
      </a>
    </div>
  );
}

export default async function Page() {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value ?? "pastel";

  return (
    <main
      className={`min-h-screen text-[color:var(--text-main)] ${
        theme === "bold" ? "theme-bold" : "theme-pastel"
      }`}
    >
      {/* Mobile/tablet safe padding + safe area + sticky CTA spacing */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0 pb-32 sm:pb-28">
        <style>{`
          :root {
            --bg-main: #ffffff;
            --panel-bg: rgba(255,255,255,0.85);
            --card-bg: #ffffff;

            --text-main: #0f172a;
            --text-body: #334155;
            --text-muted: #64748b;
            --text-on-dark: #f8fafc;
            --text-on-dark-muted: rgba(248,250,252,0.72);

            --accent: #6366f1;
            --accent-soft: #e0e7ff;

            --cta-from: #6366f1;
            --cta-to: #d946ef;
          }

          .theme-pastel {
            --bg-main: #f8fafc;
            --panel-bg: rgba(255,255,255,0.85);
            --card-bg: #ffffff;

            --text-main: #0f172a;
            --text-body: #334155;
            --text-muted: #64748b;
            --text-on-dark: #f8fafc;
            --text-on-dark-muted: rgba(248,250,252,0.72);

            --accent: #6366f1;
            --accent-soft: #e0e7ff;

            --cta-from: #6366f1;
            --cta-to: #d946ef;
          }

          .theme-bold {
            --bg-main: #fff7ed;
            --panel-bg: rgba(255,255,255,0.9);
            --card-bg: #ffffff;

            --text-main: #111827;
            --text-body: #374151;
            --text-muted: #6b7280;
            --text-on-dark: #f8fafc;
            --text-on-dark-muted: rgba(248,250,252,0.72);

            --accent: #ea580c;
            --accent-soft: #ffedd5;

            --cta-from: #ea580c;
            --cta-to: #f43f5e;
          }

          /* iOS safe area for the fixed bottom bar */
          .safe-bottom {
            padding-bottom: env(safe-area-inset-bottom);
          }
        `}</style>

        <style>{`
          @keyframes float {
            0% { transform: translate(-50%, 0px); }
            50% { transform: translate(-50%, -14px); }
            100% { transform: translate(-50%, 0px); }
          }
          @keyframes floatSlow {
            0% { transform: translate(0px, 0px) rotate(0deg); }
            50% { transform: translate(10px, -12px) rotate(1deg); }
            100% { transform: translate(0px, 0px) rotate(0deg); }
          }
          @keyframes drift {
            0% { transform: translate(0px, 0px); }
            50% { transform: translate(-18px, 10px); }
            100% { transform: translate(0px, 0px); }
          }
          .animate-float { animation: float 9s ease-in-out infinite; }
          .animate-floatSlow { animation: floatSlow 14s ease-in-out infinite; }
          .animate-drift { animation: drift 16s ease-in-out infinite; }
        `}</style>

        <CanvaBackdrop />

        {/* Header: wraps nicely on small screens */}
        <header className="sticky top-0 z-40 -mx-4 sm:-mx-6 border-b border-slate-200 bg-[var(--panel-bg)] backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="h-8 w-8 shrink-0 rounded-xl border border-slate-800/70 bg-gradient-to-br from-cyan-400/20 via-indigo-400/15 to-fuchsia-400/20" />
              <div className="min-w-0 leading-tight">
                <div className="truncate text-sm font-semibold tracking-tight text-slate-900">
                  Your Name — E-commerce Freelancer
                </div>
                <div className="truncate text-xs text-[color:var(--text-body)]">
                  Fluid creative commerce, measured like a product team
                </div>
              </div>
            </div>

            <nav className="flex items-center gap-2">
              <form action={toggleTheme}>
                <button
                  type="submit"
                  aria-label="Toggle theme"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white shadow hover:scale-105 transition"
                >
                  {theme === "bold" ? "🌸" : "🔥"}
                </button>
              </form>

              <a
                href="#proof"
                className="hidden sm:inline-flex rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[color:var(--text-main)] hover:bg-slate-50"
              >
                Proof
              </a>

              <a
                href={APPLY_HERO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] px-4 py-2 text-xs font-semibold text-white shadow"
              >
                Apply
              </a>
            </nav>
          </div>
        </header>

        {/* Hero */}
        <section className="pt-10 sm:pt-14 md:pt-20 pb-10">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Shopify / DTC / Marketplace</Badge>
                <Badge>CVR • AOV • Repeat rate</Badge>
                <Badge>Weekly shipping cadence</Badge>
              </div>

              <h1 className="mt-6 text-[2rem] sm:text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-[color:var(--text-main)]">
                Case studies that move{" "}
                <span className="text-[color:var(--accent)]">revenue</span>, not
                pixels.
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-[1.65] text-[color:var(--text-muted)]">
                I install a growth operating rhythm for e-commerce: diagnose the
                leak, ship weekly improvements, and tie changes to conversion,
                AOV, and repeat purchase rate.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href="#proof"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-white/80 px-6 py-3 text-sm font-medium text-[color:var(--text-main)] shadow-sm hover:bg-white"
                >
                  View case studies
                </a>
                <a
                  href={APPLY_HERO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] px-4 py-3 text-sm font-semibold text-white shadow sm:px-4 sm:py-2 sm:text-xs"
                >
                  Apply
                </a>
              </div>

              <div className="mt-8 grid gap-3 md:max-w-xl">
                <div className="rounded-2xl bg-[color:var(--panel-bg)] px-4 py-3 text-sm text-[color:var(--text-muted)]">
                  <span className="font-semibold text-[color:var(--text-main)]">
                    Hard filter:
                  </span>{" "}
                  If you can’t share Shopify + analytics access or ship weekly,
                  don’t apply.
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[color:var(--panel-bg)] px-4 py-3 text-sm text-[color:var(--text-muted)]">
                    <span className="font-semibold text-[color:var(--text-main)]">
                      You get:
                    </span>{" "}
                    an impact-weighted backlog + weekly shipped improvements.
                  </div>
                  <div className="rounded-2xl bg-[color:var(--panel-bg)] px-4 py-3 text-sm text-[color:var(--text-muted)]">
                    <span className="font-semibold text-[color:var(--text-main)]">
                      You avoid:
                    </span>{" "}
                    redesigns without KPIs and reporting theater.
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-white shadow-sm">
                  <div className="relative h-[360px] sm:h-[420px]">
                    <div className="absolute inset-0 bg-[#f2e3da] opacity-55" />
                    <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-[#e9ddd3] blur-3xl opacity-70" />
                    <div className="absolute -bottom-16 -right-16 h-72 w-72 rounded-full bg-[#efe7e2] blur-3xl opacity-70" />

                    <div className="absolute inset-x-0 top-10 sm:top-12 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d8c7bc] bg-white/70 text-sm font-semibold tracking-wide text-[color:var(--text-main)]">
                        OS
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-8 sm:bottom-10 flex justify-center px-4 sm:px-6">
                      <div className="w-full max-w-[340px] rounded-2xl bg-white/80 px-5 py-4 backdrop-blur">
                        <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--accent)]">
                          Growth Operator System
                        </div>
                        <div className="mt-2 text-sm leading-[1.55] text-[color:var(--text-muted)]">
                          Diagnose → prioritize → ship weekly → scale winners.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[color:var(--text-muted)]">
                  <span>Featured systems</span>
                  <span className="text-[color:var(--accent)]">01</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* Main */}
        <section className="py-10 md:py-14">
          <div className="grid gap-10">
            <Section
              title="1) Positioning Statement"
              subtitle="Why pay me instead of ignoring me."
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Card title="You buy outcomes" kicker="What changes">
                  <ul className="mt-2 space-y-1.5">
                    <li>Higher conversion on high-intent pages (PDP/LP)</li>
                    <li>Higher AOV via bundles/upsells that protect brand</li>
                    <li>Higher repeat rate through post-purchase + retention</li>
                  </ul>
                </Card>
                <Card title="I reduce waste" kicker="What you stop doing">
                  <ul className="mt-2 space-y-1.5">
                    <li>Stop spending on traffic that lands on weak pages</li>
                    <li>Stop redesigning without a measurement plan</li>
                    <li>Stop “reporting theater” — decisions only</li>
                  </ul>
                </Card>
                <Card title="I ship like a product team" kicker="How it works">
                  <ul className="mt-2 space-y-1.5">
                    <li>Weekly releases with success thresholds</li>
                    <li>QA + rollback plan (protect revenue)</li>
                    <li>Documentation so you keep wins after I leave</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="2) Ideal Client Profile"
              subtitle="Who this is built for (and who it repels)."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Card title="Best fit">
                  <ul className="mt-2 space-y-1.5">
                    <li>E-commerce brand with consistent traffic (paid or organic)</li>
                    <li>Margin room to test offers/creative (not coupon-only)</li>
                    <li>Single owner for approvals (fast decisions)</li>
                    <li>Wants compounding gains over “one big launch”</li>
                  </ul>
                </Card>
                <Card title="Not a fit (by design)">
                  <ul className="mt-2 space-y-1.5">
                    <li>“Make it look premium” with no KPI commitment</li>
                    <li>Asking for a free audit disguised as a call</li>
                    <li>No access to data or unwilling to measure properly</li>
                    <li>Teams that can’t ship weekly changes</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="3) Business Problems You Solve"
              subtitle="Common leaks that quietly destroy ROAS and margin."
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Card title="PDPs that don’t sell">
                  <ul className="mt-2 space-y-1.5">
                    <li>Weak proof → low add-to-cart</li>
                    <li>Unclear variants/bundles → decision paralysis</li>
                    <li>Trust gaps → checkout drop-offs</li>
                  </ul>
                </Card>
                <Card title="Offer mismatch">
                  <ul className="mt-2 space-y-1.5">
                    <li>Discounts doing the job the offer should do</li>
                    <li>Bundles/subscriptions not positioned correctly</li>
                    <li>Creative promises X, landing proves nothing</li>
                  </ul>
                </Card>
                <Card title="Low LTV (CAC feels “too high”)">
                  <ul className="mt-2 space-y-1.5">
                    <li>Post-purchase doesn’t build repeat behavior</li>
                    <li>Email/SMS flows underperform</li>
                    <li>No segmentation → wasted sends</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="4) Signature Services / Systems"
              subtitle="Systems that produce outcomes (not task lists)."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Card title="Conversion Lift System (2–4 weeks)">
                  <ul className="mt-2 space-y-1.5">
                    <li>Funnel + PDP diagnostics (data + evidence)</li>
                    <li>Impact-weighted priority backlog</li>
                    <li>Ship: PDP modules, cart, checkout, landing pages</li>
                    <li>Measurement map: events + KPIs + thresholds</li>
                  </ul>
                </Card>
                <Card title="Retention Engine System (4–6 weeks)">
                  <ul className="mt-2 space-y-1.5">
                    <li>Flow architecture: welcome, abandon, post-purchase, winback</li>
                    <li>Offer sequencing: bundles, upsells, subscriptions</li>
                    <li>Segmentation to protect margin</li>
                    <li>Cohort/LTV view that drives actions</li>
                  </ul>
                </Card>
                <Card title="Creative → Site Alignment (weekly)">
                  <ul className="mt-2 space-y-1.5">
                    <li>Ad angles mapped to on-site proof blocks</li>
                    <li>Landing variants for top buyer intents</li>
                    <li>Reduce message mismatch → stabilize ROAS</li>
                    <li>Stop burning spend on pages that can’t convert</li>
                  </ul>
                </Card>
                <Card title="Storefront Performance & UX (as needed)">
                  <ul className="mt-2 space-y-1.5">
                    <li>Speed fixes that matter (not vanity scores)</li>
                    <li>Navigation/merchandising tuned for intent</li>
                    <li>Reusable components for rapid testing</li>
                    <li>Accessibility + QA guardrails</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              id="proof"
              title="5) Case Studies"
              subtitle="Use realistic placeholders now; swap in real metrics later."
            >
              <div className="grid gap-10">
                {/* FIX: make these actually responsive (your original had md:col-span without md:grid-cols) */}
                <div className="grid gap-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-4">
                    <FeaturedTile
                      href="#case-01"
                      tone="sage"
                      heightClass="h-[260px] sm:h-[280px] md:h-[320px]"
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div className="inline-flex w-fit rounded-full bg-white/70 px-3 py-1 text-xs text-[color:var(--text-muted)]">
                          PDP conversion lift
                        </div>

                        <div className="rounded-2xl bg-white/75 px-5 py-4 backdrop-blur">
                          <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--accent)]">
                            Result range
                          </div>
                          <div className="mt-2 text-2xl font-semibold tracking-tight text-[color:var(--text-main)]">
                            +8–20%
                          </div>
                          <div className="mt-1 text-sm text-[color:var(--text-muted)]">
                            PDP conversion (2–3 weeks)
                          </div>
                        </div>
                      </div>
                    </FeaturedTile>

                    <div id="case-01" className="scroll-mt-32">
                      <BackToFeatured />
                    </div>

                    <WorkCaption
                      index="01"
                      title="PDP proof rebuild → conversion lift"
                      meta="Trust + clarity above the fold • fewer checkout objections"
                    />
                  </div>

                  <div className="md:col-span-8">
                    <FeaturedTile
                      href="#case-02"
                      tone="warm"
                      heightClass="h-[260px] sm:h-[280px] md:h-[320px]"
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-[color:var(--text-muted)]">
                            Bundle strategy
                          </span>
                          <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-[color:var(--text-muted)]">
                            Cart rules
                          </span>
                          <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-[color:var(--text-muted)]">
                            Margin guardrails
                          </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="rounded-2xl bg-white/75 px-5 py-4 backdrop-blur">
                            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--accent)]">
                              Outcome
                            </div>
                            <div className="mt-2 text-xl font-semibold text-[color:var(--text-main)]">
                              +6–15% AOV
                            </div>
                            <div className="mt-1 text-sm text-[color:var(--text-muted)]">
                              Without conversion drop
                            </div>
                          </div>

                          <div className="rounded-2xl bg-white/75 px-5 py-4 backdrop-blur">
                            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--accent)]">
                              Guardrail
                            </div>
                            <div className="mt-2 text-xl font-semibold text-[color:var(--text-main)]">
                              Margin protected
                            </div>
                            <div className="mt-1 text-sm text-[color:var(--text-muted)]">
                              Offer does the work (not discounts)
                            </div>
                          </div>
                        </div>
                      </div>
                    </FeaturedTile>

                    <div id="case-02" className="scroll-mt-32">
                      <BackToFeatured />
                    </div>

                    <WorkCaption
                      index="02"
                      title="Bundles + cart strategy → AOV lift"
                      meta="Tiered offers • intent-based upsells • protects brand + margin"
                    />
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-8">
                    <FeaturedTile
                      href="#case-03"
                      tone="clay"
                      heightClass="h-[260px] sm:h-[280px] md:h-[320px]"
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div className="inline-flex w-fit rounded-full bg-white/70 px-3 py-1 text-xs text-[color:var(--text-muted)]">
                          Retention engine
                        </div>

                        <div className="rounded-2xl bg-white/75 px-5 py-4 backdrop-blur">
                          <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--accent)]">
                            Result range
                          </div>
                          <div className="mt-2 text-2xl font-semibold tracking-tight text-[color:var(--text-main)]">
                            +10–25%
                          </div>
                          <div className="mt-1 text-sm text-[color:var(--text-muted)]">
                            Repeat purchase rate (60–90 days)
                          </div>
                        </div>
                      </div>
                    </FeaturedTile>

                    <div id="case-03" className="scroll-mt-32">
                      <BackToFeatured />
                    </div>

                    <WorkCaption
                      index="03"
                      title="Post-purchase flows → repeat rate"
                      meta="Education + segmentation • winback timing • LTV unlocks spend"
                    />
                  </div>

                  <div className="md:col-span-4">
                    <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm">
                      <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--accent)]">
                        What I can show (NDA-friendly)
                      </div>

                      <ul className="mt-4 space-y-2 text-sm leading-[1.65] text-[color:var(--text-muted)]">
                        <li>• Before/after PDP modules + rationale</li>
                        <li>• Impact-weighted backlog template</li>
                        <li>• Flow maps + segmentation logic</li>
                        <li>• Event map + KPI definitions</li>
                      </ul>

                      <div className="mt-6 rounded-2xl bg-[color:var(--accent-soft)]/40 px-4 py-3 text-sm text-[color:var(--text-main)]">
                        <span className="font-semibold">Note:</span> Ranges are
                        realistic, not promises. Results depend on traffic
                        quality, offer strength, and execution speed.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            <Divider />

            <Section
              title="6) Framework / Methodology"
              subtitle="A simple operating system that prevents chaos."
            >
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                <Card title="Diagnose">
                  <ul className="mt-2 space-y-1.5">
                    <li>Find the leak that matters</li>
                    <li>Verify with data + evidence</li>
                    <li>Pick 1–2 north-star KPIs</li>
                  </ul>
                </Card>
                <Card title="Prioritize">
                  <ul className="mt-2 space-y-1.5">
                    <li>Rank by revenue impact</li>
                    <li>Set thresholds upfront</li>
                    <li>Kill low-leverage work</li>
                  </ul>
                </Card>
                <Card title="Ship">
                  <ul className="mt-2 space-y-1.5">
                    <li>Weekly releases</li>
                    <li>QA + rollback plan</li>
                    <li>Document what changed</li>
                  </ul>
                </Card>
                <Card title="Scale">
                  <ul className="mt-2 space-y-1.5">
                    <li>Keep winners, iterate losers</li>
                    <li>Turn wins into playbooks</li>
                    <li>Train your team on it</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="7) Tools & Tech Stack (strategic)"
              subtitle="Tools are infrastructure. The value is the decisions."
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Card title="Commerce layer">
                  <ul className="mt-2 space-y-1.5">
                    <li>Shopify + components built for testing</li>
                    <li>Offer modules (bundles/upsells) with guardrails</li>
                    <li>Performance + accessibility QA</li>
                  </ul>
                </Card>
                <Card title="Measurement layer">
                  <ul className="mt-2 space-y-1.5">
                    <li>Event definitions you can trust</li>
                    <li>Funnel views that drive actions</li>
                    <li>Decision notes (what we changed + why)</li>
                  </ul>
                </Card>
                <Card title="Retention layer">
                  <ul className="mt-2 space-y-1.5">
                    <li>Flow architecture + segmentation</li>
                    <li>Creative templates for speed</li>
                    <li>Reporting that avoids vanity metrics</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="8) Testimonials (outcome-focused)"
              subtitle="Placeholders now. Replace with real quotes later."
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Card title="“We stopped guessing.”" kicker="Placeholder">
                  <ul className="mt-2 space-y-1.5">
                    <li>Weekly shipping cadence</li>
                    <li>Clear KPI ownership</li>
                    <li>Less chaos, more revenue</li>
                  </ul>
                </Card>
                <Card title="“Best ROI work this quarter.”" kicker="Placeholder">
                  <ul className="mt-2 space-y-1.5">
                    <li>PDP improvements lifted conversion</li>
                    <li>Bundles increased AOV</li>
                    <li>Retention flows improved LTV</li>
                  </ul>
                </Card>
                <Card title="“Creative that actually sells.”" kicker="Placeholder">
                  <ul className="mt-2 space-y-1.5">
                    <li>Ad angles matched on-site proof</li>
                    <li>Landing pages converted reliably</li>
                    <li>Less wasted ad spend</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="9) Thought Leadership / Insights"
              subtitle="Signals you’re hiring an operator, not a task-doer."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Card title="Most “CRO” fails because the offer is weak">
                  <ul className="mt-2 space-y-1.5">
                    <li>UI tweaks won’t save unclear value</li>
                    <li>Fix offer first (bundle/sub/guarantee)</li>
                    <li>Then optimize the page that sells it</li>
                  </ul>
                </Card>
                <Card title="Message mismatch is paid-spend arson">
                  <ul className="mt-2 space-y-1.5">
                    <li>If ads promise X, landing must prove X immediately</li>
                    <li>Build proof blocks: reviews, demos, comparisons</li>
                    <li>ROAS stabilizes when proof is instant</li>
                  </ul>
                </Card>
                <Card title="Retention is the real CAC discount">
                  <ul className="mt-2 space-y-1.5">
                    <li>Repeat rate turns break-even into profit</li>
                    <li>Post-purchase is where brands earn LTV</li>
                    <li>Flows + offers beat “more newsletters”</li>
                  </ul>
                </Card>
                <Card title="Shipping rhythm beats perfect strategy">
                  <ul className="mt-2 space-y-1.5">
                    <li>Small weekly releases beat quarterly revamps</li>
                    <li>Learn fast, rollback fast, scale winners</li>
                    <li>Momentum is a conversion tactic</li>
                  </ul>
                </Card>
              </div>
            </Section>

            <Divider />

            <Section
              title="10) Offer Structure / Investment"
              subtitle="Priced to filter. Cheap shoppers bounce."
            >
              <div className="grid gap-4 md:grid-cols-3">
                <PricingCard
                  name="Conversion Lift Sprint"
                  forWhom="Fast impact on PDP/cart/checkout"
                  price="$1,500–$4,500"
                  includes={[
                    "Diagnostic + priority backlog",
                    "2–6 shipped improvements",
                    "Event map + KPI definitions",
                    "Weekly review + async updates",
                  ]}
                  guardrails={[
                    "Access: Shopify + analytics",
                    "Weekly shipping cadence",
                    "KPI commitment (CVR/AOV)",
                    "No “design-only” scope",
                  ]}
                />
                <PricingCard
                  name="Growth Operator Retainer"
                  forWhom="Compounding wins (conversion + retention)"
                  price="$2,500–$8,000 / mo"
                  includes={[
                    "Weekly releases (tests + improvements)",
                    "Landing/PDP modules + offer iteration",
                    "Retention flows + segmentation",
                    "Monthly decision summary (not slide theater)",
                  ]}
                  guardrails={[
                    "90-day minimum",
                    "Decision-maker attendance",
                    "Test budget for creative/dev",
                    "No always-on emergency culture",
                  ]}
                  highlight="Best fit"
                />
                <PricingCard
                  name="Install the System"
                  forWhom="Full growth OS installed + documented"
                  price="$6,000–$15,000"
                  includes={[
                    "Instrumentation + event definitions",
                    "Reusable components for testing",
                    "Retention engine + offers",
                    "Playbooks + handoff",
                  ]}
                  guardrails={[
                    "Single owner for approvals",
                    "Clean scope (no endless add-ons)",
                    "Timeline discipline",
                    "Data access on day 1",
                  ]}
                />
              </div>

              <div className="mt-6 rounded-2xl border border-slate-800/70 bg-slate-950/45 p-5 backdrop-blur">
                <div className="text-sm font-semibold text-slate-50">
                  Guarantees (realistic)
                </div>
                <ul className="mt-3 grid gap-2 text-sm text-[color:var(--text-body)] md:grid-cols-2">
                  <li>• No guaranteed numbers (too many variables).</li>
                  <li>• Guaranteed clarity: what shipped, what changed, what’s next.</li>
                  <li>• If your constraints block progress, I flag it early and pause work.</li>
                  <li>• If I’m the blocker, we fix it fast or we stop.</li>
                </ul>
              </div>
            </Section>

            <Divider />

            <Section
              id="cta"
              title="11) Application Funnel"
              subtitle="Built to filter low-quality clients and protect your time."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Card title="Step 1: 3-minute fit check (no free audits)">
                  <ul className="mt-2 space-y-1.5">
                    <li>Store URL + monthly revenue range</li>
                    <li>Main traffic source + top constraint</li>
                    <li>Who approves changes + how fast</li>
                    <li>Target KPI: conversion, AOV, repeat rate (pick 1–2)</li>
                  </ul>
                </Card>

                <Card title="Step 2: 15-minute screening call">
                  <ul className="mt-2 space-y-1.5">
                    <li>Confirm goals, constraints, timeline</li>
                    <li>Validate data + shipping cadence</li>
                    <li>If not a fit: fast “no” + recommended next step</li>
                    <li>If fit: short plan + package match</li>
                  </ul>
                </Card>

                <Card title="Step 3: Paid diagnostic (optional, high ROI)">
                  <ul className="mt-2 space-y-1.5">
                    <li>1-week review + prioritized backlog</li>
                    <li>Stops scope creep before it starts</li>
                    <li>Credits toward retainer if we proceed</li>
                  </ul>
                </Card>

                <Card title="Apply now (placeholders)">
                  <div className="mt-2 space-y-3">
                    <a
                      href={APPLY_HERO}
                      className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] px-4 py-3 text-sm font-semibold text-white shadow-lg"
                    >
                      Placeholder: Application link →
                    </a>

                    <a
                      href="mailto:you@example.com?subject=E-commerce%20Freelance%20Application&body=Store%20URL:%0ARevenue%20range:%0ATraffic%20source:%0ATop%20constraint:%0ADecision-maker:%0AShipping%20cadence:%0ATarget%20KPIs:%0ATimeline:"
                      className="inline-flex w-full items-center justify-center rounded-xl border border-slate-800/70 bg-slate-900/35 px-4 py-3 text-sm font-semibold text-slate-100 hover:bg-slate-900"
                    >
                      Placeholder: Apply by email (mailto)
                    </a>

                    <div className="rounded-xl border border-slate-800/70 bg-slate-950/35 p-3 text-xs text-[color:var(--text-body)]">
                      Send me your Google Form URL or your email and I’ll wire
                      the CTA properly. (Google Form gets embedded here via
                      iframe.)
                    </div>
                  </div>
                </Card>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-800/70 bg-gradient-to-r from-slate-950/55 via-slate-950/30 to-slate-950/55 p-5 backdrop-blur">
                <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-slate-50">
                      Hard filter
                    </div>
                    <div className="mt-1 text-sm text-[color:var(--text-body)]">
                      If you can’t share data or can’t ship weekly, don’t apply.
                    </div>
                  </div>
                  <a
                    href={APPLY_HERO}
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-white"
                  >
                    Apply (fit check) →
                  </a>
                </div>
              </div>
            </Section>

            <div className="h-8" />
          </div>
        </section>

        <footer className="pb-6">
          <Divider />
          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-3 text-xs text-[color:var(--text-muted)]">
            <div>© {new Date().getFullYear()} — E-commerce Freelance Operator</div>
            <div className="flex gap-3">
              <a className="hover:text-[color:var(--text-body)]" href="#proof">
                Proof
              </a>
              <a
                href={APPLY_STICKY}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--text-body)]"
              >
                Apply
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Sticky CTA with safe-area padding */}
      <div className="safe-bottom">
        <StickyCta />
      </div>
    </main>
  );
}
