"use client";

import Link from "next/link";

import { sectionIdFromHref, useActiveSection } from "@/hooks/use-active-section";
import type { NavItem } from "@/lib/site";

export function DesktopNav({ items }: { items: readonly NavItem[] }) {
  const { active, select } = useActiveSection(items.map((item) => sectionIdFromHref(item.href)));

  return (
    <ul className="hidden items-center gap-1 md:flex lg:gap-2">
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
              className={`group relative block rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                isActive ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {item.label}
              {/* Linea sotto: piena sul link attivo, appare all'hover sugli altri */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 -bottom-0.5 h-px origin-center bg-accent transition-transform duration-300 motion-reduce:transition-none ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-hover:bg-border"
                }`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}