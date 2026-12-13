"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn, EASE } from "@/lib/utils";
import { errorText } from "./helpers";
import { IAlert, ICheck, IPen } from "./icons";
import { usePortal } from "./PortalProvider";
import { Btn, Checkbox, Input, Modal, Notice } from "./ui";

const SCRIPT_FONT = '"Segoe Script", "Snell Roundhand", "Brush Script MT", "Apple Chancery", cursive';

/**
 * PNG als Data-URL (Feld signatureData) in einfacher Auflösung, wie das bisherige Portal (Canvas ca. 620 × 160 px).
 * Hält die Nutzlast klein, auch auf Retina-Displays (Body-Limit der API).
 */
function toPng(c: HTMLCanvasElement) {
  const width = c.clientWidth || c.width;
  const ratio = c.width / Math.max(1, width);
  if (ratio <= 1) return c.toDataURL("image/png");
  const out = document.createElement("canvas");
  out.width = Math.round(c.width / ratio);
  out.height = Math.round(c.height / ratio);
  const g = out.getContext("2d");
  if (!g) return c.toDataURL("image/png");
  g.imageSmoothingQuality = "high";
  g.drawImage(c, 0, 0, out.width, out.height);
  return out.toDataURL("image/png");
}

/** Unterschriftenfeld: zeichnen (Maus, Finger, Stift) oder Namen tippen. Liefert ein PNG (Data-URL). */
function SignaturePad({ onChange: onChangeProp }: { onChange: (data: string | null) => void }) {
  const { t } = usePortal();
  // Stabile Referenz, damit ein Re-Render der Eltern das Feld nicht leert
  const onChangeRef = useRef(onChangeProp);
  useEffect(() => {
    onChangeRef.current = onChangeProp;
  });
  const onChange = useCallback((data: string | null) => onChangeRef.current(data), []);
  const s = t.signature;
  const [mode, setMode] = useState<"draw" | "type">("draw");
  const [typed, setTyped] = useState("");
  const [hasInk, setHasInk] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);

  const ctx = () => canvas.current?.getContext("2d") ?? null;

  const resize = useCallback(() => {
    const c = canvas.current;
    const w = wrap.current;
    if (!c || !w) return;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    const width = w.clientWidth;
    const height = 176;
    c.width = Math.round(width * ratio);
    c.height = Math.round(height * ratio);
    c.style.width = `${width}px`;
    c.style.height = `${height}px`;
    const g = c.getContext("2d");
    if (g) {
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.lineCap = "round";
      g.lineJoin = "round";
      g.strokeStyle = "#1d1d1f";
      g.fillStyle = "#1d1d1f";
    }
    setHasInk(false);
    onChange(null);
  }, [onChange]);

  useEffect(() => {
    resize();
    const ro = new ResizeObserver(() => resize());
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [resize, mode]);

  const clear = () => {
    const c = canvas.current;
    const g = ctx();
    if (c && g) g.clearRect(0, 0, c.width, c.height);
    setHasInk(false);
    setTyped("");
    onChange(null);
  };

  const renderTyped = (name: string) => {
    const c = canvas.current;
    const g = ctx();
    if (!c || !g) return;
    const width = c.clientWidth;
    g.clearRect(0, 0, c.width, c.height);
    if (!name.trim()) {
      onChange(null);
      return;
    }
    let size = 48;
    g.font = `${size}px ${SCRIPT_FONT}`;
    while (g.measureText(name).width > width - 48 && size > 22) {
      size -= 2;
      g.font = `${size}px ${SCRIPT_FONT}`;
    }
    g.textBaseline = "alphabetic";
    g.textAlign = "center";
    g.fillText(name, width / 2, 112);
    onChange(toPng(c));
  };

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[0.8125rem] font-medium text-ink">{s.label}</span>
        <div role="tablist" aria-label={s.label} className="inline-flex rounded-full bg-ink/[0.08] p-0.5">
          {(["draw", "type"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => {
                setMode(m);
                setTyped("");
                setHasInk(false);
                onChange(null);
              }}
              className={cn("h-7 rounded-full px-3 text-[0.75rem] font-medium transition-all", mode === m ? "bg-card text-ink shadow-[0_1px_3px_rgba(0,0,0,0.18)] ring-1 ring-black/5" : "text-ink-soft hover:text-ink")}
            >
              {m === "draw" ? s.draw : s.type}
            </button>
          ))}
        </div>
      </div>

      {mode === "type" && (
        <Input
          aria-label={s.typeLabel}
          placeholder={s.typePlaceholder}
          value={typed}
          autoComplete="name"
          className="mb-3"
          onChange={(e) => {
            setTyped(e.target.value);
            renderTyped(e.target.value);
          }}
        />
      )}

      <div ref={wrap} className="relative overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
        <canvas
          ref={canvas}
          aria-label={s.drawHint}
          role="img"
          className={cn("block touch-none", mode === "draw" ? "cursor-crosshair" : "pointer-events-none")}
          onPointerDown={(e) => {
            if (mode !== "draw") return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = true;
            last.current = point(e);
            const g = ctx();
            if (g) {
              g.beginPath();
              g.arc(last.current.x, last.current.y, 1.1, 0, Math.PI * 2);
              g.fill();
            }
          }}
          onPointerMove={(e) => {
            if (!drawing.current || !last.current) return;
            const g = ctx();
            const p = point(e);
            if (!g) return;
            const pressure = e.pressure && e.pressure !== 0.5 ? e.pressure : 0.5;
            g.lineWidth = 1.6 + pressure * 2.2;
            g.beginPath();
            g.moveTo(last.current.x, last.current.y);
            const mx = (last.current.x + p.x) / 2;
            const my = (last.current.y + p.y) / 2;
            g.quadraticCurveTo(last.current.x, last.current.y, mx, my);
            g.lineTo(p.x, p.y);
            g.stroke();
            last.current = p;
            if (!hasInk) setHasInk(true);
          }}
          onPointerUp={() => {
            if (!drawing.current) return;
            drawing.current = false;
            last.current = null;
            if (canvas.current) onChange(toPng(canvas.current));
            setHasInk(true);
          }}
          onPointerCancel={() => {
            drawing.current = false;
          }}
        />
        <div className="pointer-events-none absolute inset-x-6 bottom-10 flex items-end gap-2 text-[#86868b]">
          <span className="text-lg leading-none">×</span>
          <span className="h-px flex-1 bg-black/15" />
        </div>
        {mode === "draw" && !hasInk && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-[0.875rem] text-[#86868b]">
            <IPen size={16} />
            {s.drawHint}
          </span>
        )}
        {(hasInk || typed) && (
          <button type="button" onClick={clear} className="absolute right-3 top-3 rounded-full bg-black/[0.05] px-3 py-1 text-[0.75rem] font-medium text-[#424245] transition-colors hover:bg-black/10">
            {s.clear}
          </button>
        )}
      </div>
    </div>
  );
}

