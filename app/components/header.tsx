"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const menu = [
  { name: "All", href: "/" },
  { name: "Science", href: "/science" },
  { name: "Lifestyle", href: "/lifestyle" },
  { name: "Local", href: "/local" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true); // скролл вниз
      } else {
        setHidden(false); // скролл вверх
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b border-neutral-800 bg-[#0b1f33]
      transition-transform duration-300 ease-in-out
      ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-[0.25rem] pb-[0.4rem]">
        <Link href="/" className="flex items-center gap-[6px]">
          <Image
            src="/logo.png"
            alt="Monthly Papers logo"
            width={118}
            height={118}
            priority
            className="object-contain"
          />
          <span className="text-xl font-serif tracking-wide text-white -ml-[24px] relative -top-[7px]">
            Monthly Papers
          </span>
        </Link>

        <nav className="hidden gap-8 md:flex relative -top-[7px]">
          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm text-neutral-300 hover:text-white transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-white text-2xl relative -top-[7px]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-neutral-800 px-4 py-3 space-y-4 bg-[#0b1f33]">
          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-neutral-300 hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
