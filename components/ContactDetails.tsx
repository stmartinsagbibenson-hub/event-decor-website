import { contacts, name } from "@/lib/contact";

export default function ContactDetails({
  footer = false,
}: {
  footer?: boolean;
}) {
  return (
    <dl
      id={footer ? "footer-details" : "contact-details"}
      aria-label="Business details"
    >
      {!footer && name && (
        <div>
          <dt>Business</dt>
          <dd>{name}</dd>
        </div>
      )}
      {contacts.map(({ label, value, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{href ? <a href={href}>{value}</a> : value}</dd>
        </div>
      ))}
    </dl>
  );
}
