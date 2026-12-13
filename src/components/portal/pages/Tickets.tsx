"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { dateTime, fileSize, initials, relative } from "@/lib/portal/format";
import { invalidate } from "@/lib/portal/query";
import type { NewTicketInput, Ticket, TicketMessage, TicketPriority, TicketType } from "@/lib/portal/types";
import { cn, EASE } from "@/lib/utils";
import { errorText, priorityTone, ticketTone } from "../helpers";
import { IAlert, IChevronLeft, IChevronRight, IFile, IInbox, IPaperclip, IPlus, ISearch, ISend, ISupport, IX } from "../icons";
import { usePortal, usePortalQuery, useToast } from "../PortalProvider";
import { Avatar, Btn, Card, EmptyState, ErrorState, Field, IconBtn, Input, ListSkeleton, Modal, Notice, PageHeader, Pill, Segmented, Select, Skeleton, Spinner, Textarea } from "../ui";

type Filter = "all" | "open" | "progress" | "closed";
const MAX_FILE = 10 * 1024 * 1024;

/* ---------------- Neues Ticket ---------------- */

function NewTicketModal({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: (id?: string) => void }) {
  const { t, api } = usePortal();
  const f = t.tickets.form;
  const toast = useToast();
  const fileInput = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<NewTicketInput>({ title: "", description: "", priority: "medium", type: "support" });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({ title: "", description: "", priority: "medium", type: "support" });
      setFiles([]);
      setErrors({});
      setError(null);
    }
  }, [open]);

  const submit = async () => {
    const next: typeof errors = {};
    if (!form.title.trim()) next.title = t.common.required;
    if (!form.description.trim()) next.description = t.common.required;
    setErrors(next);
    if (Object.keys(next).length || !api) return;
    setBusy(true);
    setError(null);
    let res: { id?: string };
    try {
      res = await api.createTicket({ ...form, title: form.title.trim(), description: form.description.trim() });
    } catch (err) {
      setError(errorText(err, t));
      setBusy(false);
      return;
    }
    // Ticket existiert jetzt: ein fehlgeschlagener Anhang darf nicht zu einem zweiten Ticket führen
    let attached = true;
    if (files.length) {
      if (!res.id) attached = false;
      else
        for (const file of files) {
          try {
            await api.uploadAttachment(res.id, file);
          } catch {
            attached = false;
          }
        }
    }
    invalidate("tickets", "summary");
    if (attached) toast(f.created);
    else toast(f.attachFailed, "error");
    setBusy(false);
    onCreated(res.id);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={f.title}
      description={t.tickets.text}
      size="lg"
      closeLabel={t.common.close}
      footer={
        <>
          <Btn variant="secondary" onClick={onClose}>
            {t.common.cancel}
          </Btn>
          <Btn variant="primary" onClick={submit} loading={busy}>
            {busy ? f.submitting : f.submit}
          </Btn>
        </>
      }
    >
      <div className="space-y-5">
        <Field label={f.subject} htmlFor="nt-title" error={errors.title}>
          <Input id="nt-title" value={form.title} maxLength={140} placeholder={f.subjectPlaceholder} aria-invalid={Boolean(errors.title) || undefined} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={f.type} htmlFor="nt-type">
            <Select id="nt-type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as TicketType })}>
              {Object.entries(t.tickets.types).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={f.priority} htmlFor="nt-priority" hint={form.priority === "critical" ? f.priorityHint : undefined}>
            <Select id="nt-priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as TicketPriority })}>
              {Object.entries(t.tickets.priority).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label={f.description} htmlFor="nt-desc" error={errors.description}>
          <Textarea id="nt-desc" rows={6} value={form.description} placeholder={f.descriptionPlaceholder} aria-invalid={Boolean(errors.description) || undefined} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Field>
        <div>
          <p className="mb-1.5 text-[0.8125rem] font-medium text-ink">
            {f.attachments} <span className="font-normal text-ink-mute">({t.common.optional})</span>
          </p>
          <input
            ref={fileInput}
            type="file"
            multiple
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              const picked = Array.from(e.target.files ?? []).filter((x) => x.size <= MAX_FILE);
              setFiles((prev) => [...prev, ...picked].slice(0, 5));
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-line px-4 py-5 text-[0.875rem] font-medium text-ink-soft transition-colors hover:border-ink/30 hover:bg-ink/[0.02] hover:text-ink"
          >
            <IPaperclip size={17} />
            {f.attach}
            <span className="hidden font-normal text-ink-mute sm:inline">· {f.attachHint}</span>
          </button>
          {files.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {files.map((file, i) => (
                <li key={`${file.name}-${i}`} className="flex items-center gap-3 rounded-xl bg-mist px-3 py-2 text-[0.875rem]">
                  <IFile size={17} className="shrink-0 text-ink-soft" />
                  <span className="min-w-0 flex-1 truncate text-ink">{file.name}</span>
                  <span className="text-[0.75rem] text-ink-mute">{fileSize(file.size)}</span>
                  <IconBtn label={t.common.close} size="sm" onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                    <IX size={14} />
                  </IconBtn>
                </li>
              ))}
            </ul>
          )}
        </div>
        {error && (
          <Notice tone="red" icon={<IAlert size={17} />}>
            {error}
          </Notice>
        )}
      </div>
    </Modal>
  );
}

