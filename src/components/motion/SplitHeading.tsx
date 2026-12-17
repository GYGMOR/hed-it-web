"use client";

import { motion, type Variants } from "framer-motion";
import { Fragment } from "react";
import { cn, EASE, parseAccent } from "@/lib/utils";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accentClassName?: string;
  delay?: number;
  /** "mount" animiert sofort, "view" beim Hineinscrollen */
  trigger?: "mount" | "view";
  stagger?: number;
  srPrefix?: string;
  /** Sichtbare Dachzeile innerhalb der Überschrift (z. B. Keyword für SEO) */
  eyebrow?: string;
  eyebrowClassName?: string;
};

const container: Variants = {
  hidden: {},
  show: ({ delay, stagger }: { delay: number; stagger: number }) => ({
    transition: { delayChildren: delay, staggerChildren: stagger },
  }),
};

const line: Variants = {
  hidden: { y: "105%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 1.1, ease: EASE } },
};

/**
 * Überschrift, deren Zeilen (getrennt durch "\n") aus einer Maske nach oben gleiten.
 * Text in *Sternchen* erscheint im Marken-Verlauf.
 */
export default function SplitHeading({
  text,
  as = "h2",
  className,
  accentClassName = "text-gradient",
  delay = 0,
  trigger = "view",
  stagger = 0.1,
  srPrefix,
  eyebrow,
  eyebrowClassName,
}: Props) {
  const Comp = motion[as];
  const lines = text.split("\n");
  const animationProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.35 } };

  return (
    <Comp className={className} variants={container} custom={{ delay, stagger }} {...animationProps}>
      {srPrefix && <span className="sr-only">{srPrefix}</span>}
      {eyebrow && (
        <motion.span
          className={cn("t-eyebrow text-gradient mb-4 inline-block", eyebrowClassName)}
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
        >
          {eyebrow}
          <span className="sr-only">: </span>
        </motion.span>
      )}
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span variants={line} className="block will-change-transform">
            {parseAccent(l).map((seg, j) => (
              <Fragment key={j}>{seg.accent ? <span className={cn(accentClassName)}>{seg.text}</span> : seg.text}</Fragment>
            ))}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
