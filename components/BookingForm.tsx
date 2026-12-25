"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/site-config";
import { enquiryUrl, greeting } from "@/lib/contact";
import { Icon } from "./Brand";

const types = [...site.services.map(([name]) => name), "Other"];
const fields = ["eventType", "name", "eventDate", "venue"] as const;
type Field = (typeof fields)[number];
type Errors = Partial<Record<Field, string>>;

function today() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: value("name"),
    eventType: value("eventType"),
    eventDate: value("eventDate"),
    venue: value("venue"),
    details: value("details"),
  };
}

function validate(values: ReturnType<typeof readForm>) {
  const errors: Errors = {};
  if (!values.eventType)
    errors.eventType = "Choose the kind of event you’re planning.";
  if (!values.name)
    errors.name = "Enter your name so we know how to address you.";
  if (!values.eventDate) errors.eventDate = "Choose a valid event date.";
  else if (values.eventDate < today())
    errors.eventDate = "Choose today or a future date.";
  if (!values.venue)
    errors.venue = "Add the venue or the area if you’re still deciding.";
  return errors;
}

export default function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [minimum, setMinimum] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    setMinimum(today());
    return () => window.clearTimeout(timer.current);
  }, []);

  function edit(event: FormEvent<HTMLFormElement>) {
    if (sending) {
      window.clearTimeout(timer.current);
      setSending(false);
    }
    const field = event.target as HTMLInputElement | HTMLTextAreaElement;
    const key = field.name as Field;
    if (errors[key])
      setErrors({
        ...errors,
        [key]: validate(readForm(event.currentTarget))[key],
      });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = readForm(form);
    const issues = validate(data);
    setErrors(issues);
    const invalid = fields.find((key) => issues[key]);
    if (invalid) {
      const input = form.querySelector<HTMLInputElement>(
        '[name="' + invalid + '"]',
      );
      input?.focus({ preventScroll: true });
      input?.closest("fieldset, .field")?.scrollIntoView({ block: "center" });
      return;
    }
    const message = [
      greeting + ", I’d like to ask about decorating an event.",
      "",
      "Name: " + data.name,
      "Event type: " + data.eventType,
      "Event date: " + data.eventDate,
      "Venue or area: " + data.venue,
      "Details: " + (data.details || "Not added"),
    ].join("\n");
    setSending(true);
    timer.current = window.setTimeout(
      () => {
        setSending(false);
        window.location.assign(enquiryUrl(message));
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260,
    );
  }

  function attributes(key: Field) {
    return {
      name: key,
      required: true,
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": key + "-error",
    };
  }
  function error(key: Field) {
    return (
      <span className="error" role="alert" id={key + "-error"}>
        {errors[key]}
      </span>
    );
  }

  return (
    <form
      id="enquiry-form"
      aria-label="WhatsApp booking enquiry"
      noValidate
      className={sending ? "sending" : undefined}
      onSubmit={submit}
      onInput={edit}
    >
      <fieldset aria-describedby="eventType-error">
        <legend>Event type</legend>
        <div id="occasions">
          {types.map((type) => (
            <label key={type}>
              <input type="radio" value={type} {...attributes("eventType")} />
              <span>{type}</span>
            </label>
          ))}
        </div>
        {error("eventType")}
      </fieldset>
      <label className="field">
        Your name
        <input
          {...attributes("name")}
          autoComplete="name"
          maxLength={90}
          placeholder="Full name"
        />
        {error("name")}
      </label>
      <label className="field">
        Event date
        <input
          type="date"
          {...attributes("eventDate")}
          min={minimum || undefined}
          onFocus={() => setMinimum(today())}
          onClick={(event) => {
            try {
              event.currentTarget.showPicker?.();
            } catch {
              /* Browser may require its own calendar button. */
            }
          }}
        />
        {error("eventDate")}
      </label>
      <label className="field wide">
        Venue or area
        <input
          {...attributes("venue")}
          maxLength={160}
          placeholder="Venue name, town or area"
        />
        {error("venue")}
      </label>
      <label className="field wide">
        Details <span className="optional">(optional)</span>
        <textarea
          name="details"
          rows={3}
          maxLength={800}
          placeholder="Colours, guest count or ideas you have in mind"
        />
      </label>
      <button
        className="cta wide"
        type="submit"
        aria-busy={sending}
        disabled={sending}
      >
        <Icon id="wa" />
        <span>Continue to WhatsApp</span>
        <Icon id="arr" />
      </button>
    </form>
  );
}
