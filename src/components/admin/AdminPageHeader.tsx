type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

/** Consistent title block for every /admin page. */
export default function AdminPageHeader({ eyebrow, title, description, children }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-maitrii-red">
            {eyebrow}
          </p>
        )}
        <h1 className="font-rader text-2xl text-maitrii-navy sm:text-3xl">{title}</h1>
        {description && (
          <p className="mt-1.5 max-w-xl font-narrow text-sm text-maitrii-navy/60">{description}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
