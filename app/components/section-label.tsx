export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-20 mb-6 first:mt-0">
      <span className="font-mono text-xs tracking-[0.15em] uppercase text-primary">
        {children}
      </span>
      <div className="mt-2 h-px w-full bg-border" />
    </div>
  );
}
