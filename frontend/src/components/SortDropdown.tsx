"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";

export const SORT_OPTIONS = ["Popularité", "Date", "Titre"] as const;
export type SortKey = (typeof SORT_OPTIONS)[number];

type Props = {
  value: SortKey;
  onChange: (value: SortKey) => void;
};

// WAI-ARIA select-only combobox pattern.
export default function SortDropdown({ value, onChange }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(SORT_OPTIONS.indexOf(value));
  const comboRef = useRef<HTMLDivElement>(null);

  const openList = () => {
    setActive(SORT_OPTIONS.indexOf(value));
    setOpen(true);
  };

  const select = (index: number) => {
    onChange(SORT_OPTIONS[index]);
    setOpen(false);
    comboRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = SORT_OPTIONS.length - 1;
    const moves: Record<string, () => void> = {
      ArrowDown: () => (open ? setActive((i) => Math.min(i + 1, last)) : openList()),
      ArrowUp: () => (open ? setActive((i) => Math.max(i - 1, 0)) : openList()),
      Home: () => open && setActive(0),
      End: () => open && setActive(last),
      Enter: () => (open ? select(active) : openList()),
      " ": () => (open ? select(active) : openList()),
      Escape: () => setOpen(false),
    };
    const move = moves[e.key];
    if (move) {
      e.preventDefault();
      move();
    }
  };

  return (
    <div className="mb-6 flex items-start gap-4">
      <span id={`${id}-label`} className="py-3 font-bold">
        Trier par
      </span>

      <div className="relative w-44">
        <div
          ref={comboRef}
          role="combobox"
          tabIndex={0}
          aria-labelledby={`${id}-label`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-listbox`}
          aria-activedescendant={open ? `${id}-option-${active}` : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          onBlur={() => setOpen(false)}
          className={`flex cursor-pointer items-center justify-between bg-(--color-primary) px-4 py-3 font-bold text-white ${
            open ? "rounded-t-md" : "rounded-md"
          }`}
        >
          {value}
          <Image
            src="/icons/select.png"
            alt=""
            width={24}
            height={24}
            className={`transition-transform ${open ? "" : "rotate-180"}`}
          />
        </div>

        <ul
          id={`${id}-listbox`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          hidden={!open}
          className="absolute z-20 w-full rounded-b-md bg-(--color-primary) pb-1 text-white shadow-lg"
        >
          {SORT_OPTIONS.map((option, index) => (
            <li
              key={option}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option === value}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => select(index)}
              onMouseEnter={() => setActive(index)}
              className={`mx-3 flex cursor-pointer justify-between border-t border-white/70 px-1 py-3 font-bold ${
                index === active ? "underline underline-offset-4" : ""
              }`}
            >
              {option}
              {option === value && <span aria-hidden="true">✓</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
