import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
  className={[
    'rounded-xl border border-[#292929] bg-[#171717] p-6 text-white',
    'shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_2px_4px_rgba(0,0,0,0.25),0_8px_24px_rgba(0,0,0,0.35)]',
    hover &&
      'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_4px_8px_rgba(0,0,0,0.3),0_12px_28px_rgba(0,0,0,0.45)]',
    className,
  ]
    .filter(Boolean)
    .join(' ')}
>
  {children}
</div>
  );
}
