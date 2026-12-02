"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue } from "motion/react";
import type { Messages } from "next-intl";
import Eyebrow from "@/components/motion/Eyebrow";
import Image from "next/image";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { examples, exampleShot } from "@/content/websites";
import type { DemoLang } from "@/demos/types";
import Heading from "./Heading";

type Copy = Messages["pages"]["websites"];
/**
 * What every scene gets: the copy, the example site sent in step 1 (a real demo, in the visitor's market), and whether
 * the visitor asked for less motion. The app-wide MotionConfig only switches off transform animations, so the width,
 * height and stroke animations below are zeroed here as well.
 */
type SceneProps = { v: Copy["stepsVisual"]; lang: DemoLang; reduce: boolean };
const sent = examples.reformas[0];
const STEP_MS = 4000;
const ease = [0.16, 1, 0.3, 1] as const;

/** Step 1: the WhatsApp message with the example link arrives. */
function SceneExample({ v, lang }: SceneProps) {
  return (
    <div className="flex h-full flex-col justify-end gap-3 bg-[#efeae2] p-6">
      <motion.div initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease }} className="max-w-[82%] self-start rounded-2xl rounded-tl-sm bg-white p-3.5 text-[14px] text-ink shadow-sm">
        <p className="mb-1 text-[12px] font-semibold text-signal-deep">{v.chatFrom}</p>
        {v.chatText}
        <span className="mt-2 block overflow-hidden rounded-lg border border-line">
          <span className="relative block aspect-[1512/600] bg-paper">
            <Image src={exampleShot(sent.id, lang, "mac")} alt="" fill sizes="280px" className="object-cover object-top" />
          </span>
          <span className="block truncate px-2.5 py-1.5 font-mono text-[11px] text-steel">{sent.host[lang]}</span>
        </span>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.45, ease }} className="max-w-[70%] self-end rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-3.5 py-2.5 text-[14px] text-ink shadow-sm">
        {v.chatReply}
      </motion.div>
    </div>
  );
}

