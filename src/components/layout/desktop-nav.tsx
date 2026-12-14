"use client";

import Link from "next/link";

import { sectionIdFromHref, useActiveSection } from "@/hooks/use-active-section";
import type { NavItem } from "@/lib/site";

export function DesktopNav({ items }: { items: readonly NavItem[] }) {
  const { active, select } = useActiveSection(items.map((item) => sectionIdFromHref(item.href)));

  return (
    <ul className="hidden items-center gap-0.5 md:flex">
      {items.map((item) => {
        const id = sectionIdFromHref(item.href);
        const isActive = active === id;

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => select(id)}
              // Indica agli screen reader la sezione corrente
              aria-current={isActive ? "location" : undefined}
              className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                isActive
                  ? "bg-surface text-foreground shadow-sm ring-1 ring-border"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}