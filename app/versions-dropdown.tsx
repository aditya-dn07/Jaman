"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef } from "react";
import styles from "./versions-dropdown.module.css";

const versions = [
  { href: "/", label: "Homepage" },
  { href: "/v1", label: "Version 1" },
  { href: "/v2", label: "Version 2" },
  { href: "/v3", label: "Version 3" },
  { href: "/v4", label: "Version 4" },
  { href: "/v5", label: "Version 5" },
];

export function VersionsDropdown() {
  const pathname = usePathname();
  const panelId = useId();
  const panel = useRef<HTMLElement>(null);

  return (
    <div className={styles.dropdown} data-home={pathname === "/" ? "true" : undefined}>
      <button className={styles.trigger} type="button" popoverTarget={panelId}>
        Versions <ChevronDown size={16} aria-hidden="true" />
      </button>
      <nav
        key={pathname}
        ref={panel}
        id={panelId}
        className={styles.panel}
        popover="auto"
        aria-label="Homepage versions"
        data-lenis-prevent
      >
        {versions.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            prefetch={false}
            aria-current={pathname === href ? "page" : undefined}
            onNavigate={() => panel.current?.hidePopover()}
          >
            {label}
            {pathname === href && <Check size={16} aria-hidden="true" />}
          </Link>
        ))}
      </nav>
    </div>
  );
}
