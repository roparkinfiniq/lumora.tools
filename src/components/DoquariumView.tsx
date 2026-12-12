import { useEffect, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight, CalendarDays, ChevronDown, Layers, ListChecks, Mail, Monitor, Tags } from "lucide-react";
import { DELETE_PATH, DOQUARIUM, PRIVACY_PATH, type PolicyLang } from "../data/doquarium";
import { DOQUARIUM_HOME } from "../data/doquariumHome";
import { applySeo } from "../seo";
import DoquariumReel from "./DoquariumReel";
import StoreBadges from "./StoreBadges";

// Doquarium official homepage: /doquarium (English) and /doquarium/ko (Korean).
// Copy lives in src/data/doquariumHome.ts. Pictures are in public/media/doquarium/site/,
// drawn by the doquarium repo's design/brand/site/make_site.py: one still deep-sea
// backdrop for the whole page (bg-wide / bg-tall), the creatures around the hero reel
// (hero, transparent), and one transparent phone scene per feature and language.

export const DOQUARIUM_PATH = "/doquarium";
const TEAL = "#3ef2ff";

export function doquariumLangFromPath(path: string): PolicyLang {
  return /\/ko\/?$/.test(path) ? "ko" : "en";
}

const SEO: Record<PolicyLang, { title: string; description: string }> = {
  en: {
    title: "Doquarium — Finish a Task, Feed Your Fish | A Neon To-Do App",
    description:
      "Doquarium is a to-do app with a neon fish tank. Finish tasks to feed and grow your fish, hatch rare eggs, and share a tank with friends. Out now on Google Play and the App Store. Manage your to-dos on the web, too.",
  },
  ko: {
    title: "두쿠아리움 — 할 일 끝내면 물고기가 냠! 네온 어항 할 일 앱",
    description:
      "두쿠아리움은 네온 어항이 있는 할 일 앱이에요. 할 일을 끝내면 물고기가 먹고 자라고, 알을 깨고, 친구랑 같은 어항을 키워요. Google Play와 App Store에서 받을 수 있고, 컴퓨터에서는 웹으로 할 일을 관리해요.",
  },
};

const WEB_ICONS = [ListChecks, Tags, CalendarDays, Layers];

function Scene({ lang, shot, alt }: { lang: PolicyLang; shot: string; alt: string }) {
  return (
    <img
      src={`/media/doquarium/site/${lang}-${shot}.webp`}
      alt={alt}
      width={900}
      height={1433}
      loading="lazy"
      decoding="async"
      className="block w-full max-w-[360px] md:max-w-[460px] h-auto mx-auto -mb-[22%]"
    />
  );
}

