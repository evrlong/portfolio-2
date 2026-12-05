import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; variant?: "primary" | "secondary" };

export function ExternalLink({ href, children, variant = "primary" }: Props) {
  if (!href) {
    return (
      <span className="inline-flex items-center rounded-full border-2 border-dashed border-amber-400 px-5 py-2.5 text-sm font-medium text-amber-300">
        TODO: add link ({children})
      </span>
    );
  }
  const styles =
    variant === "primary"
      ? "bg-forest-600 text-white hover:bg-leaf-500"
      : "border border-white/30 text-white hover:border-lime-400 hover:text-lime-400";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${styles}`}
    >
      {children}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
