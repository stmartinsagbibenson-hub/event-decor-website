# Event decoration website

A responsive, single-page site for an event decoration business. It uses plain HTML, CSS and JavaScript, with no build step or framework.

## Preview locally

1. Open a terminal in this folder.
2. Start a small local web server:

       python -m http.server 8000

3. Open http://localhost:8000 in your browser.

You can also open index.html directly, but a local server is closer to how the published site behaves.

## Add your business details

Edit site-config.js:

- Replace the business name, service area, WhatsApp number, email and social links.
- Enter WhatsApp as country code plus number using digits only. Do not include a plus sign, spaces or punctuation.
- Confirm the suggested service categories, then update their descriptions and availability notes.
- Add or remove gallery items in the gallery array. Each item needs a title, event type, image URL and descriptive alt text.

Update the page title, meta description and owner introduction in index.html after the real details are ready. Search for bracketed text to find placeholders. Do not publish the template with sample details or stock references presented as your own work.

## Add your photos

Replace the stock image URLs in site-config.js and index.html with photos you own or have permission to use. For the gallery, keep the image URL, alt text and event type together in each gallery entry. Use descriptive alt text that explains what is visible. The browser requests gallery images lazily, and the sample Unsplash URLs use resized, compressed image variants.

For faster loading and reliable free hosting, you can add optimized image files inside a folder such as images/ and point the config URLs to them. Resize images to the display size, export photographs as WebP or JPEG, and keep filenames descriptive. Update the hero and About image URLs in index.html too.

## Update the site

- Business details and gallery entries live in site-config.js.
- Page sections and SEO metadata live in index.html.
- Layout, colours, typography and responsive behaviour live in styles.css.
- Navigation, gallery filters and the WhatsApp form live in script.js.

The WhatsApp form opens a prefilled message for the visitor to review and send. It does not send a message automatically. The WhatsApp number must be set in site-config.js.

## Deploy free

### GitHub Pages

1. Push this repository to GitHub.
2. Open the repository’s Settings, then Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select the main branch and the root folder, then save.
5. Wait for GitHub Pages to show the published site URL.

### Netlify or Cloudflare Pages

Create a free account, import the GitHub repository, and deploy it as a static site. No build command is needed; use the repository root as the publish directory.

## Privacy and repository hygiene

The .gitignore excludes common local configuration, dependency and environment files. Never add passwords, private keys, API tokens or customer information to this repository.