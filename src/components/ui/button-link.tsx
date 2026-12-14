import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full text-sm font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-out active:scale-[0.97] motion-reduce:transition-none";

const variants: Record<Variant, string> = {
  primary:
    "shine bg-accent px-6 py-3.5 text-accent-foreground shadow-[0_10px_40px_-12px] shadow-accent/60 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-14px] hover:shadow-accent/70 motion-reduce:hover:translate-y-0",
  secondary:
    "border border-border bg-surface/60 px-6 py-3.5 text-foreground backdrop-blur hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface motion-reduce:hover:translate-y-0",
  ghost: "px-1 py-1 text-foreground hover:text-accent",
};

/** Freccia che scorre a destra all'hover del pulsante */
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

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}
