import type { ReactNode } from "react";

type SectionHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export default function SectionHeader({ title, description, className = "" }: SectionHeaderProps) {
  return (
    <header className={`mb-12 text-left ${className}`}>
      <h2 className="text-4xl font-semibold leading-none tracking-[-3px] sm:text-[64px]">{title}</h2>
      {description && (
        <p className="mt-6 max-w-[560px] text-base leading-7 text-slate-500">{description}</p>
      )}
    </header>
  );
}
