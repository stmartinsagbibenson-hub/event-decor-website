import { site } from "@/site-config";

const { business } = site;
export const name = business.name.trim();
export const greeting = name ? "Hello " + name : "Hello";

const whatsapp = business.whatsappNumber.replace(/\D/g, "");
export const whatsappUrl = /^[1-9]\d{6,14}$/.test(whatsapp)
  ? "https://wa.me/" + whatsapp
  : "";
export function enquiryUrl(message: string) {
  return whatsappUrl
    ? whatsappUrl + "?text=" + encodeURIComponent(message)
    : "";
}

const phone = business.phone.trim();
const dial = phone.replace(/[^+\d]/g, "").replace(/^0(?=\d{10}$)/, "+234");
const email = business.email.trim();
const tiktok = business.tiktok.trim().replace(/^@/, "");

export const contacts = [
  { label: "Phone", value: phone, href: "tel:" + dial },
  {
    label: "WhatsApp",
    value: whatsappUrl && "+" + whatsapp,
    href: whatsappUrl,
  },
  { label: "Email", value: email, href: "mailto:" + email },
  { label: "Location", value: business.location.trim() },
  { label: "Hours", value: business.hours.trim() },
  {
    label: "TikTok",
    value: tiktok && "@" + tiktok,
    href: "https://www.tiktok.com/@" + encodeURIComponent(tiktok),
  },
].filter(({ value }) => value);
