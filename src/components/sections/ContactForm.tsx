import { Button } from "@/components/ui/Button";

type ContactFormProps = {
  status?: string | null;
  action: (formData: FormData) => Promise<void>;
};

export function ContactForm({ status, action }: ContactFormProps) {
  return (
    <div className="rounded-card border border-border bg-surface-elevated p-6 shadow-card sm:p-8">
      {status === "sent" && (
        <p
          className="mb-stack-lg rounded-lg bg-teal-600/10 px-4 py-3 text-sm font-medium text-teal-700"
          role="status"
        >
          Thank you—your message was received (demo). We would email a
          confirmation in production.
        </p>
      )}
      {status === "missing" && (
        <p
          className="mb-stack-lg rounded-lg bg-royal-600/10 px-4 py-3 text-sm font-medium text-navy-950"
          role="alert"
        >
          Please complete name, email, message, and consent.
        </p>
      )}
      <form action={action} className="flex flex-col gap-stack-lg">
        <div>
          <label className="ds-button-text block text-sm text-navy-950" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="mt-stack-sm w-full min-h-11 rounded-button border border-border bg-surface-elevated px-3 py-2 text-sm text-navy-950 shadow-xs outline-none transition focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
          />
        </div>
        <div>
          <label className="ds-button-text block text-sm text-navy-950" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-stack-sm w-full min-h-11 rounded-button border border-border bg-surface-elevated px-3 py-2 text-sm text-navy-950 shadow-xs outline-none transition focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
          />
        </div>
        <div>
          <label className="ds-button-text block text-sm text-navy-950" htmlFor="phone">
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-stack-sm w-full min-h-11 rounded-button border border-border bg-surface-elevated px-3 py-2 text-sm text-navy-950 shadow-xs outline-none transition focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
          />
        </div>
        <div>
          <label className="ds-button-text block text-sm text-navy-950" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="mt-stack-sm w-full min-h-[8.5rem] rounded-button border border-border bg-surface-elevated px-3 py-2 text-sm text-navy-950 shadow-xs outline-none transition focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
          />
        </div>
        <div className="flex items-start gap-stack-md">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            className="mt-1 size-4 shrink-0 rounded border-border text-royal-600 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
          />
          <label htmlFor="consent" className="ds-body text-gray-700">
            I agree to be contacted about my inquiry (demo checkbox).
          </label>
        </div>
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          Send message
        </Button>
      </form>
    </div>
  );
}
