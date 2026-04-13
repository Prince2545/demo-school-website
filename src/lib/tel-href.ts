/** Build a `tel:` URI from a human-readable phone string (digits and leading + only). */
export function toTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "tel:";
}