/* ---------------- Verlauf ---------------- */

function Bubble({ m, mine }: { m: TicketMessage; mine: boolean }) {
  const { t, lang } = usePortal();
  const name = mine ? t.tickets.thread.you : [m.firstName, m.lastName].filter(Boolean).join(" ") || t.tickets.thread.team;
  return (
    <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }} className={cn("flex gap-3", mine && "flex-row-reverse")}>
      {!mine && <Avatar text={m.firstName ? initials(m.firstName, m.lastName) : "H"} className="mt-5 h-8 w-8 shrink-0 text-[0.6875rem]" tone="ink" />}
      <div className={cn("flex max-w-[85%] flex-col sm:max-w-[75%]", mine ? "items-end" : "items-start")}>
        <p className="mb-1 px-1 text-[0.75rem] text-ink-mute">
          <span className="font-medium text-ink-soft">{name}</span> · {dateTime(m.createdAt, lang)}
        </p>
        {m.message && (
          <div className={cn("whitespace-pre-wrap break-words rounded-[1.25rem] px-4 py-2.5 text-[0.9375rem] leading-relaxed", mine ? "rounded-br-md bg-[#0071e3] text-white" : "rounded-bl-md bg-ink/[0.06] text-ink")}>{m.message}</div>
        )}
        {m.attachmentName && (
          <a
            href={m.attachmentUrl && m.attachmentUrl !== "#" ? m.attachmentUrl : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("mt-1.5 flex items-center gap-3 rounded-2xl bg-card px-3.5 py-2.5 ring-1 ring-line transition-colors", m.attachmentUrl && m.attachmentUrl !== "#" ? "hover:ring-ink/25" : "cursor-default")}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--p-blue-bg)] text-[var(--p-blue)]">
              <IFile size={17} />
            </span>
            <span className="min-w-0">
              <span className="block max-w-[14rem] truncate text-[0.875rem] font-medium text-ink">{m.attachmentName}</span>
              <span className="block text-[0.75rem] text-ink-mute">{t.tickets.thread.attachment}</span>
            </span>
          </a>
        )}
      </div>
    </motion.li>
  );
}

