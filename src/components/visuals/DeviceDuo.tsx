"use client";

import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useLocale, useMessages } from "next-intl";
import { BrowserFrame, PhoneFrame } from "@/components/site/Frames";
import { appShot } from "@/content/work";
import type { Locale } from "@/i18n/locales";

/** Calenspot on desktop and phone, leaning gently toward the cursor (Apple-style product staging, real screenshots). */
export default function DeviceDuo() {
  const t = useMessages().visuals.deviceDuo;
  const locale = useLocale() as Locale;
  const reduce = useReducedMotionSafe();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 80, damping: 20 });
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 80, damping: 20 });

  return (
    <div
      className="relative [perspective:1400px]"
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
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative pb-[14%] pr-[18%] [transform-style:preserve-3d]">
        <BrowserFrame src="/images/calenspot-desktop.webp" alt={t.desktopAlt} url="calenspot.com" sizes="(min-width: 1024px) 40vw, 80vw" priority />
        <motion.div style={{ x: px }} className="absolute bottom-0 right-0 w-[34%] [transform:translateZ(60px)]">
          {/* The top of the 600 × 1304 app screen on purpose: the full height would make this phone too small to read. */}
          <PhoneFrame src={appShot(locale, "today")} alt={t.phoneAlt} sizes="200px" aspect="aspect-[390/640]" />
        </motion.div>
        <span className="eyebrow absolute -top-3 left-6 rounded-full bg-signal px-3 py-1.5 text-white shadow-lg">{t.live}</span>
      </motion.div>
    </div>
  );
}
