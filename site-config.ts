// Leave a business field empty ("") to hide it on the site.
export const site = {
  business: {
    name: "D.B decor",
    location: "Abuja, Nigeria",
    phone: ["08132224047", "08138384985"], // Nigerian local number or international number with +
    whatsappNumber: ["2348132224047", "2348138384985"], // Country code and number, digits only
    email: "adekansolaowofolaju291@gmail.com",
    tiktok: "dbdecors.ng",
    facebookPageUrl: "https://www.facebook.com/adebimpe.olajumoke", // Full Facebook page URL
    instagram: "", // Username with or without @
    hours: "Mon-Sat 9am-6pm",
    about: "",
  },
  ceo: {
    name: "",
    portrait: "ceo.webp",
    message:
      "My favourite part of decorating is seeing you smile when you first walk into the room. Thank you for inviting D.B Decor to share in your joy.",
  },
  hero: "rainbow",
  detail: {
    image: "detail.jpg",
    alt: "Close-up of gold, pearl and bronze balloons at a grand opening",
  },
  servicesLabel: "Suggested services · To be confirmed",
  services: [
    [
      "Weddings",
      "Ceremony backdrops, reception entrances and photo areas in your wedding colours.",
    ],
    [
      "Corporate events",
      "Branded entrances and stage backdrops for launches, workshops and grand openings.",
    ],
    [
      "Birthdays",
      "From a surprise bedroom reveal to a rainbow arch for a birthday entrance.",
    ],
    [
      "Church programmes",
      "Stage and welcome area decoration for thanksgiving services and special programmes.",
    ],
  ],
  // Each file stem names a matching MP4 and JPG in public/media/.
  gallery: [
    {
      file: "rainbow",
      title: "Pastel rainbow",
      type: "Balloon arches",
      alt: "A pastel rainbow arch rising from white balloon clouds",
    },
    {
      file: "opening",
      title: "Grand opening",
      type: "Openings",
      alt: "Pearl, gold and bronze balloon clusters framing a shop opening sign",
    },
    {
      file: "birthday",
      title: "Birthday surprise",
      type: "Birthdays",
      alt: "A pink balloon ceiling with ribbons and rose gold birthday lettering above a bed",
    },
    {
      file: "stage",
      title: "Masterclass backdrop",
      type: "Balloon arches",
      alt: "An arch of yellow, green and pink balloons over a workshop stage",
    },
    {
      file: "ring",
      title: "Colour in the round",
      type: "Balloon rings",
      alt: "A circular frame covered in red, green, yellow and clear balloons",
    },
  ],
} satisfies {
  business: {
    name: string;
    location: string;
    phone: string[];
    whatsappNumber: string[];
    email: string;
    tiktok: string;
    facebookPageUrl: string;
    instagram: string;
    hours: string;
    about: string;
  };
  ceo: { name: string; portrait: string; message: string };
  hero: string;
  detail: { image: string; alt: string };
  servicesLabel: string;
  services: [name: string, description: string][];
  gallery: GalleryItem[];
};

export type GalleryItem = {
  file: string;
  title: string;
  type: string;
  alt: string;
};
