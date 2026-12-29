# D.B decor

The website uses Next.js App Router and TypeScript. All media and fonts are local. The site exports to static files and opens WhatsApp for visitors to review their booking requests.

## Run on Windows

Use Node.js 24 with npm. Open PowerShell in the folder containing package.json.

```powershell
npm.cmd ci
npm.cmd run dev
```

Run the first command on a fresh checkout or after package-lock.json changes. Open [the local site](http://localhost:3000) using the port printed by Next.js. Save a change to see it in the browser. Press Ctrl+C to stop the server.

## Maintain the site

| Change | File |
| --- | --- |
| Business information, service options, gallery entries, featured clip and About photo | [site-config.ts](site-config.ts) |
| Section order and page copy | [app/page.tsx](app/page.tsx) |
| Metadata and font imports | [app/layout.tsx](app/layout.tsx) |
| Colours, navigation, layout, services and footer | [app/globals.css](app/globals.css) |
| Header and floating link | [components/Header.tsx](components/Header.tsx) |
| Video playback, gallery and viewer | [components/Film.tsx](components/Film.tsx), [components/Portfolio.tsx](components/Portfolio.tsx), [app/portfolio.css](app/portfolio.css) |
| Booking form and styling | [components/BookingForm.tsx](components/BookingForm.tsx), [app/booking.css](app/booking.css) |
| Contact details and WhatsApp links | [components/ContactDetails.tsx](components/ContactDetails.tsx), [lib/contact.ts](lib/contact.ts) |

Use `npm.cmd run format` to format the project source with Prettier.

## Business details and bookings

Edit the business section of site-config.ts to update the name, phone, WhatsApp, email, location, opening hours, TikTok handle and optional owner story. The contact section and footer share these details. Leave an item empty ("") to hide it. Use a Nigerian local phone number or a number starting with + for calls. Enter the WhatsApp country code and number using digits only.

The enquiry button opens WhatsApp with the visitor’s name, event type, date, venue and details filled in. The visitor reviews and sends the message in WhatsApp. If the WhatsApp number is blank, the booking form and WhatsApp links are hidden. Confirm the example services and clear servicesLabel once confirmed.

## CEO and social profiles

In site-config.ts, set ceo.portrait to the filename of an approved photo in public/media/. The portrait replaces the About still and uses a 4:5 crop. Add the display name in ceo.name and the approved message in ceo.message. Leave the message empty to hide the quote. With no portrait the original decor photo stays in place.

Set business.facebookPageUrl to the full HTTPS page link and business.instagram to the username. Each appears in both the contact section and footer when provided. Empty fields stay hidden.

## Portfolio

Save a portrait MP4 and a matching JPEG cover in public/media/ with the same filename stem. For example, use arch.mp4 and arch.jpg. Add an object in the gallery list in site-config.ts with file set to "arch", plus title, type and alt. Categories come from type. Use descriptive alt text. Export silent H.264 video with fast start and a 9:16 frame. Keep originals outside the repository. The active viewer loads one video at a time.

For a still image in About, change detail.image and detail.alt and keep the image in public/media/. The hero field selects one 9:16 clip and its matching JPEG by filename stem. Choose an arch or detail with a steady camera, clear lighting and enough space around the focal point.

## Source map

All clips came from VID-20261224-WA files. Times are in seconds. Each gallery cover is a still from that same clip.

| Source ending | Gallery files | Selected interval | Other placements |
| --- | --- | --- | --- |
| 0115 | ring.mp4 and ring.jpg | 0.15–2.83 | Balloon ring |
| 0116 | stage.mp4 and stage.jpg | 0.19–4.93 | Masterclass arch |
| 0118 | birthday.mp4 and birthday.jpg | 0.12–5.02 | Birthday ceiling |
| 0121 | rainbow.mp4 and rainbow.jpg | 0.08–4.13 | Homepage on phone and desktop |
| 0122 | opening.mp4 and opening.jpg | 17.42–22.51 | About uses detail.jpg at 3.05 seconds |

All five original clips were 360 × 640. The website uses gently sharpened exports at the same dimensions and 30 fps (60 fps for the ring). Videos play silently only in view. Reduced motion and denied playback use matching stills. Swipe in the viewer or use the arrow keys to browse. Close with the × button or Escape. Upscale experiments are stored outside the project. For better detail, replace these files with exports from camera originals, ideally 1080 × 1920 or higher.

## Build and publish

Stop the development server first. Build a fresh static copy, then preview it.

```powershell
npm.cmd run build
npm.cmd start
```

Open [the production preview](http://127.0.0.1:3000). Use a web server for this site. Opening an HTML file directly from disk will not load Next.js assets correctly.

To publish on Cloudflare Pages, connect the private repository, use the main branch, set the build command to `npm run build`, and set the output directory to `out`. Alternatively, upload the contents of the generated `out` folder to a static host at the root of a domain. Rebuild after edits. The published files include all public contact details and media.

Git ignores local archives under `private/`, installed dependencies, environment files and generated builds. Keep passwords, tokens and customer information out of the source and public folder.
