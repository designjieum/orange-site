"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertCircle, Check, ChevronDown, Copy, MessageCircle, Phone } from "lucide-react";
import { quoteForm as f, services } from "@/lib/content";

type Values = {
  business: string;
  region: string;
  regionOther: string;
  types: string[];
  place: string;
  existing: string;
  openDate: string;
  openUndecided: boolean;
  size: string;
  note: string;
  name: string;
  phone: string;
  consent: boolean;
  website: string; // 스팸 방지용 숨은 칸 (사람은 비워 둠)
};

const empty: Values = {
  business: "",
  region: "",
  regionOther: "",
  types: [],
  place: "",
  existing: "",
  openDate: "",
  openUndecided: false,
  size: "",
  note: "",
  name: "",
  phone: "",
  consent: false,
  website: "",
};

type ErrorKey = "business" | "region" | "types" | "name" | "phone" | "consent";

const hover = "duration-(--duration-hover) ease-(--ease-snap)";
const inputCls = `block w-full rounded-xs border border-ink/25 bg-paper px-4 py-3 text-body text-ink placeholder:text-ink/45 transition-[border-color,box-shadow] ${hover} hover:border-ink/45 focus:border-teal-deep focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-ink aria-[invalid=true]:shadow-[inset_0_0_0_1px_var(--color-ink)]`;

/** 카톡에 붙여넣을 글 */
function buildMessage(v: Values) {
  const typeNames = v.types.map((k) => f.fields.types.options.find((o) => o.key === k)?.name ?? k);
  const region = v.region === "그 외" ? v.regionOther || "그 외" : v.region;
  const lines: [string, string][] = [
    [f.fields.business.label, v.business],
    [f.fields.region.label, region],
    [f.fields.types.label, typeNames.join(", ")],
    [f.fields.place.label, v.place],
    [f.fields.existing.label, v.existing],
    [f.fields.openDate.label, v.openUndecided ? f.message.undecided : v.openDate],
    [f.fields.size.label, v.size],
    [f.fields.note.label, v.note],
    [f.fields.name.label, v.name],
    [f.fields.phone.label, v.phone],
  ];
  return [f.message.title, ...lines.filter(([, val]) => val.trim()).map(([k, val]) => `${k}: ${val.trim()}`), "", f.message.photoLine].join(
    "\n",
  );
}

