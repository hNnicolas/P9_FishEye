"use client";

import { useState } from "react";
import ContactModal from "./ContactModal";

type Props = {
  photographerName: string;
};

export default function ContactModalWrapper({ photographerName }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="rounded-md bg-(--color-primary) px-5 py-4 text-lg font-bold text-white transition-colors hover:bg-(--color-secondary) hover:text-black"
      >
        Contactez-moi
      </button>

      <ContactModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        photographerName={photographerName}
      />
    </>
  );
}
