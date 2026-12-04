"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Content } from "@/content";
import { site } from "@/content/shared";
import { readSketch } from "@/lib/sketch";
import { btnArrow, press } from "@/lib/ui";
import { ArrowCircle, CheckIcon } from "./Icons";

// Henvendelser sendes til Formspree (https://formspree.io), som videresender dem på e-post.
// Skjema-ID-en settes i NEXT_PUBLIC_FORMSPREE_ID. Mangler den, åpnes brukerens
// e-postprogram i stedet, med meldingen ferdig utfylt.
// Når Formspree har tatt imot meldingen, byttes skjemaet ut med et takk-panel (peak-end):
// en hake som tegner seg selv, «Takk, {fornavn}!» og tre steg for hva som skjer nå. Panelet
// vokser ut fra der knappen var, og fokus flyttes til overskriften.

const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

/** Øvre grense for hvert felt (e-post: 254 tegn er maks for en adresse). */
const maxLength = { bedrift: 120, kontakt: 254, navn: 100, melding: 2000 } as const;

const fieldBase = "mt-2 block w-full rounded-2xl border bg-white px-4 py-3 text-navy transition-colors duration-200 ease-calm";
const fieldClass = `${fieldBase} border-line hover:border-navy/30 focus:border-navy`;
/** Feltet med feil: rød kant (#B42318, bare til feil), også når feltet har fokus. */
const fieldErrorClass = `${fieldBase} border-[#b42318]`;

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

/** Godtar e-post eller telefon slik folk faktisk skriver dem: «+47 912 34 567», «912-34-567», «ola@firma.no». */
export function isContact(value: string) {
  const v = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
  const digits = v.replace(/[\s+().-]/g, "");
  return /^\d{8,15}$/.test(digits);
}

