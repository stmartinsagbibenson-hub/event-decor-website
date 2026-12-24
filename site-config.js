/*
 * Update business details and gallery items in this file.
 * Keep WhatsApp as country code + number, digits only (for example, 15551234567).
 * Gallery photos below are stock references. Replace them with images you have permission to publish.
 */
window.EVENT_DECOR_CONFIG = {
  business: {
    name: "[Business name]",
    location: "[City / areas served]",
    whatsappNumber: "",
    whatsappPlaceholder: "[WhatsApp number with country code]",
    email: "",
    emailPlaceholder: "[Email address]",
    social: [
      { label: "Instagram", url: "" },
      { label: "Facebook", url: "" }
    ]
  },
  services: [
    { type: "Wedding", title: "Weddings", description: "Add a short description of your ceremony and reception decoration service.", note: "Suggested category — confirm availability" },
    { type: "Corporate", title: "Corporate events", description: "Describe the event spaces, launches or gatherings your business decorates.", note: "Suggested category — confirm availability" },
    { type: "Birthday", title: "Birthdays", description: "Share the kinds of birthday settings and details you enjoy creating.", note: "Suggested category — confirm availability" },
    { type: "Church programmes", title: "Church programmes", description: "Add details about the church programmes and celebrations you decorate.", note: "Suggested category — confirm availability" }
  ],
  gallery: [
    { title: "A table set for gathering", type: "Wedding", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=78", alt: "Stock reference photo of a styled event table with floral details" },
    { title: "A celebration in bloom", type: "Wedding", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=78", alt: "Stock reference photo of a floral wedding setting" },
    { title: "A considered centrepiece", type: "Birthday", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=78", alt: "Stock reference photo of a floral event centrepiece" },
    { title: "The room comes together", type: "Corporate", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=78", alt: "Stock reference photo of a formal event dining room" },
    { title: "Details worth a closer look", type: "Church programmes", image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1200&q=78", alt: "Stock reference photo of an event table arrangement" },
    { title: "A welcoming setting", type: "Birthday", image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=78", alt: "Stock reference photo of a decorated celebration space" }
  ]
};