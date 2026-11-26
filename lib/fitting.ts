import { occasions } from "@/content/site";

export type FittingVariant = "teaser" | "full";

export type FittingPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  notes: string;
  variant: FittingVariant;
};

export type FittingField = "name" | "email" | "phone" | "service" | "date" | "notes";

export type FieldErrors = Partial<Record<FittingField, string>>;

export function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function validateFitting(input: FittingPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!input.name.trim()) {
    errors.name = "Please give your full name.";
  }

  if (!input.service.trim()) {
    errors.service = "Choose the occasion.";
  } else if (!occasions.includes(input.service as (typeof occasions)[number])) {
    errors.service = "Choose an occasion from the list.";
  }

  if (!input.date.trim()) {
    errors.date = "Choose a preferred date.";
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = "Choose a valid date.";
  } else if (input.date < todayISO()) {
    errors.date = "Choose a date that is today or later.";
  }

  if (input.variant === "full") {
    if (!input.email.trim()) {
      errors.email = "An email is needed so the house can reply.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
      errors.email = "That email does not look complete.";
    }

    const digits = input.phone.replace(/\D/g, "");
    if (!input.phone.trim()) {
      errors.phone = "A telephone number is needed so the house can reply.";
    } else if (digits.length < 8) {
      errors.phone = "Enter a telephone number with at least 8 digits.";
    }

    if (!input.notes.trim()) {
      errors.notes = "Please say what you would like to discuss.";
    }
  }

  return errors;
}
