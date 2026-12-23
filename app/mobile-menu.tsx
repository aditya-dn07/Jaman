"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { navigation, restaurant } from "../content/homepage";

export function MobileMenu() {
  const panel = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const close = () => { if (panel.current) panel.current.open = false; };

  return (
    <details
      className="mobile-menu"
      ref={panel}
      onKeyDown={(event) => {
        if (event.key === "Escape" && panel.current?.open) {
          close();
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger} aria-label="Navigation menu">
        <Menu className="open-icon" aria-hidden="true" size={23} />
        <X className="close-icon" aria-hidden="true" size={23} />
      </summary>
      <nav aria-label="Mobile navigation" className="mobile-links">
        {navigation.map(({ label, href }) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a className="button button-filled" href={restaurant.booking} onClick={close}>Book a Table</a>
      </nav>
    </details>
  );
}
