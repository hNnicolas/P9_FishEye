"use client";

import { useState, type FormEvent } from "react";
import Modal from "./Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  photographerName: string;
};

const FIELDS = [
  { name: "firstName", label: "Prénom", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "Nom", type: "text", autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

const inputClass =
  "w-full rounded-md border border-neutral-700 bg-white p-3 text-lg";

export default function ContactModal({ isOpen, onClose, photographerName }: Props) {
  const [sent, setSent] = useState(false);

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(Object.fromEntries(new FormData(e.currentTarget)));
    e.currentTarget.reset();
    setSent(true);
  };

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      labelledBy="contact-modal-title"
      className="w-[calc(100%-2rem)] max-w-xl rounded-md bg-(--color-secondary) text-black"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="contact-modal-title" className="text-3xl leading-tight sm:text-4xl">
            Contactez-moi
            <br />
            {photographerName}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer le formulaire de contact"
            className="rounded p-1"
          >
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {sent ? (
          <div role="status" className="space-y-6">
            <p className="text-xl">
              Merci, votre message a bien été envoyé à {photographerName}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              autoFocus
              className="rounded-md bg-(--color-primary) px-6 py-3 text-lg font-bold text-white"
            >
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {FIELDS.map((field, index) => (
              <div key={field.name} className="flex flex-col gap-1">
                <label htmlFor={`contact-${field.name}`} className="text-xl">
                  {field.label}
                </label>
                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  autoFocus={index === 0}
                  required
                  className={inputClass}
                />
              </div>
            ))}

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-message" className="text-xl">
                Votre message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="mt-2 self-start rounded-md bg-(--color-primary) px-8 py-3 text-lg font-bold text-white hover:bg-[#6d1515]"
            >
              Envoyer
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
