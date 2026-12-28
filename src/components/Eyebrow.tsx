export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.22em] text-[var(--terra)]">
      <span className="inline-block h-px w-8 bg-[var(--gold)]" aria-hidden />
      {children}
    </p>
  );
}
