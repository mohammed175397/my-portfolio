interface BadgeProps {
  children: string;
  className?: string;
}

export default function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-block rounded-md bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-muted',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