export function ContactForm({ labels, prefillMessage }: { labels: Content["contact"]["form"]; prefillMessage: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [contactError, setContactError] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [origin, setOrigin] = useState("50% 100%");
  const formRef = useRef<HTMLFormElement>(null);
  const contactBox = useRef<HTMLDivElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  // Kommer kunden fra «Din nettside, live» på forsiden, fylles bedrift og melding ut.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Uten adresseparametre: skissen fra forsiden, hvis den finnes (lagret bare i nettleseren).
    const sketch = readSketch();
    const company = (params.get("bedrift") ?? sketch?.name ?? "").trim().slice(0, maxLength.bedrift);
    const industry = (params.get("bransje") ?? sketch?.industry ?? "").trim().slice(0, 60);
    const form = formRef.current;
    if (!form) return;
    const companyField = form.elements.namedItem("bedrift");
    const messageField = form.elements.namedItem("melding");
    if (company && companyField instanceof HTMLInputElement && !companyField.value) companyField.value = company;
    if (industry && messageField instanceof HTMLTextAreaElement && !messageField.value) {
      messageField.value = prefillMessage.replace("{bransje}", industry).slice(0, maxLength.melding);
    }
  }, [prefillMessage]);

  // Takk-panelet: fokus til overskriften (skjermlesere leser den), og panelet scrolles inn om nødvendig.
  useEffect(() => {
    if (status !== "sent") return;
    thanksRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "nearest" });
  }, [status]);

  /** Feil i kontaktfeltet: rist det (uten å tegne det på nytt, så teksten blir stående) og gi det fokus. */
  function shakeContact() {
    const box = contactBox.current;
    if (box) {
      box.classList.remove("shake");
      void box.offsetWidth; // start animasjonen på nytt
      box.classList.add("shake");
    }
    const field = formRef.current?.elements.namedItem("kontakt");
    if (field instanceof HTMLInputElement) field.focus();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Trimmes og kortes ned også her, i tilfelle maxLength i feltet er omgått.
    const line = (key: Exclude<keyof typeof maxLength, "melding">) =>
      String(data.get(key) ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, maxLength[key]);
    const company = line("bedrift");
    const contact = line("kontakt");
    const name = line("navn");
    const message = String(data.get("melding") ?? "")
      .trim()
      .slice(0, maxLength.melding);
    const subject = `${labels.subject} – ${company}`;

    if (!isContact(contact)) {
      setContactError(true);
      shakeContact();
      return;
    }
    setContactError(false);

    if (!formspreeId) {
      const body = [
        `${labels.bodyCompany}: ${company}`,
        `${labels.bodyContact}: ${contact}`,
        name ? `${labels.bodyName}: ${name}` : null,
        "",
        message,
      ]
        .filter((part) => part !== null)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: subject,
          // Formspree bruker «email» som svaradresse, så den settes bare når det er en e-post.
          ...(contact.includes("@") ? { email: contact } : {}),
          [labels.bodyCompany]: company,
          [labels.bodyContact]: contact,
          [labels.bodyName]: name,
          [labels.bodyMessage]: message,
          _gotcha: String(data.get("_gotcha") ?? ""),
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      // Panelet vokser ut fra midten av knappen.
      const button = submitRef.current?.getBoundingClientRect();
      const box = form.getBoundingClientRect();
      if (button) setOrigin(`${Math.round(button.left + button.width / 2 - box.left)}px ${Math.round(button.top + button.height / 2 - box.top)}px`);
      setFirstName(name.split(" ")[0] ?? "");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const statusText =
    status === "sending" ? labels.sending : status === "mailto" ? labels.sentMailto : status === "error" ? labels.error : null;

  if (status === "sent") {
    // Navnet vises som ren tekst (aldri HTML).
    const title = firstName ? labels.thanksName.replace("{navn}", firstName) : labels.thanks;
    return (
      <div ref={panelRef} className="thanks-in py-2 sm:py-4" style={{ transformOrigin: origin }}>
        <span aria-hidden="true" className="pop flex h-14 w-14 items-center justify-center rounded-full border-2 border-navy text-navy">
          <CheckIcon className="check-draw h-7 w-7" />
        </span>
        <h2 ref={thanksRef} tabIndex={-1} className="mt-6 font-display text-3xl tracking-tight outline-none sm:text-4xl">
          {title}
        </h2>
        <ol aria-label={labels.thanksLabel} className="mt-8 space-y-5">
          {labels.thanksSteps.map((step, i) => (
            <li key={step} className="flex items-center gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-sm">{i + 1}</span>
              <span className="text-lg">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="bedrift" className="text-sm font-medium">
          {labels.company}
        </label>
        <input
          id="bedrift"
          name="bedrift"
          type="text"
          autoComplete="organization"
          required
          maxLength={maxLength.bedrift}
          className={fieldClass}
        />
      </div>
      <div ref={contactBox}>
        <label htmlFor="kontakt" className="text-sm font-medium">
          {labels.contact}
        </label>
        <input
          id="kontakt"
          name="kontakt"
          type="text"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={maxLength.kontakt}
          aria-invalid={contactError || undefined}
          aria-describedby={contactError ? "kontakt-feil" : undefined}
          onChange={() => contactError && setContactError(false)}
          className={contactError ? fieldErrorClass : fieldClass}
        />
        {contactError ? (
          <p id="kontakt-feil" className="mt-2 text-sm text-[#b42318]">
            {labels.contactInvalid}
          </p>
        ) : null}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="navn" className="text-sm font-medium">
          {labels.name} <span className="font-normal text-ink-muted">{labels.optional}</span>
        </label>
        <input id="navn" name="navn" type="text" autoComplete="name" maxLength={maxLength.navn} className={fieldClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="melding" className="text-sm font-medium">
          {labels.message} <span className="font-normal text-ink-muted">{labels.optional}</span>
        </label>
        <textarea id="melding" name="melding" rows={4} maxLength={maxLength.melding} className={fieldClass} />
      </div>
      {/* Felle for spamroboter: skjult for mennesker, Formspree avviser innsendinger der den er fylt ut. */}
      <div className="hidden" aria-hidden="true">
        <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button ref={submitRef} type="submit" disabled={status === "sending"} className={`${btnArrow} disabled:opacity-60`}>
          {status === "sending" ? labels.sending : labels.submit}
          <ArrowCircle />
        </button>
        <p role="status" aria-live="polite" className={`text-sm sm:text-right ${status === "error" ? "text-[#b42318]" : "text-ink-muted"}`}>
          {statusText}
        </p>
      </div>
      {status === "mailto" || status === "error" ? (
        <div className="rounded-2xl border border-line bg-sand p-5 text-sm text-ink-muted sm:col-span-2">
          <p>
            {labels.fallback} <span className="text-navy">{site.email}</span>.
          </p>
          <button
            type="button"
            onClick={copyEmail}
            className={`mt-3 inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 py-2 text-navy hover:border-navy/40 hover:bg-navy/5 ${press}`}
          >
            {copied ? (
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="pop check-draw h-4 w-4" />
                {labels.copied}
              </span>
            ) : (
              labels.copy
            )}
          </button>
        </div>
      ) : null}
    </form>
  );
}
