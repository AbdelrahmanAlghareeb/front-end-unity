/**
 * The Contact form rules as a Zod schema, for the form libraries that accept
 * one. Same rules and messages as validation.ts.
 */
import { z } from 'zod';
import { roles } from './contacts';
import { EMAIL_PATTERN, PHONE_PATTERN, messages } from './validation';

export const contactSchema = z.object({
  name: z.string().min(1, messages.nameRequired).min(2, messages.nameShort),
  email: z.string().min(1, messages.emailRequired).regex(EMAIL_PATTERN, messages.emailInvalid),
  phone: z.string().refine((v) => !v || PHONE_PATTERN.test(v), messages.phoneInvalid),
  role: z.enum(roles),
  favourite: z.boolean(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

/** First error to show for a field, once it has been touched. */
export function fieldError(meta: { isTouched: boolean; errors: readonly unknown[] }) {
  if (!meta.isTouched) return undefined;
  const e = meta.errors.find(Boolean);
  return typeof e === 'string' ? e : (e as { message?: string } | undefined)?.message;
}
