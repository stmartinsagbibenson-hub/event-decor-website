import { site } from "@/site-config";

const { business } = site;
export const name = business.name.trim();
export const greeting = name ? "Hello " + name : "Hello";

function numbers(value: string | string[]) {
  return (Array.isArray(value) ? value : [value])
    .map((number) => number.trim())
    .filter(Boolean);
}

const whatsappContacts = numbers(business.whatsappNumber)
  .map((number) => number.replace(/\D/g, ""))
  .filter((digits) => /^[1-9]\d{6,14}$/.test(digits))
  .map((digits, index) => ({
    label: index === 0 ? "WhatsApp" : "WhatsApp " + (index + 1),
    value: "+" + digits,
    href: "https://wa.me/" + digits,
  }));

export const whatsappUrl = whatsappContacts[0]?.href ?? "";
export function enquiryUrl(message: string) {
  return whatsappUrl
    ? whatsappUrl + "?text=" + encodeURIComponent(message)
    : "";
}

const phoneContacts = numbers(business.phone).map((phone, index) => ({
  label: index === 0 ? "Phone" : "Phone " + (index + 1),
  value: phone,
  href: "tel:" + phone.replace(/[^+\d]/g, "").replace(/^0(?=\d{10}$)/, "+234"),
}));
const email = business.email.trim();
const facebook = business.facebookPageUrl.trim();
const instagram = business.instagram.trim().replace(/^@/, "");
const tiktok = business.tiktok.trim().replace(/^@/, "");

export const contacts: { label: string; value: string; href?: string }[] = [
  ...phoneContacts,
  ...whatsappContacts,
  { label: "Email", value: email, href: "mailto:" + email },
  { label: "Location", value: business.location.trim() },
  { label: "Hours", value: business.hours.trim() },
  {
    label: "Facebook",
    value: facebook && (name || "Facebook page"),
    href: facebook,
  },
  {
    label: "Instagram",
    value: instagram && "@" + instagram,
    href: "https://www.instagram.com/" + encodeURIComponent(instagram) + "/",
  },
  {
    label: "TikTok",
    value: tiktok && "@" + tiktok,
    href: "https://www.tiktok.com/@" + encodeURIComponent(tiktok),
  },
].filter(({ value }) => value);
