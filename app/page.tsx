import Image from "next/image";
import { site } from "@/site-config";
import { name, whatsappUrl } from "@/lib/contact";
import { Brand, BookLink, Icons } from "@/components/Brand";
import Header from "@/components/Header";
import Portfolio from "@/components/Portfolio";
import ContactDetails from "@/components/ContactDetails";
import BookingForm from "@/components/BookingForm";

export default function Home() {
  const { ceo } = site;
  const portrait = ceo.portrait.trim();
  const message = ceo.message.trim();
  const ceoName = ceo.name.trim();
  return (
    <>
      <Icons />
      <a className="skip" href="#work">
        Skip to our work
      </a>
      <Header />
      <main>
        <Portfolio />
        <section id="services">
          <div className="wrap split">
            <div>
              <p className="kicker">What we do</p>
              <h2>
                Our <i>services</i>
              </h2>
              {site.servicesLabel && <p id="sample">{site.servicesLabel}</p>}
            </div>
            <div id="list">
              {site.services.map(([title, description]) => (
                <details key={title}>
                  <summary>{title}</summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap split" id="about">
          {portrait ? (
            <figure className="ceo-portrait">
              <div>
                <Image
                  fill
                  src={"/media/" + portrait}
                  alt={ceoName ? "" : "CEO of " + name}
                  sizes="(max-width: 480px) 90vw, 420px"
                />
              </div>
              <figcaption>
                {ceoName && <strong>{ceoName}</strong>}
                CEO, {name}
              </figcaption>
            </figure>
          ) : (
            <Image
              id="detail"
              width={360}
              height={640}
              src={"/media/" + site.detail.image}
              alt={site.detail.alt}
            />
          )}
          <div>
            <p className="kicker">Behind the details</p>
            <h2>
              About <i>{name}</i>
            </h2>
            <p>
              From the arch that welcomes your guests to the ribbons above a
              surprise birthday setup, we style each space around your occasion,
              your colours and your venue.
            </p>
            {site.business.about.trim() && (
              <p id="story">{site.business.about}</p>
            )}
            {message && (
              <section className="ceo-note" aria-labelledby="ceo-heading">
                <h3 className="kicker" id="ceo-heading">
                  A word from our CEO
                </h3>
                <blockquote>{message}</blockquote>
                {ceoName && !portrait && <strong>{ceoName}</strong>}
              </section>
            )}
            <BookLink label="Plan your event" />
          </div>
        </section>
        <section id="contact" aria-labelledby="booking-heading">
          <div className="booking wrap">
            <div className="intro">
              <p className="kicker">Booking enquiries</p>
              <h2 id="booking-heading">
                Tell us about
                <br />
                <i>your event.</i>
              </h2>
              {whatsappUrl && (
                <p id="help">
                  Fill in the details, then review your message in WhatsApp
                  before sending.
                </p>
              )}
            </div>
            {whatsappUrl && <BookingForm />}
            <ContactDetails />
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <Brand />
          <a href="#top">Back to top ↑</a>
        </div>
        <ContactDetails footer />
      </footer>
    </>
  );
}
