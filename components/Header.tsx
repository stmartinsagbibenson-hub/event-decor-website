"use client";

import { useEffect, useRef, useState } from "react";
import { BookLink, Brand, Icon } from "./Brand";
import { enquiryUrl, greeting, whatsappUrl } from "@/lib/contact";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "-90px 0px 0px" },
    );
    const booking = new IntersectionObserver(([entry]) =>
      setAtForm(entry.isIntersecting),
    );
    hero.observe(document.querySelector(".hero")!);
    booking.observe(document.getElementById("contact")!);
    return () => {
      hero.disconnect();
      booking.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector("a")?.focus();
    const close = (event: Event) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target) &&
        !nav.current?.contains(event.target)
      )
        setOpen(false);
    };
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("click", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("click", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  return (
    <>
      <header
        className={whatsappUrl && pastHero && !atForm ? "docked" : undefined}
      >
        <Brand />
        <nav
          id="links"
          aria-label="Main"
          ref={nav}
          className={open ? "open" : undefined}
          onClick={() => setOpen(false)}
        >
          <a href="#work">Our work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <BookLink />
        <button
          ref={menu}
          className="circle"
          id="menu"
          aria-controls="links"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
      </header>
      {whatsappUrl && (
        <a
          href={enquiryUrl(greeting + ", I’d like to plan an event.")}
          id="float"
          hidden={atForm}
          className="circle"
          aria-label="WhatsApp booking enquiry"
          onClick={(event) => {
            if (
              event.ctrlKey ||
              event.metaKey ||
              event.altKey ||
              event.shiftKey ||
              matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            event.preventDefault();
            const link = event.currentTarget;
            link.classList.add("tapped");
            setTimeout(() => {
              link.classList.remove("tapped");
              location.assign(link.href);
            }, 190);
          }}
        >
          <Icon id="wa" />
        </a>
      )}
    </>
  );
}
