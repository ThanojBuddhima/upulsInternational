"use client";

import { useState, useTransition } from "react";
import { requestFitting } from "@/app/actions/fitting";
import { occasions } from "@/content/site";
import { todayISO, validateFitting, type FieldErrors, type FittingVariant } from "@/lib/fitting";

const empty = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  notes: "",
};

export function FittingForm({ variant }: { variant: FittingVariant }) {
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const [minDate, setMinDate] = useState("");

  function update(key: keyof typeof empty, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { ...fields, variant };
    const nextErrors = validateFitting(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    startTransition(async () => {
      const result = await requestFitting(payload);
      if (!result.ok) {
        setErrors(result.errors);
        return;
      }
      setDone(true);
    });
  }

  if (done) {
    return (
      <div className="border border-gold/40 bg-cream px-6 py-8 text-left" role="status">
        <p className="eyebrow text-gold">Noted on this screen</p>
        <h3 className="mt-3 font-serif text-3xl text-ink">The request is confirmed here.</h3>
        <p className="mt-4 text-sm leading-7 text-ink/75">
          {fields.name.trim()} asked about {fields.service.toLowerCase()}
          {fields.date ? ` for ${fields.date}` : ""}. Email is not connected yet, so this
          confirmation stays in the browser and has not been sent.
        </p>
        <button
          type="button"
          className="mt-6 text-xs font-semibold tracking-[0.16em] uppercase text-ink underline decoration-gold underline-offset-4"
          onClick={() => {
            setDone(false);
            setFields(empty);
          }}
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="text-left" noValidate>
      <div className={`grid gap-6 ${variant === "full" ? "sm:grid-cols-2" : ""}`}>
        <Field
          label="Full name"
          name="name"
          value={fields.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
          autoComplete="name"
          className={variant === "full" ? "sm:col-span-2" : ""}
        />
        {variant === "full" ? (
          <>
            <Field
              label="Email"
              name="email"
              type="email"
              value={fields.email}
              error={errors.email}
              onChange={(value) => update("email", value)}
              autoComplete="email"
            />
            <Field
              label="Phone"
              name="phone"
              type="tel"
              value={fields.phone}
              error={errors.phone}
              onChange={(value) => update("phone", value)}
              autoComplete="tel"
            />
          </>
        ) : null}
        <label className={`block ${variant === "full" ? "" : ""}`}>
          <span className="text-[11px] font-semibold tracking-[0.16em] text-ink/60 uppercase">
            Occasion
          </span>
          <select
            name="service"
            value={fields.service}
            onChange={(event) => update("service", event.target.value)}
            className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-base outline-none focus:border-gold"
          >
            <option value="">Select an occasion</option>
            {occasions.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
          {errors.service ? <p className="mt-2 text-sm text-[#8a3d3d]">{errors.service}</p> : null}
        </label>
        <Field
          label="Preferred date"
          name="date"
          type="date"
          value={fields.date}
          error={errors.date}
          min={minDate || undefined}
          onFocus={() => setMinDate((current) => current || todayISO())}
          onChange={(value) => update("date", value)}
        />
        {variant === "full" ? (
          <label className="block sm:col-span-2">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-ink/60 uppercase">
              Message
            </span>
            <textarea
              name="notes"
              value={fields.notes}
              onChange={(event) => update("notes", event.target.value)}
              rows={4}
              className="mt-2 w-full resize-y border-b border-ink/20 bg-transparent py-3 text-base outline-none focus:border-gold"
              placeholder="The occasion, and anything the house should know before you meet."
            />
            {errors.notes ? <p className="mt-2 text-sm text-[#8a3d3d]">{errors.notes}</p> : null}
          </label>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-8 inline-flex bg-[#b7953f] px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] text-white uppercase transition-[filter,color,background-color] duration-300 hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Submitting" : variant === "full" ? "Submit enquiry" : "Request a consultation"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  min,
  onFocus,
  className = "",
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  min?: string;
  onFocus?: () => void;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[11px] font-semibold tracking-[0.16em] text-ink/60 uppercase">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        min={min}
        autoComplete={autoComplete}
        onFocus={onFocus}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-base outline-none focus:border-gold"
      />
      {error ? <p className="mt-2 text-sm text-[#8a3d3d]">{error}</p> : null}
    </label>
  );
}
