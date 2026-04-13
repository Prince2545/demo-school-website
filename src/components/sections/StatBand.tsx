import type { Stat } from "@/content/types";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { StatRow } from "./StatRow";

export function StatBand({ stats }: { stats: Stat[] }) {
  return (
    <div className="border-y border-border-strong bg-surface-elevated">
      <Container>
        <ScrollReveal>
          <StatRow
            stats={stats}
            columns={4}
            className="py-stack-xl md:py-stack-xl"
          />
        </ScrollReveal>
      </Container>
    </div>
  );
}
