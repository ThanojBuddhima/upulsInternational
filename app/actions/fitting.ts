"use server";

import { validateFitting, type FittingPayload } from "@/lib/fitting";

export type FittingResponse =
  | { ok: true }
  | { ok: false; errors: ReturnType<typeof validateFitting> };

export async function requestFitting(input: FittingPayload): Promise<FittingResponse> {
  const errors = validateFitting(input);

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  // The request is acknowledged on screen only.
  // Sending it to the atelier by email is not connected yet.
  return { ok: true };
}