function Thread({ id, onBack }: { id: string; onBack: () => void }) {
  const { t, lang, user, api } = usePortal();
  const th = t.tickets.thread;
  const toast = useToast();
  const { data, error, loading, reload } = usePortalQuery(`ticket:${id}`, (a) => a.ticket(id));
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);

  // Nur den Verlauf scrollen, nie die ganze Seite (beim ersten Laden ohne Animation)
  const scrolledOnce = useRef(false);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const behavior = scrolledOnce.current ? "smooth" : "auto";
    scrolledOnce.current = true;
    requestAnimationFrame(() => el.scrollTo({ top: el.scrollHeight, behavior }));
  }, [data?.messages.length]);

  const mine = (m: TicketMessage) => (user && m.senderId === user.id) || m.role === "customer";

  const send = async () => {
    const message = text.trim();
    if (!message || !api || sending) return;
    setSending(true);
    try {
      await api.sendMessage(id, message);
      setText("");
      invalidate(`ticket:${id}`, "tickets", "summary");
      area.current?.focus();
    } catch (err) {
      toast(errorText(err, t), "error");
    } finally {
      setSending(false);
    }
  };

  const upload = async (file: File) => {
    if (!api) return;
    if (file.size > MAX_FILE) return toast(t.tickets.form.attachHint, "error");
    setUploading(true);
    try {
      await api.uploadAttachment(id, file);
      invalidate(`ticket:${id}`, "tickets");
    } catch (err) {
      toast(errorText(err, t), "error");
    } finally {
      setUploading(false);
    }
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send();
    }
  };

  if (loading)
    return (
      <div className="space-y-4 p-5 sm:p-6">
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="mt-8 h-20 w-3/4" />
        <Skeleton className="ml-auto h-14 w-1/2" />
      </div>
    );
  if (error && !data) return <div className="p-6"><ErrorState title={t.common.errorTitle} text={t.common.errorText} retry={t.common.retry} onRetry={reload} /></div>;
  if (!data) return null;

  const messages = data.messages;
  const showDescription = data.description && messages[0]?.message !== data.description;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="border-b border-line/70 px-5 py-4 sm:px-6">
        <button type="button" onClick={onBack} className="-ml-1 mb-3 inline-flex items-center gap-0.5 text-[0.875rem] font-medium text-link lg:hidden">
          <IChevronLeft size={16} />
          {th.back}
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone={ticketTone[data.status]}>{t.tickets.status[data.status] ?? data.rawStatus}</Pill>
          <Pill tone={priorityTone[data.priority]} dot={false}>
            {t.tickets.priority[data.priority]}
          </Pill>
          <span className="text-[0.8125rem] text-ink-mute">#{data.number}</span>
        </div>
        <h2 className="mt-2 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-ink">{data.title}</h2>
        <p className="mt-1 text-[0.8125rem] text-ink-mute">
          {t.tickets.types[data.type] ?? data.type} · {th.opened} {dateTime(data.createdAt, lang)}
          {data.updatedAt && ` · ${th.updated} ${relative(data.updatedAt, lang, t.time)}`}
        </p>
      </header>

      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6" data-lenis-prevent>
        <ol className="space-y-5">
          {showDescription && (
            <Bubble m={{ id: "desc", senderId: user?.id ?? "", message: data.description, createdAt: data.createdAt, role: "customer" }} mine />
          )}
          {messages.map((m) => (
            <Bubble key={m.id} m={m} mine={Boolean(mine(m))} />
          ))}
          {!messages.length && !showDescription && <li className="py-10 text-center text-[0.9375rem] text-ink-soft">{th.empty}</li>}
        </ol>
      </div>

      <div className="border-t border-line/70 p-3 sm:p-4">
        {data.status === "closed" && <p className="mb-2 px-1 text-[0.8125rem] text-ink-mute">{th.closed}</p>}
        {uploading && (
          <p className="mb-2 flex items-center gap-2 px-1 text-[0.8125rem] text-ink-soft">
            <Spinner className="h-3.5 w-3.5" />
            {th.uploading}
          </p>
        )}
        <div className="flex items-end gap-2 rounded-[1.25rem] bg-mist p-1.5 ring-1 ring-line/60 focus-within:ring-2 focus-within:ring-[#0071e3]/50">
          <input
            ref={fileInput}
            type="file"
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void upload(file);
              e.target.value = "";
            }}
          />
          <IconBtn label={th.attach} onClick={() => fileInput.current?.click()} disabled={uploading} size="lg">
            <IPaperclip size={19} />
          </IconBtn>
          <label htmlFor="reply" className="sr-only">
            {th.reply}
          </label>
          <textarea
            ref={area}
            id="reply"
            rows={1}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
            }}
            onKeyDown={onKey}
            placeholder={th.replyPlaceholder}
            className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-1 py-2.5 text-[0.9375rem] text-ink outline-none placeholder:text-ink-mute"
          />
          <button
            type="button"
            onClick={() => void send()}
            disabled={!text.trim() || sending}
            aria-label={th.send}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0071e3] text-white transition-[opacity,transform] hover:bg-[#0077ed] active:scale-95 disabled:opacity-35"
          >
            {sending ? <Spinner className="h-4 w-4 text-white" /> : <ISend size={17} />}
          </button>
        </div>
        <p className="mt-1.5 hidden px-2 text-[0.6875rem] text-ink-mute lg:block">{th.replyHint}</p>
      </div>
    </div>
  );
}

/* ---------------- Seite ---------------- */

function TicketRow({ x, active, href }: { x: Ticket; active: boolean; href: string }) {
  const { t, lang } = usePortal();
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn("group flex items-start gap-3 rounded-2xl px-3.5 py-3.5 transition-colors", active ? "bg-ink/[0.06]" : "hover:bg-ink/[0.035]")}
    >
      <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", x.status === "waiting" ? "bg-[var(--p-orange)]" : x.status === "closed" ? "bg-ink/20" : x.status === "progress" ? "bg-[var(--p-violet)]" : "bg-[var(--p-blue)]")} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <span className={cn("truncate text-[0.9375rem] text-ink", x.status === "waiting" ? "font-semibold" : "font-medium")}>{x.title}</span>
          <span className="shrink-0 text-[0.75rem] text-ink-mute">{relative(x.updatedAt ?? x.createdAt, lang, t.time)}</span>
        </span>
        <span className="mt-0.5 flex items-center gap-2 text-[0.8125rem] text-ink-mute">
          <span>#{x.number}</span>
          <span aria-hidden="true">·</span>
          <span className={x.status === "waiting" ? "font-medium text-[var(--p-orange)]" : undefined}>{t.tickets.status[x.status] ?? x.rawStatus}</span>
        </span>
      </span>
      <IChevronRight size={16} className="mt-1 shrink-0 text-ink-mute lg:hidden" />
    </Link>
  );
}