/** Step 2: logo, photos, services and areas drop into the project. */
function SceneMaterial({ v }: SceneProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 p-6">
      <div className="grid w-full max-w-[320px] grid-cols-2 gap-3">
        {v.files.map((f, i) => (
          <motion.span
            key={f}
            initial={{ opacity: 0, y: -28, rotate: i % 2 ? 6 : -6 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.15 + i * 0.22, duration: 0.55, ease }}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-3 text-[14px] font-medium shadow-sm"
          >
            <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${i === 0 ? "bg-signal" : "bg-ink"}`} />
            {f}
          </motion.span>
        ))}
      </div>
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 1.4, ease }} className="h-1.5 w-full max-w-[320px] origin-left rounded-full bg-signal" />
    </div>
  );
}

/** Step 3: the site builds, then the badge flips to "live". */
function SceneLive({ v, lang, reduce }: SceneProps) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-line bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line" />)}</span>
          <span className="mx-auto truncate rounded bg-paper px-2 py-0.5 font-mono text-[10px] text-steel">{sent.host[lang]}</span>
        </div>
        <div className="flex flex-col gap-2.5 p-4">
          {[100, 70, 85, 55].map((w, i) => (
            <motion.span key={i} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: reduce ? 0 : 0.15 + i * 0.18, duration: reduce ? 0 : 0.6, ease }} className={`block h-3 rounded ${i === 0 ? "h-6 bg-ink" : "bg-line"}`} />
          ))}
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.4 }} className="mt-1 block h-16 rounded-lg bg-[linear-gradient(135deg,#d9d2c3,#efeae2)]" />
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <span className="eyebrow text-steel">{v.time}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key="live" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, duration: 0.4, ease }} className="eyebrow flex items-center gap-1.5 rounded-full bg-signal px-2.5 py-1 text-white">
              <span className="size-1.5 animate-pulse rounded-full bg-white" />
              {v.live}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Step 4: the monthly care, ticked off month by month. */
function SceneCare({ v, reduce }: SceneProps) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <ul className="flex w-full max-w-[320px] flex-col gap-2.5">
        {v.care.map((c, i) => (
          <motion.li key={c} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.25, duration: 0.45, ease }} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-[14px] font-medium shadow-sm">
            {c}
            <motion.svg viewBox="0 0 24 24" className="size-5 text-signal" aria-hidden="true">
              <motion.path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: reduce ? 0 : 0.5 + i * 0.25, duration: reduce ? 0 : 0.5, ease }} />
            </motion.svg>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const scenes = [SceneExample, SceneMaterial, SceneLive, SceneCare];

/** The four steps as a stepper: it advances on its own while in view (pausable), and each step plays its own small scene. */
export default function HowItWorks({ copy, lang }: { copy: Copy; lang: DemoLang }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Holding a pointer over, or keyboard focus in, the steps pauses the clock so the step being read doesn't move.
  const [holding, setHolding] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotionSafe();
  const running = inView && !paused && !holding && !reduce;
  // Progress of the current step, 0 → 1. A motion value, so the bar moves every frame without re-rendering.
  const progress = useMotionValue(0);
  const steps = copy.steps.length;

  // One continuous clock: pausing (button, or scrolled away) keeps the time already spent on the step.
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / STEP_MS;
      last = now;
      if (next >= 1) {
        progress.set(0);
        setActive((a) => (a + 1) % steps);
      } else progress.set(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, steps, progress]);

  const select = (i: number) => {
    progress.set(0);
    setActive(i);
  };

  const Scene = scenes[active];

  return (
    <section className="border-t border-line bg-white">
      <div className="shell flex flex-col gap-12 py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex min-w-0 max-w-[720px] flex-col gap-5">
            <div data-reveal><Eyebrow className="text-signal-deep">{copy.stepsEyebrow}</Eyebrow></div>
            <Heading lines={copy.stepsTitle} />
          </div>
          {/* The label names the action (Pause or Play), so the button has no aria-pressed: a toggle would read "Play, pressed". */}
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="eyebrow flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-steel transition-colors hover:border-ink hover:text-ink"
            >
              <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
              {paused ? copy.stepsPlay : copy.stepsPause}
            </button>
          )}
        </div>

        <div
          ref={ref}
          data-reveal
          className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10"
        >
          <ol
            role="tablist"
            aria-label={copy.stepsEyebrow}
            aria-orientation="vertical"
            className="flex flex-col border-t border-ink"
            onPointerEnter={() => setHolding(true)}
            onPointerLeave={() => setHolding(false)}
            onFocus={() => setHolding(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setHolding(false);
            }}
            onKeyDown={(e) => {
              const next =
                e.key === "ArrowDown" || e.key === "ArrowRight" ? (active + 1) % steps
                : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (active - 1 + steps) % steps
                : e.key === "Home" ? 0
                : e.key === "End" ? steps - 1
                : -1;
              if (next < 0) return;
              e.preventDefault();
              select(next);
              document.getElementById(`how-${next}`)?.focus();
            }}
          >
            {copy.steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} role="presentation" className="border-b border-line">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    aria-controls="how-panel"
                    id={`how-${i}`}
                    onClick={() => select(i)}
                    className="group relative grid w-full grid-cols-[48px_minmax(0,1fr)] gap-4 py-6 text-left"
                  >
                    <span className={`font-mono text-[13px] transition-colors duration-300 ${on ? "text-signal-deep" : "text-steel"}`}>0{i + 1}</span>
                    <span className="flex min-w-0 flex-col gap-2">
                      <span className={`text-[clamp(20px,1.8vw,24px)] font-semibold tracking-[-0.03em] transition-colors duration-300 ${on ? "text-ink" : "text-steel group-hover:text-ink"}`}>{s.title}</span>
                      {/* Collapsed bodies are hidden from screen readers too, so the tab is announced by its title alone. */}
                      <motion.span aria-hidden={!on} initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.45, ease }} className="overflow-hidden text-[15px] text-steel">
                        {s.body}
                      </motion.span>
                    </span>
                    {/* Progress along the bottom edge while this step is showing. */}
                    <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden">
                      {on && <motion.span className="block h-full origin-left bg-signal" style={{ scaleX: reduce ? 1 : progress }} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div id="how-panel" role="tabpanel" aria-labelledby={`how-${active}`} className="relative min-h-[340px] overflow-hidden rounded-[22px] border border-line bg-paper">
            <AnimatePresence mode="wait">
              <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <Scene v={copy.stepsVisual} lang={lang} reduce={reduce} />
              </motion.div>
            </AnimatePresence>
            <span className="eyebrow absolute left-5 top-5 rounded-full bg-ink px-3 py-1.5 text-paper">0{active + 1} / 0{copy.steps.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
