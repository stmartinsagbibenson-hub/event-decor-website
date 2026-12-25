import { name } from "@/lib/contact";

export function Brand() {
  if (!name) return null;
  const [first, ...rest] = name.split(/\s+/);
  return (
    <a className="brand" href="#top">
      {first} <i>{rest.join(" ")}</i>
    </a>
  );
}

export function Icon({ id }: { id: "arr" | "wa" | "cross" }) {
  return (
    <svg aria-hidden="true">
      <use href={"#" + id} />
    </svg>
  );
}

export function Icons() {
  return (
    <svg
      className="symbols"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <symbol id="arr" viewBox="0 0 24 24">
        <path d="M5 19 19 5M5 5h14v14" />
      </symbol>
      <symbol id="cross" viewBox="0 0 24 24">
        <path d="M5 5l14 14M19 5 5 19" />
      </symbol>
      <symbol id="wa" viewBox="0 0 24 24">
        <path d="M3.3 17A10 10 0 1 1 7 20.7L2 22z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M7.2 6.7q1.5-1 2.1.4l1 2q.3.6-.8 1.7c.7 1.5 2.1 2.8 3.7 3.4l1.1-1.3q.3-.3 1 0l2 1q.9.4.3 1.9c-1.1 2.5-5.2 1.2-8-1.3S5 8.6 7.2 6.7"
        />
      </symbol>
    </svg>
  );
}

export function BookLink({ label = "Book your event" }: { label?: string }) {
  return (
    <a className="cta" href="#contact">
      {label} <Icon id="arr" />
    </a>
  );
}
