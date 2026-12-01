/** A horizontal rule with a centred label, e.g. "Or". */
export function LabeledDivider({ label }: { label: string }) {
  return (
    <div className="flex w-full items-center justify-center gap-6" role="none">
      <span className="h-px w-full max-w-52.5 bg-divider" />
      <span className="text-base font-semibold tracking-[-0.24px] text-subtle">
        {label}
      </span>
      <span className="h-px w-full max-w-52.5 bg-divider" />
    </div>
  );
}
