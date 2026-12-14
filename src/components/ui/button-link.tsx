import Link from "next/link";

/** Freccia che scorre a destra all'hover del link/pulsante (classe "group" sul genitore) */
export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`${className} shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none`}
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.64l-4.22-4.22a.75.75 0 1 1 1.06-1.06l5.5 5.5a.75.75 0 0 1 0 1.06l-5.5 5.5a.75.75 0 1 1-1.06-1.06l4.22-4.22H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const styles = {
  // Pieno, in bianco/nero: il blu compare solo all'hover
  primary:
    "group inline-flex items-center justify-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-[background-color,color,transform] duration-300 hover:bg-accent hover:text-accent-foreground active:scale-[0.97] motion-reduce:transition-none",
  // Link testuale sottolineato
  link: "group inline-flex items-center gap-2 py-1 text-sm font-medium text-foreground underline decoration-border decoration-1 underline-offset-[6px] transition-[text-decoration-color,color] duration-300 hover:decoration-accent",
};

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${styles[variant]} ${className}`}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}