export default function SignatureModal({
  open,
  onClose,
  title,
  intro,
  summary,
  consent,
  submitLabel,
  submittingLabel,
  successText,
  onSign,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  intro: string;
  summary: ReactNode;
  consent: string;
  submitLabel: string;
  submittingLabel: string;
  successText: string;
  onSign: (signature: string) => Promise<void>;
}) {
  const { t } = usePortal();
  const [signature, setSignature] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (open) {
      setSignature(null);
      setAgreed(false);
      setError(null);
      setDone(false);
    }
  }, [open]);

  const submit = async () => {
    if (!signature) return setError(t.signature.missing);
    if (!agreed) return setError(t.signature.consentMissing);
    setError(null);
    setLoading(true);
    try {
      await onSign(signature);
      setDone(true);
      window.setTimeout(onClose, 1800);
    } catch (err) {
      // Meldung der API (json.error) wie im bisherigen Portal
      setError(errorText(err, t));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={intro}
      closeLabel={t.common.close}
      footer={
        done ? undefined : (
          <>
            <Btn variant="secondary" onClick={onClose}>
              {t.common.cancel}
            </Btn>
            <Btn variant="blue" onClick={submit} loading={loading}>
              {loading ? submittingLabel : submitLabel}
            </Btn>
          </>
        )
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }} className="flex flex-col items-center py-10 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.1 }} className="grid h-16 w-16 place-items-center rounded-full bg-[var(--p-green-bg)] text-[var(--p-green)]">
              <ICheck size={30} />
            </motion.span>
            <p className="mt-5 max-w-xs text-[1.0625rem] font-semibold text-ink">{successText}</p>
          </motion.div>
        ) : (
          <motion.div key="form" className="space-y-5">
            <div className="rounded-2xl bg-mist p-4">{summary}</div>
            <SignaturePad
              onChange={(v) => {
                setSignature(v);
                if (v) setError(null);
              }}
            />
            <Checkbox
              id="sign-consent"
              checked={agreed}
              onChange={(v) => {
                setAgreed(v);
                if (v && signature) setError(null);
              }}
            >
              {consent}
            </Checkbox>
            {error && (
              <Notice tone="red" icon={<IAlert size={17} />}>
                <span role="alert">{error}</span>
              </Notice>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
