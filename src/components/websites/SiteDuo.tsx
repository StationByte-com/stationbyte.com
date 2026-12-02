"use client";

import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import SplitFlap from "@/components/motion/SplitFlap";
import { MacBook, IPhone } from "./DeviceFrames";
import { exampleShot, heroExample, isDarkBar } from "@/content/websites";
import type { DemoLang } from "@/demos/types";

type SiteDuoProps = {
  desktopAlt: string;
  phoneAlt: string;
  badge: string;
  tradesLabel: string;
  trades: string[];
  /** Which language version of the example to show (the visitor's market). */
  lang: DemoLang;
};

/** An example client website on a MacBook and an iPhone, leaning toward the cursor, with the trades it is made for on a split-flap board. */
export default function SiteDuo({ desktopAlt, phoneAlt, badge, tradesLabel, trades, lang }: SiteDuoProps) {
  const reduce = useReducedMotionSafe();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 80, damping: 20 });
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 80, damping: 20 });
  const ex = heroExample;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="eyebrow text-steel">{tradesLabel}</span>
        <SplitFlap words={trades} hold={2200} once className="text-[13px] sm:text-[15px]" />
      </div>
      {/* Phones see the phone: the example at the size they are holding it. */}
      <div className="mx-auto w-[62%] max-w-[300px] md:hidden">
        <IPhone src={exampleShot(ex.id, lang, "iphone")} alt={phoneAlt} sizes="62vw" bar={ex.bar[lang]} dark={isDarkBar(ex.bar[lang])} priority="preload" />
      </div>
      <div
        className="relative hidden [perspective:1400px] md:block"
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative pb-[6%] pr-[14%] [transform-style:preserve-3d]">
          <MacBook src={exampleShot(ex.id, lang, "mac")} alt={desktopAlt} url={ex.host[lang]} sizes="(min-width: 1024px) 42vw, 86vw" priority="eager" />
          <motion.div style={{ x: px }} className="absolute bottom-0 right-0 w-[26%] [transform:translateZ(60px)]">
            <IPhone src={exampleShot(ex.id, lang, "iphone")} alt={phoneAlt} sizes="220px" bar={ex.bar[lang]} dark={isDarkBar(ex.bar[lang])} priority="eager" />
          </motion.div>
          <span className="eyebrow absolute -top-3 left-[8%] rounded-full bg-signal px-3 py-1.5 text-white shadow-lg">{badge}</span>
        </motion.div>
      </div>
    </div>
  );
}
