(function () {
  "use strict";
  const config = window.EVENT_DECOR_CONFIG || {};
  const business = config.business || {};
  const services = Array.isArray(config.services) ? config.services : [];
  const gallery = Array.isArray(config.gallery) ? config.gallery : [];
  const textOr = (value, fallback) => (typeof value === "string" && value.trim() ? value.trim() : fallback);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  document.querySelectorAll("[data-business-name]").forEach((node) => {
    node.textContent = textOr(business.name, "[Business name]");
  });
  document.querySelectorAll("[data-location]").forEach((node) => {
    node.textContent = textOr(business.location, "[City / areas served]");
  });
  document.title = "Event Decoration | " + textOr(business.name, "[Business name]");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = "Plan a beautifully considered event with " +
    textOr(business.name, "[Business name]") +
    ". Explore event decoration services and send a booking enquiry.";

  const serviceList = document.getElementById("services-list");
  const eventType = document.getElementById("event-type");
  services.forEach((service, index) => {
    const type = textOr(service.type || service.title, "Event");
    const row = document.createElement("article");
    row.className = "service-row";
    row.innerHTML =
      '<span class="service-number" aria-hidden="true">' + String(index + 1).padStart(2, "0") + '</span>' +
      '<h3>' + escapeHtml(textOr(service.title, type)) + '</h3>' +
      '<p>' + escapeHtml(textOr(service.description, "Add a description for this service in site-config.js.")) + '</p>' +
      '<span class="service-note">' + escapeHtml(textOr(service.note, "Add service details in site-config.js")) + '</span>';
    serviceList.appendChild(row);
    const option = document.createElement("option");
    option.value = type;
    option.textContent = textOr(service.title, type);
    eventType.appendChild(option);
  });

  const filters = document.getElementById("gallery-filters");
  const galleryGrid = document.getElementById("gallery-grid");
  const categories = Array.from(new Set(gallery.map((item) => textOr(item.type, "Other"))));
  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "filter-button";
  allButton.textContent = "All";
  allButton.dataset.filter = "all";
  allButton.setAttribute("aria-pressed", "true");
  filters.appendChild(allButton);
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button";
    button.textContent = category;
    button.dataset.filter = category;
    button.setAttribute("aria-pressed", "false");
    filters.appendChild(button);
  });
  gallery.forEach((item) => {
    const type = textOr(item.type, "Other");
    const figure = document.createElement("figure");
    figure.className = "gallery-card";
    figure.dataset.type = type;
    figure.innerHTML =
      '<img src="' + escapeHtml(textOr(item.image, "")) + '" alt="' +
      escapeHtml(textOr(item.alt, "Stock reference event decoration image; replace with a photo of your work")) +
      '" width="1200" height="900" loading="lazy" decoding="async">' +
      '<figcaption><span>' + escapeHtml(textOr(item.title, "Event styling reference")) +
      '</span><span>' + escapeHtml(type) + ' · stock reference</span></figcaption>';
    galleryGrid.appendChild(figure);
  });
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("button[data-filter]");
    if (!selected) return;
    filters.querySelectorAll("button[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", button === selected ? "true" : "false");
    });
    galleryGrid.querySelectorAll(".gallery-card").forEach((card) => {
      card.hidden = selected.dataset.filter !== "all" && card.dataset.type !== selected.dataset.filter;
    });
  });

  const emailDetail = document.getElementById("email-detail");
  if (business.email && business.email.trim()) {
    const link = document.createElement("a");
    link.href = "mailto:" + business.email.trim();
    link.textContent = business.email.trim();
    emailDetail.replaceChildren(link);
  } else {
    emailDetail.textContent = textOr(business.emailPlaceholder, "[Email address]");
  }
  const socialLinks = document.getElementById("social-links");
  const activeSocial = (Array.isArray(business.social) ? business.social : [])
    .filter((item) => item && item.url && item.url.trim());
  if (activeSocial.length) {
    activeSocial.forEach((item, index) => {
      const link = document.createElement("a");
      link.href = item.url.trim();
      link.textContent = textOr(item.label, "Social profile");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      socialLinks.appendChild(link);
      if (index < activeSocial.length - 1) socialLinks.appendChild(document.createTextNode(" · "));
    });
  } else {
    socialLinks.textContent = "[Social media details]";
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const form = document.getElementById("enquiry-form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!form.reportValidity()) return;
    const phone = String(business.whatsappNumber || "").replace(/\D/g, "");
    if (!phone) {
      status.textContent = "Add your WhatsApp number with country code in site-config.js to enable enquiries.";
      return;
    }
    const values = new FormData(form);
    const message = [
      "Hello " + textOr(business.name, "[Business name]") + ", I’d like to ask about decorating an event.",
      "",
      "Name: " + String(values.get("name") || "").trim(),
      "Event type: " + String(values.get("eventType") || "").trim(),
      "Event date: " + String(values.get("eventDate") || "").trim(),
      "Venue or area: " + String(values.get("venue") || "").trim(),
      "Details: " + (String(values.get("details") || "").trim() || "Not added")
    ].join("\n");
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    status.textContent = "WhatsApp opened with your enquiry. Review it and send when ready.";
  });
  document.getElementById("current-year").textContent = String(new Date().getFullYear());
})();