/** 클립보드 복사: 최신 API → 안 되면 예전 방식 */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export function QuoteForm({ variant = "full" }: { variant?: "full" | "compact" }) {
  const full = variant === "full";
  const uid = useId();
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [done, setDone] = useState<null | { copied: boolean }>(null);
  const [copiedAgain, setCopiedAgain] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const loaded = useRef(false);
  const doneRef = useRef<HTMLDivElement>(null);

  // 손님 기기 안에만 임시 저장 (카톡에 다녀와도 유지) + 주소의 ?type= ?region= 미리 선택
  useEffect(() => {
    let next = { ...empty };
    try {
      const saved = localStorage.getItem(f.draftKey);
      if (saved) next = { ...next, ...JSON.parse(saved), consent: false };
    } catch {}
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    if (type && services.some((s) => s.key === type) && !next.types.includes(type)) next.types = [...next.types, type];
    const region = params.get("region");
    const regionName = f.fields.region.options.find((_, i) => i < 5 && regionKeyAt(i) === region);
    if (regionName) next.region = regionName;
    setV(next);
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      const { consent: _c, website: _w, ...rest } = v;
      void _c;
      void _w;
      localStorage.setItem(f.draftKey, JSON.stringify(rest));
    } catch {}
  }, [v]);

  const message = useMemo(() => buildMessage(v), [v]);
  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setV((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<ErrorKey, string>> = {};
    if (!v.business.trim()) e.business = f.errors.required;
    if (!v.region || (v.region === "그 외" && !v.regionOther.trim())) e.region = f.errors.required;
    if (v.types.length === 0) e.types = f.errors.choose;
    if (!v.name.trim()) e.name = f.errors.required;
    const digits = v.phone.replace(/\D/g, "");
    if (!v.phone.trim()) e.phone = f.errors.required;
    else if (digits.length < 9 || digits.length > 11) e.phone = f.errors.phone;
    if (!v.consent) e.consent = f.errors.consent;
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (Object.keys(e) as ErrorKey[])[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // 1) 문의함 저장 + 메일 알림: 페이지를 떠나도 전송되도록 sendBeacon (실패해도 다음 단계 진행)
    try {
      const payload = JSON.stringify({ ...v, message, page: window.location.pathname });
      const blob = new Blob([payload], { type: "application/json" });
      if (!navigator.sendBeacon?.(f.endpoint, blob)) {
        fetch(f.endpoint, { method: "POST", body: payload, headers: { "content-type": "application/json" }, keepalive: true }).catch(
          () => {},
        );
      }
    } catch {}

    // 2) 복사
    const copied = await copyText(message);
    setDone({ copied });
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  const copyAgain = async () => {
    const ok = await copyText(message);
    setCopiedAgain(ok);
    if (ok) window.setTimeout(() => setCopiedAgain(false), 2000);
  };

  /* ---------- 완료 화면 ---------- */
  if (done) {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="on-paper min-w-0 rounded-xs border border-ink/20 bg-paper p-5 text-ink focus:outline-none sm:p-6 md:p-8"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-teal text-ink">
            <Check aria-hidden className="size-4" strokeWidth={2.5} />
          </span>
          <div>
            <p className="text-lead leading-[1.4] font-bold break-keep">
              {done.copied ? f.done.title : f.done.copyFailed}
            </p>
            {done.copied && <p className="mt-1 text-body text-pretty break-keep text-ink/75">{f.done.description}</p>}
          </div>
        </div>

        <ol className="mt-6 space-y-3 border-t border-ink/12 pt-6">
          {f.done.steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-body break-keep">
              <span className="flex h-[1.7em] shrink-0 items-center">
                <span className="font-mono text-label leading-none font-medium text-teal-deep tabular-nums">0{i + 1}</span>
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <a
          href={f.done.open.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-sm bg-amber px-6 text-body font-bold whitespace-nowrap text-ink transition-[transform,background-color] ${hover} hover:bg-amber/85 active:translate-y-px`}
        >
          <MessageCircle aria-hidden className="size-5" strokeWidth={2} />
          {f.done.open.label}
        </a>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={copyAgain}
            className={`inline-flex min-h-11 items-center gap-2 rounded-sm text-[0.9375rem] font-semibold text-teal-deep transition-colors ${hover} hover:text-ink`}
          >
            {copiedAgain ? <Check aria-hidden className="size-4" strokeWidth={2} /> : <Copy aria-hidden className="size-4" strokeWidth={2} />}
            {copiedAgain ? f.done.copied : f.done.copyAgain}
          </button>
          <button
            type="button"
            onClick={() => setDone(null)}
            className={`inline-flex min-h-11 items-center rounded-sm text-[0.9375rem] font-medium text-ink/70 underline decoration-ink/25 underline-offset-4 transition-colors ${hover} hover:text-ink`}
          >
            {f.done.edit}
          </button>
        </div>

        {!done.copied && (
          <textarea
            readOnly
            value={message}
            rows={10}
            onFocus={(e) => e.currentTarget.select()}
            className={`${inputCls} mt-4 font-sans text-[0.9375rem]`}
            aria-label={f.preview.title}
          />
        )}
        <p className="mt-4 text-label leading-[1.5] text-ink/60">{f.done.reply}</p>
      </div>
    );
  }

  /* ---------- 양식 ---------- */
  const form = (
    <form noValidate onSubmit={onSubmit} className="on-paper @container relative min-w-0 rounded-xs border border-ink/20 bg-paper p-5 text-ink sm:p-6 md:p-8">
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          website
          <input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} />
        </label>
      </div>
      <div className="grid gap-6">
        <TextField
          id={`${uid}-business`}
          label={f.fields.business.label}
          required
          value={v.business}
          placeholder={f.fields.business.placeholder}
          error={errors.business}
          onChange={(x) => set("business", x)}
          autoComplete="organization"
        />

        <ChipGroup
          id={`${uid}-region`}
          label={f.fields.region.label}
          required
          type="radio"
          options={f.fields.region.options.map((o) => ({ key: o, name: o }))}
          value={v.region ? [v.region] : []}
          error={errors.region}
          grid="grid-cols-3 @xl:grid-cols-6"
          onChange={(keys) => set("region", keys[0] ?? "")}
        />
        {v.region === "그 외" && (
          <input
            aria-label={f.fields.region.otherPlaceholder}
            className={`${inputCls} -mt-3`}
            value={v.regionOther}
            placeholder={f.fields.region.otherPlaceholder}
            onChange={(e) => set("regionOther", e.target.value)}
          />
        )}

        <ChipGroup
          id={`${uid}-types`}
          label={f.fields.types.label}
          hint={f.fields.types.hint}
          required
          type="checkbox"
          options={f.fields.types.options}
          value={v.types}
          error={errors.types}
          grid="grid-cols-2 @md:grid-cols-3 @md:[&>:last-child]:col-span-3 @3xl:grid-cols-5 @3xl:[&>:last-child]:col-span-1"
          onChange={(keys) => set("types", keys)}
        />

        {full && (
          <>
            <ChipGroup
              id={`${uid}-place`}
              label={f.fields.place.label}
              type="radio"
              options={f.fields.place.options.map((o) => ({ key: o, name: o }))}
              value={v.place ? [v.place] : []}
              grid="grid-cols-1 @min-[19rem]:grid-cols-2 @min-[19rem]:[&>:last-child]:col-span-2 @3xl:grid-cols-5 @3xl:[&>:last-child]:col-span-1"
              onChange={(keys) => set("place", keys[0] ?? "")}
            />
            <ChipGroup
              id={`${uid}-existing`}
              label={f.fields.existing.label}
              type="radio"
              options={f.fields.existing.options.map((o) => ({ key: o, name: o }))}
              value={v.existing ? [v.existing] : []}
              grid="grid-cols-1 @min-[19rem]:grid-cols-2 @3xl:grid-cols-4"
              onChange={(keys) => set("existing", keys[0] ?? "")}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor={`${uid}-openDate`} label={f.fields.openDate.label} />
                <input
                  id={`${uid}-openDate`}
                  type="date"
                  className={`${inputCls} mt-2 disabled:opacity-50`}
                  value={v.openDate}
                  disabled={v.openUndecided}
                  onChange={(e) => set("openDate", e.target.value)}
                />
                <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 text-[0.9375rem] text-ink/80">
                  <input
                    type="checkbox"
                    className="size-4 accent-teal-deep"
                    checked={v.openUndecided}
                    onChange={(e) => set("openUndecided", e.target.checked)}
                  />
                  {f.fields.openDate.undecided}
                </label>
              </div>
              <TextField
                id={`${uid}-size`}
                label={f.fields.size.label}
                value={v.size}
                placeholder={f.fields.size.placeholder}
                onChange={(x) => set("size", x)}
              />
            </div>
          </>
        )}

        <div>
          <FieldLabel htmlFor={`${uid}-note`} label={f.fields.note.label} />
          <textarea
            id={`${uid}-note`}
            rows={full ? 4 : 3}
            className={`${inputCls} mt-2 resize-y`}
            value={v.note}
            placeholder={f.fields.note.placeholder}
            onChange={(e) => set("note", e.target.value)}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            id={`${uid}-name`}
            label={f.fields.name.label}
            required
            value={v.name}
            placeholder={f.fields.name.placeholder}
            error={errors.name}
            onChange={(x) => set("name", x)}
            autoComplete="name"
          />
          <TextField
            id={`${uid}-phone`}
            label={f.fields.phone.label}
            required
            type="tel"
            inputMode="tel"
            value={v.phone}
            placeholder={f.fields.phone.placeholder}
            error={errors.phone}
            onChange={(x) => set("phone", x)}
            autoComplete="tel"
          />
        </div>

        {/* 개인정보 동의 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <label htmlFor={`${uid}-consent`} className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] font-semibold">
              <input
                id={`${uid}-consent`}
                type="checkbox"
                className="size-5 accent-teal-deep"
                checked={v.consent}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
                onChange={(e) => set("consent", e.target.checked)}
              />
              <span>
                {f.consent.label}
                <span className="ml-0.5 text-teal-deep" aria-hidden>
                  *
                </span>
              </span>
            </label>
            <button
              type="button"
              aria-expanded={consentOpen}
              aria-controls={`${uid}-consent-detail`}
              onClick={() => setConsentOpen((o) => !o)}
              className={`inline-flex min-h-11 items-center gap-1 rounded-sm text-label font-semibold text-teal-deep transition-colors ${hover} hover:text-ink`}
            >
              {f.consent.toggle}
              <ChevronDown aria-hidden className={`size-4 transition-transform ${hover} ${consentOpen ? "rotate-180" : ""}`} strokeWidth={2} />
            </button>
          </div>
          <div
            id={`${uid}-consent-detail`}
            className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out-expo) ${consentOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <div className="overflow-hidden" inert={!consentOpen}>
              <ul className="mt-2 space-y-1 bg-ink/4 p-4 text-label leading-[1.6] text-ink/75">
                {f.consent.detail.map((d) => (
                  <li key={d}>{d}</li>
                ))}
                <li>
                  <a href={f.consent.privacyLink.href} className="font-semibold text-teal-deep underline underline-offset-2">
                    {f.consent.privacyLink.label}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {errors.consent && <ErrorText id={`${uid}-consent-err`}>{errors.consent}</ErrorText>}
        </div>

        <div>
          <button
            type="submit"
            className={`inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-sm bg-amber px-6 text-body font-bold whitespace-nowrap text-ink transition-[transform,background-color] ${hover} hover:bg-amber/85 active:translate-y-px`}
          >
            <MessageCircle aria-hidden className="size-5" strokeWidth={2} />
            {f.submit}
          </button>
          <a
            href={f.phoneAlt.href}
            className={`group mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm text-[0.9375rem] font-medium whitespace-nowrap text-ink/75 transition-colors ${hover} hover:text-ink`}
          >
            <Phone aria-hidden className="size-4 text-teal-deep" strokeWidth={2} />
            {f.phoneAlt.label}
            <span className="font-semibold text-ink tabular-nums underline decoration-ink/25 underline-offset-4">{f.phoneAlt.value}</span>
          </a>
        </div>
      </div>
    </form>
  );

  if (!full) return form;

  // 전체판: 오른쪽에 카톡으로 보낼 글 미리보기
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-8">
      {form}
      <aside aria-label={f.preview.title} className="lg:sticky lg:top-[calc(var(--spacing-header)+24px)]">
        <div className="on-ink rounded-xs bg-ink p-6 text-paper">
          {/* 모바일·태블릿: 접힘 / 데스크톱: 항상 펼침 */}
          <button
            type="button"
            aria-expanded={previewOpen}
            aria-controls={`${uid}-preview`}
            onClick={() => setPreviewOpen((o) => !o)}
            className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-sm text-left text-label font-bold tracking-[0.04em] text-teal lg:hidden`}
          >
            {f.preview.title}
            <ChevronDown aria-hidden className={`size-4 transition-transform ${hover} ${previewOpen ? "rotate-180" : ""}`} strokeWidth={2} />
          </button>
          <p className="hidden text-label font-bold tracking-[0.04em] text-teal lg:block">{f.preview.title}</p>
          <div
            id={`${uid}-preview`}
            className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out-expo) lg:grid-rows-[1fr] ${previewOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <div className="overflow-hidden">
              <pre className="mt-4 font-sans text-[0.9375rem] leading-[1.7] break-keep whitespace-pre-wrap text-paper/90">
                {v.business || v.region || v.types.length ? message : f.preview.empty}
              </pre>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* 지역 버튼 순서 = regions 순서 (마지막 '그 외' 제외) */
const regionKeys = ["yangju", "dongducheon", "namyangju", "guri", "uijeongbu"];
function regionKeyAt(i: number) {
  return regionKeys[i];
}

/* ---------- 작은 부품 ---------- */
function FieldLabel({ htmlFor, label, required, hint, as = "label" }: { htmlFor?: string; label: string; required?: boolean; hint?: string; as?: "label" | "legend" }) {
  const Tag = as;
  return (
    <Tag htmlFor={as === "label" ? htmlFor : undefined} className="flex flex-wrap items-baseline gap-x-2 text-[0.9375rem] font-semibold">
      <span>
        {label}
        {required ? (
          <span className="ml-0.5 text-teal-deep" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 text-label font-medium text-ink/50">{f.optional}</span>
        )}
      </span>
      {hint && <span className="text-label font-medium text-ink/60">{hint}</span>}
    </Tag>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.875rem] leading-[1.5] font-semibold text-ink">
      <span className="flex h-[1.5em] items-center">
        <AlertCircle aria-hidden className="size-4 text-teal-deep" strokeWidth={2} />
      </span>
      {children}
    </p>
  );
}

function TextField({
  id,
  label,
  required,
  value,
  placeholder,
  error,
  onChange,
  type = "text",
  inputMode,
  autoComplete,
}: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} label={label} required={required} />
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        className={`${inputCls} mt-2`}
        value={value}
        placeholder={placeholder}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <ErrorText id={`${id}-err`}>{error}</ErrorText>}
    </div>
  );
}

function ChipGroup({
  id,
  label,
  hint,
  required,
  type,
  options,
  value,
  error,
  onChange,
  grid,
}: {
  id: string;
  label: string;
  hint?: string;
  /** 주면 가로 너비를 똑같이 나눈 격자로 배치 (Tailwind grid-cols 클래스) */
  grid?: string;
  required?: boolean;
  type: "radio" | "checkbox";
  options: { key: string; name: string }[];
  value: string[];
  error?: string;
  onChange: (keys: string[]) => void;
}) {
  return (
    <fieldset aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}>
      <FieldLabel as="legend" label={label} required={required} hint={hint} />
      <div className={`mt-3 gap-2 ${grid ? `grid ${grid}` : "flex flex-wrap"}`}>
        {options.map((o, i) => {
          const checked = value.includes(o.key);
          return (
            <label
              key={o.key}
              className={`relative min-h-11 cursor-pointer items-center gap-1.5 rounded-xs border text-[0.9375rem] ${grid ? "flex min-w-0 justify-center px-2 text-center" : "inline-flex px-4"} font-medium whitespace-nowrap transition-[background-color,border-color,color] ${hover} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-deep ${
                checked ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper text-ink hover:border-ink/50"
              }`}
            >
              <input
                id={i === 0 ? id : undefined}
                type={type}
                name={id}
                value={o.key}
                checked={checked}
                className="sr-only"
                onChange={(e) => {
                  if (type === "radio") onChange([o.key]);
                  else onChange(e.target.checked ? [...value, o.key] : value.filter((k) => k !== o.key));
                }}
              />
              {checked && type === "checkbox" && <Check aria-hidden className="size-4 text-teal" strokeWidth={2.5} />}
              {o.name}
            </label>
          );
        })}
      </div>
      {error && <ErrorText id={`${id}-err`}>{error}</ErrorText>}
    </fieldset>
  );
}
