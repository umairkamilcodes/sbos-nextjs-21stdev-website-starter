import { Heading } from "@/components/ui/heading";

// Ladder marker for the home funnel: step number, stage name, one-line pitch.
export default function FunnelStageLabel({
  step,
  tag,
  title,
  pitch,
}: {
  step: number;
  tag: string;
  title: string;
  pitch: string;
}) {
  return (
    <div className="mx-auto mt-24 mb-10 w-full max-w-7xl px-4 md:px-8">
      <div className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full border border-primary/60 font-mono text-sm text-primary">
          {step}
        </span>
        <span className="font-mono text-xs tracking-[0.15em] uppercase text-primary">
          {tag}
        </span>
      </div>
      <Heading level="h2" className="mt-4">
        {title}
      </Heading>
      <p className="mt-2 max-w-2xl text-muted-foreground">{pitch}</p>
      <div className="mt-6 h-px w-full bg-border" />
    </div>
  );
}