export default function DoquariumView({ onOpen }: { onOpen: (view: string) => void }) {
  const [lang, setLang] = useState<PolicyLang>(() => doquariumLangFromPath(window.location.pathname));
  const t = DOQUARIUM_HOME[lang];

  useEffect(() => {
    const url = lang === "ko" ? `${DOQUARIUM_PATH}/ko` : DOQUARIUM_PATH;
    const path = window.location.pathname.replace(/\/$/, "");
    if ((path === DOQUARIUM_PATH || path === `${DOQUARIUM_PATH}/ko`) && path !== url) {
      window.history.replaceState(window.history.state, "", url);
    }
    document.documentElement.lang = lang;
    applySeo(SEO[lang], url);
    return () => {
      document.documentElement.lang = "en";
    };
  }, [lang]);

  // Open a sub-page (privacy, account deletion, web to-dos) in the same language.
  const open = (view: string, base: string) => (e: MouseEvent) => {
    e.preventDefault();
    window.history.pushState({ view }, "", lang === "ko" ? `${base}/ko` : base);
    onOpen(view);
  };
  const subHref = (base: string) => (lang === "ko" ? `${base}/ko` : base);

  return (
    <div className="relative -mt-32 lg:-mt-48 overflow-x-clip">
      {/* The sea: one still backdrop for the whole page (sticky inside a full-height layer, so the page scrolls over it and it stops at the footer) */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="sticky top-0 h-screen overflow-hidden">
          <picture>
            <source media="(min-width: 768px)" srcSet="/media/doquarium/site/bg-wide.webp" />
            <img src="/media/doquarium/site/bg-tall.webp" alt="" decoding="async" fetchPriority="high" className="h-full w-full object-cover" />
          </picture>
          <div className="absolute inset-0 bg-[#03070d]/50" />
        </div>
      </div>

      <div className="relative">
        {/* Hero: words on the left, the real app moving on the right, creatures swimming around it */}
        <section className="container max-w-6xl mx-auto px-6 pt-28 lg:pt-40 pb-20 md:pb-28 md:min-h-[100vh] flex flex-col">
          <div className="flex justify-end mb-6 md:mb-4">
            <div className="inline-flex p-1 rounded-full bg-black/40 backdrop-blur border border-white/10" role="group" aria-label="Language">
              {(["en", "ko"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-4 py-1.5 rounded-full text-xs font-display font-bold transition-colors ${
                    lang === l ? "bg-white text-black" : "text-white/60 hover:text-white"
                  }`}
                >
                  {DOQUARIUM_HOME[l].langLabel}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-16 md:gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
              <div className="inline-flex px-3 py-1.5 rounded-[12px] bg-black/30 backdrop-blur border border-white/10 mb-8 items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3ef2ff] shadow-[0_0_8px_rgba(62,242,255,0.9)]" />
                <span className="text-[11px] font-display font-bold uppercase tracking-widest text-white/80">{t.badge}</span>
              </div>
              {lang === "ko" && <p className="text-sm font-display font-bold tracking-[0.3em] text-[#3ef2ff] mb-2">DOQUARIUM</p>}
              <h1 className="text-5xl sm:text-6xl lg:text-[84px] font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50 tracking-tight leading-[1.08] mb-6">
                {lang === "ko" ? "두쿠아리움." : "Doquarium."}
              </h1>
              <p className="text-xl md:text-2xl font-display font-bold text-[#3ef2ff] mb-6 [text-shadow:0_0_18px_rgba(62,242,255,0.45)]">{t.tagline}</p>
              <p className="text-base sm:text-lg text-white/75 font-medium mb-10 leading-relaxed">{t.lead}</p>
              <StoreBadges lang={lang} />
              <a
                href={subHref("/doquarium/app")}
                onClick={open("doquarium-app", "/doquarium/app")}
                className="mt-4 w-full max-w-lg flex items-center justify-between gap-3 h-14 px-5 rounded-xl bg-black/30 backdrop-blur border border-[#3ef2ff]/25 text-[#8ff7ff] font-display font-bold text-sm hover:bg-[#3ef2ff]/[0.08] hover:border-[#3ef2ff]/40 transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Monitor className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t.webCta}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </motion.div>
            <div className="relative flex justify-center py-10 md:py-0">
              {/* hero-back / hero-front leave the middle empty for the phone (1600x1400 art, phone slot ~37% wide); the front one overlaps its edge a little */}
              <img
                src="/media/doquarium/site/hero-back.webp"
                alt=""
                aria-hidden
                width={1200}
                height={1050}
                decoding="async"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[730px] sm:w-[810px] max-w-none"
              />
              <div className="relative w-[270px] sm:w-[300px]" key={lang}>
                <DoquariumReel lang={lang} label={t.reelLabel} />
              </div>
              <img
                src="/media/doquarium/site/hero-front.webp"
                alt=""
                aria-hidden
                width={1200}
                height={1050}
                decoding="async"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[730px] sm:w-[810px] max-w-none"
              />
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="container max-w-6xl mx-auto px-6 mb-24 md:mb-32">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-6">{t.storyTitle}</h2>
            {t.story.map((p) => (
              <p key={p} className="text-lg text-white/70 font-medium leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Features: a phone drifting in the sea, left and right in turn */}
        <section className="container max-w-6xl mx-auto px-6 mb-28 flex flex-col gap-20 md:gap-6">
          {t.features.map((f, i) => (
            <motion.div
              key={f.shot}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-16"
            >
              <div className={i % 2 ? "md:order-2" : ""}>
                <Scene lang={lang} shot={f.shot} alt={f.alt} />
              </div>
              <div className={`max-w-xl ${i % 2 ? "md:order-1 md:justify-self-end" : ""}`}>
                <span className="font-mono text-xs text-[#3ef2ff]/70">0{i + 1}</span>
                <h3 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mt-2 mb-6">{f.title}</h3>
                {f.body.map((p) => (
                  <p key={p} className="text-base md:text-lg text-white/70 font-medium leading-relaxed mb-3">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </section>

        {/* More */}
        <section className="container max-w-6xl mx-auto px-6 mb-28">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-10">{t.moreTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.more.map((m) => (
              <div key={m.title} className="rounded-[24px] bg-[#04080e]/70 border border-white/[0.07] p-7">
                <h3 className="text-lg font-display font-bold text-white mb-2">{m.title}</h3>
                <p className="text-sm text-white/65 font-medium leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* On the web: what you can do from a computer */}
        <section className="container max-w-6xl mx-auto px-6 mb-28">
          <div className="relative rounded-[40px] border border-[#3ef2ff]/15 bg-[#04101a]/75 px-6 py-12 md:px-14 md:py-14 overflow-hidden">
            <div className="absolute -top-10 right-0 w-2/3 h-40 bg-[#3ef2ff]/10 blur-[100px] pointer-events-none" />
            <div className="relative max-w-3xl mb-10">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-bold tracking-widest text-[#3ef2ff]/80 mb-4">
                <Monitor className="h-4 w-4" /> lumora.tools/doquarium/app
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">{t.webTitle}</h2>
              <p className="text-lg text-white/65 font-medium leading-relaxed">{t.webSub}</p>
            </div>
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {t.web.map((w, i) => {
                const Icon = WEB_ICONS[i % WEB_ICONS.length];
                return (
                  <div key={w.title} className="rounded-[24px] bg-black/30 border border-white/5 p-6 flex gap-4">
                    <span className="h-10 w-10 shrink-0 rounded-xl bg-[#3ef2ff]/10 border border-[#3ef2ff]/20 flex items-center justify-center text-[#3ef2ff]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-display font-bold text-white mb-1.5">{w.title}</h3>
                      <p className="text-sm text-white/65 font-medium leading-relaxed">{w.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={subHref("/doquarium/app")}
                onClick={open("doquarium-app", "/doquarium/app")}
                className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-[#3ef2ff] text-[#062226] font-display font-bold text-sm hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(62,242,255,0.45)] transition-all"
              >
                {t.webOpen} <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-white/45 font-medium">{t.webNote}</p>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="container max-w-6xl mx-auto px-6 mb-28">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">{t.principlesTitle}</h2>
            <p className="text-lg text-white/65 font-medium">{t.principlesSub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.principles.map((p) => (
              <div key={p.title} className="border-l-2 pl-5" style={{ borderColor: `${TEAL}55` }}>
                <h3 className="font-display font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-white/65 font-medium leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="container max-w-6xl mx-auto px-6 mb-28">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-8">{t.faqTitle}</h2>
          <div className="max-w-3xl flex flex-col gap-3">
            {t.faq.map((item) => (
              <details key={item.q} className="group rounded-2xl bg-[#04080e]/65 border border-white/[0.07] open:border-[#3ef2ff]/20">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 font-display font-bold text-white">
                  {item.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-white/40 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-sm md:text-base text-white/65 font-medium leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact + legal */}
        <section className="container max-w-6xl mx-auto px-6 mb-32">
          <div className="relative max-w-4xl mx-auto rounded-[40px] border border-[#3ef2ff]/15 bg-[#04080e]/75 px-8 py-14 md:px-16 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#3ef2ff]/15 blur-[100px] pointer-events-none" />
            <h2 className="relative text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-4">{t.contactTitle}</h2>
            <p className="relative text-white/65 mb-10 max-w-xl mx-auto">{t.contactBody}</p>
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`mailto:${DOQUARIUM.contactEmail}`}
                className="flex items-center gap-2 px-6 h-12 rounded-xl bg-white text-black font-display font-bold text-sm hover:-translate-y-0.5 transition-transform"
              >
                <Mail className="h-4 w-4" /> {DOQUARIUM.contactEmail}
              </a>
            </div>
            <div className="relative mt-8 flex items-center justify-center gap-6 text-xs font-medium text-white/40">
              <a
                href={subHref(PRIVACY_PATH)}
                onClick={open("doquarium-privacy", PRIVACY_PATH)}
                className="hover:text-white underline underline-offset-4 decoration-white/20"
              >
                {t.privacy}
              </a>
              <a
                href={subHref(DELETE_PATH)}
                onClick={open("doquarium-delete", DELETE_PATH)}
                className="hover:text-white underline underline-offset-4 decoration-white/20"
              >
                {t.deleteAccount}
              </a>
            </div>
          </div>
        </section>

        {/* the sea fades into the site footer */}
        <div aria-hidden className="h-32 bg-gradient-to-b from-transparent to-lumora-bg" />
      </div>
    </div>
  );
}