export default function Tickets() {
  const { t, path } = usePortal();
  const tk = t.tickets;
  const router = useRouter();
  const params = useSearchParams();
  const selected = params.get("id");
  const { data, error, loading, reload } = usePortalQuery("tickets", (a) => a.tickets());
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  // ?new=1 (aus Übersicht oder Seitenleiste) öffnet direkt das Formular
  const [newOpen, setNewOpen] = useState(() => params.get("new") !== null);
  const wantsNew = params.get("new") !== null;
  const [seenNew, setSeenNew] = useState(wantsNew);
  if (wantsNew && !seenNew) {
    setSeenNew(true);
    setNewOpen(true);
  }
  if (!wantsNew && seenNew) setSeenNew(false);

  useEffect(() => {
    if (wantsNew) router.replace(path("tickets"), { scroll: false });
  }, [wantsNew, router, path]);

  const all = useMemo(() => data ?? [], [data]);
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all
      .filter((x) => (filter === "all" ? true : filter === "open" ? x.status === "open" || x.status === "waiting" : x.status === filter))
      .filter((x) => !q || x.title.toLowerCase().includes(q) || x.number.toLowerCase().includes(q) || x.description.toLowerCase().includes(q));
  }, [all, filter, query]);

  const href = (id: string) => `${path("tickets")}?id=${encodeURIComponent(id)}`;
  const back = () => router.push(path("tickets"), { scroll: false });

  return (
    <div>
      <div className={cn(selected && "hidden lg:block")}>
        <PageHeader
          eyebrow={tk.eyebrow}
          title={tk.title}
          text={tk.text}
          actions={
            <Btn onClick={() => setNewOpen(true)}>
              <IPlus size={17} />
              {tk.new}
            </Btn>
          }
        />
      </div>

      {loading ? (
        <ListSkeleton rows={4} />
      ) : error && !data ? (
        <ErrorState title={t.common.errorTitle} text={t.common.errorText} retry={t.common.retry} onRetry={reload} />
      ) : !all.length ? (
        <EmptyState
          icon={<ISupport size={26} />}
          title={tk.empty}
          text={tk.emptyText}
          action={
            <Btn onClick={() => setNewOpen(true)}>
              <IPlus size={17} />
              {tk.new}
            </Btn>
          }
        />
      ) : (
        <div className="lg:grid lg:h-[calc(100svh-18rem)] lg:min-h-[32rem] lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-4">
          {/* Liste */}
          <Card className={cn("flex min-h-0 flex-col overflow-hidden", selected && "hidden lg:flex")}>
            <div className="space-y-3 border-b border-line/70 p-3">
              <label className="relative block">
                <span className="sr-only">{tk.searchPlaceholder}</span>
                <ISearch size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute" />
                <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tk.searchPlaceholder} inputSize="sm" className="pl-10" />
              </label>
              <div>
                <Segmented
                  size="sm"
                  label={tk.title}
                  value={filter}
                  onChange={setFilter}
                  options={[
                    { id: "all", label: tk.filters.all },
                    { id: "open", label: tk.filters.open },
                    { id: "progress", label: tk.filters.progress },
                    { id: "closed", label: tk.filters.closed },
                  ]}
                />
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-1.5" data-lenis-prevent>
              {list.length ? (
                <ul className="space-y-0.5">
                  {list.map((x) => (
                    <li key={x.id}>
                      <TicketRow x={x} active={x.id === selected} href={href(x.id)} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-10 text-center text-[0.875rem] text-ink-soft">{tk.empty}</p>
              )}
            </div>
          </Card>

          {/* Verlauf */}
          <Card className={cn("min-h-0 overflow-hidden", selected ? "flex h-[calc(100svh-11.5rem)] flex-col lg:h-auto" : "hidden lg:flex lg:flex-col")}>
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <motion.div key={selected} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex h-full min-h-0 flex-col">
                  <Thread id={selected} onBack={back} />
                </motion.div>
              ) : (
                <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col items-center justify-center p-10 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink/[0.05] text-ink-mute">
                    <IInbox size={26} />
                  </span>
                  <p className="mt-4 max-w-xs text-[0.9375rem] text-ink-soft">{tk.select}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
      )}

      <NewTicketModal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onCreated={(id) => {
          setNewOpen(false);
          if (id) router.push(href(id), { scroll: false });
        }}
      />
    </div>
  );
}
