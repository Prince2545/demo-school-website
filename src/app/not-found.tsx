import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="border-b border-border-strong bg-surface-elevated py-section-y-lg">
      <Container className="text-center">
        <p className="ds-eyebrow ds-eyebrow--default">404</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-navy-950">
          This page is off campus.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-gray-700">
          The link may be outdated or typed incorrectly. Try the navigation menu
          or return home.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="secondary">
            Contact office
          </Button>
        </div>
      </Container>
    </div>
  );
}
