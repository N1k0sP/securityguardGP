(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const loader = $(".loader");
  const ready = () => loader.classList.add("ready");
  window.addEventListener("load", ready, { once: true });
  // Αποφυγή εγκλωβισμού στην ένδειξη φόρτωσης αν καθυστερήσει κάποιο αρχείο.
  setTimeout(ready, 4500);

  const config = window.SITE_CONFIG;
  const { company, page, hero, quote } = config;

  // Η εισαγωγή κειμένου γίνεται με textContent. Το config.js δεν χρειάζεται HTML.
  function element(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function expand(text) {
    return text.replace(/\{\{(\w+)\}\}/g, (_, key) => company[key] ?? "");
  }

  const paths = {
    phone: '<path d="M4.6 3H8l1.8 5-2.2 2c1.4 3 3.6 5.2 6.5 6.5l2.1-2.3 4.8 1.9v3.4a2 2 0 0 1-2.2 2C10.4 20.6 3.4 13.6 2.6 5.2a2 2 0 0 1 2-2.2Z"/>',
    mobile: '<rect x="5.6" y="2" width="12.8" height="20" rx="2.1"/><path d="M11 18.5h2"/>',
    mail: '<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
    arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    up: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    menu: '<path d="M3 5.5h18M3 12h18M3 18.5h18"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    pin: '<path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
    time: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2.5"/>',
    check: '<circle cx="12" cy="12" r="9.5"/><path d="m7.6 12 3 3 6-6"/>',
    clock: '<path d="M5 6.5a14.5 14.5 0 1 1-1 18.8M4.4 1.9v6h6"/><path class="detail" stroke-width="2.1" d="M8.8 14a3 3 0 1 1 5.4 1.8L9 22h6m8-11-5 7.6h8m-2.5-3.1V22"/>',
    bolt: '<path d="M19.2 1.9 5.6 19.3h9.5L12.8 32l14.4-18.2h-10z"/><path class="detail" d="M2 12h5m18 10h6m-9 4h5"/>',
    shield: '<path d="M17 2 30 7v9.5c0 7.7-6.5 13.2-13 15.5C10.5 29.7 4 24.2 4 16.5V7Z"/><path class="detail" stroke-width="2.4" d="m11 16.5 4 4 8-8"/>',
    Facebook: '<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.2c0-1 .4-1.7 1.8-1.7H18V2.3c-.4-.1-1.6-.3-3-.3-3.1 0-5.1 1.9-5.1 5.3v2.2H7V13h2.9v9Z"/>',
    Instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.3"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.7" cy="6.3" r=".6" fill="currentColor"/>',
    TikTok: '<path fill="currentColor" stroke="none" d="M13 2h3.4a5.4 5.4 0 0 0 5 5v3.5a9.3 9.3 0 0 1-5-1.6v6.8a6.6 6.6 0 1 1-6.5-6.6h.7v3.6a3 3 0 1 0 2.4 3Z"/>',
  };

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const size = ["clock", "bolt", "shield"].includes(name) ? 34 : 24;
    const attrs = {
      class: "icon", "aria-hidden": "true", viewBox: "0 0 " + size + " " + size,
      fill: "none", stroke: "currentColor", "stroke-width": "1.85",
      "stroke-linecap": "round", "stroke-linejoin": "round",
    };
    Object.entries(attrs).forEach(([key, value]) => svg.setAttribute(key, value));
    // Μόνο σταθερά SVG από τη συλλογή παραπάνω, ποτέ κείμενο επισκέπτη.
    svg.innerHTML = paths[name] || paths.check;
    return svg;
  }

  function externalLink(url, label) {
    const link = element("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", label);
    return link;
  }

  function renderCommon() {
    document.title = expand(page.title);
    $('meta[name="description"]').content = expand(page.description);
    $('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue("--navy").trim();
    $('link[rel="icon"]').href = company.logo;
    $$("[data-text]").forEach(node => {
      const value = node.dataset.text.split(".").reduce((object, key) => object[key], config);
      node.textContent = expand(String(value));
    });
    $$("[data-icon]").forEach(node => node.append(icon(node.dataset.icon)));
    $$("[data-brand]").forEach(link => {
      const image = new Image();
      image.src = company.logo;
      image.alt = "";
      link.setAttribute("aria-label", company.name + " · " + page.menu.home);
      link.append(image);
      if (company.logoTitle || company.logoSubtitle) {
        const words = element("span", "brand-words");
        if (company.logoTitle) words.append(element("strong", "", company.logoTitle));
        if (company.logoSubtitle) words.append(element("small", "", company.logoSubtitle));
        link.append(words);
      }
    });
    $$("[data-contacts]").forEach(container => {
      for (const key of ["phone", "mobile", "email"]) {
        const value = company[key];
        if (!value) continue;
        const link = element("a", "contact-" + key);
        const isMail = key === "email";
        link.href = isMail ? "mailto:" + value : "tel:" + value.replace(/[^\d+]/g, "");
        if (!isMail) link.setAttribute("aria-label", config.footer[key] + " " + value);
        link.append(icon(isMail ? "mail" : key), element("span", "", value));
        container.append(link);
      }
    });
    Object.entries(company.social).forEach(([name, url]) => {
      if (!url.startsWith("https://")) return;
      const link = externalLink(url, name);
      link.append(icon(name));
      $(".socials").append(link);
    });
    $(".to-top").setAttribute("aria-label", page.backToTop);
    $(".utility").setAttribute("aria-label", config.footer.contacts);
  }

  function renderHero() {
    if (hero.smallImage) $(".hero-photo source").srcset = hero.smallImage;
    const image = $(".hero-photo img");
    image.alt = hero.alt;
    image.src = hero.image;
    hero.title.forEach((text, index) => {
      const line = element("span", "", expand(text));
      if (index === hero.title.length - 1 && text.endsWith(".")) {
        line.textContent = line.textContent.slice(0, -1);
        line.append(element("b", "", "."));
      }
      $("h1").append(line, " ");
    });
    for (const item of hero.trust) {
      const li = element("li");
      li.append(icon(item.icon), element("span", "", item.text));
      $(".trust").append(li);
    }
  }

  function renderServices() {
    const select = $("#service");
    select.add(new Option(quote.selectService, ""));
    $("#place").add(new Option(quote.selectPlace, ""));
    quote.places.forEach(place => $("#place").add(new Option(place, place)));

    for (const item of config.services) {
      select.add(new Option(item.title, item.id));
      const card = element("a", "service-card");
      card.href = "#quote";
      const photo = element("div", "service-photo");
      const image = new Image(622, 411);
      image.alt = "";
      image.loading = "lazy";
      image.src = item.image;
      photo.append(image);
      const body = element("div", "service-body");
      const action = element("span", "service-action", config.serviceAction);
      action.append(icon("arrow"));
      body.append(element("h3", "", item.title), element("p", "", item.text), action);
      card.append(photo, body);
      card.addEventListener("click", () => {
        select.value = item.id;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
      $(".service-grid").append(card);
    }
  }

  function renderCompany() {
    const image = $(".benefits-photo");
    image.alt = config.benefitsAlt;
    image.src = config.benefitsImage;
    for (const item of config.benefits) {
      const li = element("li");
      li.append(icon("check"), element("h3", "", item.title), element("p", "", expand(item.text)));
      $(".benefit-list").append(li);
    }
    $("#values").setAttribute("aria-label", page.menu.values);
    for (const item of config.values) {
      const card = element("article");
      card.append(element("h2", "", item.title), element("p", "", expand(item.text)));
      $(".value-grid").append(card);
    }
  }

  function renderFaq() {
    const list = $(".faq-list");
    config.faq.forEach((item, index) => {
      const row = element("div", "faq-item");
      const heading = element("h3");
      const button = element("button", "", item.question);
      const panel = element("div", "answer");
      const inner = element("div");
      panel.id = "answer-" + index;
      inner.append(element("p", "", expand(item.answer)));
      panel.append(inner);
      button.type = "button";
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", panel.id);
      button.append(icon("down"));
      button.addEventListener("click", () => {
        const opened = panel.classList.toggle("open");
        button.setAttribute("aria-expanded", String(opened));
      });
      heading.append(button);
      row.append(heading, panel);
      list.append(row);
    });
  }

  function setupNavigation() {
    const nav = $("#navigation");
    const header = $(".header");
    const toggle = $(".toggle");
    const links = new Map();
    nav.setAttribute("aria-label", page.navigation);
    for (const [id, label] of Object.entries(page.menu)) {
      const link = element("a", "", label);
      link.href = "#" + id;
      nav.append(link);
      links.set(id, link);
    }

    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? page.closeMenu : page.openMenu);
    }
    setMenu(false);
    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      setMenu(open);
      if (open) nav.firstElementChild.focus({ preventScroll: true });
    });
    document.addEventListener("click", event => {
      if (!toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener("focusin", event => {
      if (!header.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus({ preventScroll: true });
      }
    });
    matchMedia("(min-width: 75em)").addEventListener("change", () => setMenu(false));

    const sections = $$("main section[id], footer");
    let previous;
    let scheduled = false;
    function updateLink() {
      scheduled = false;
      const threshold = header.offsetHeight + Math.min(innerHeight * .24, 200);
      let active = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) active = section.id;
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = "contact";
      if (active === previous) return;
      links.get(previous)?.removeAttribute("aria-current");
      links.get(active)?.setAttribute("aria-current", "location");
      previous = active;
    }
    window.addEventListener("scroll", () => {
      if (!scheduled) requestAnimationFrame(updateLink);
      scheduled = true;
    }, { passive: true });
    window.addEventListener("resize", updateLink);
    updateLink();
  }

  function setupDialogs() {
    const legal = $("#legal");
    $$("[data-legal]").forEach(button => {
      const data = config.legal[button.dataset.legal];
      button.textContent = data.title;
      button.setAttribute("aria-haspopup", "dialog");
      button.addEventListener("click", () => {
        $("#legal-title").textContent = data.title;
        const body = $(".legal-body");
        body.replaceChildren();
        for (const [heading, text] of data.sections) {
          body.append(element("h3", "", heading), element("p", "", expand(text)));
        }
        if (data.link) {
          const link = externalLink(data.link, data.linkText);
          link.textContent = data.linkText;
          link.className = "text-btn";
          body.append(link);
        }
        legal.showModal();
        legal.scrollTop = 0;
      });
    });
    $$("[data-close]").forEach(button => {
      if (!button.textContent) button.setAttribute("aria-label", page.close);
      button.addEventListener("click", () => button.closest("dialog").close());
    });
    $$("dialog").forEach(dialog => {
      dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        const { clientX: x, clientY: y } = event;
        if (x < left || x > right || y < top || y > bottom) dialog.close();
      });
    });
  }

  function setupQuote() {
    const form = $(".quote-form");
    const fields = $$("input, select, textarea", form);
    const dialog = $("#draft");
    const preview = $("#preview");
    const mail = $("#open-email");
    const feedback = $(".copy-feedback");
    preview.setAttribute("aria-label", quote.subject);

    function validate(field) {
      const value = field.value.trim();
      let error = "";
      if (field.required && !value) {
        error = field.tagName === "SELECT" ? quote.errors[field.name] : quote.errors.required;
      } else if (field.name === "email" && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
        error = quote.errors.email;
      } else if (field.name === "phone" && !/^\+?\d{8,15}$/.test(value.replace(/[\s().-]/g, ""))) {
        error = quote.errors.phone;
      }
      const message = $("#" + field.id + "-error");
      message.textContent = error;
      message.hidden = !error;
      if (error) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", message.id);
      } else if (field.hasAttribute("aria-invalid")) {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
      return !error;
    }

    for (const field of fields) {
      const message = element("small", "error");
      message.id = field.id + "-error";
      message.hidden = true;
      field.after(message);
      const event = field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(event, () => {
        if (field.hasAttribute("aria-invalid")) validate(field);
      });
    }

    form.addEventListener("submit", event => {
      event.preventDefault();
      const invalid = fields.filter(field => !validate(field));
      if (invalid.length) {
        invalid[0].focus();
        return;
      }

      // Η υπηρεσία δίνεται με τον τίτλο της και όχι με τον εσωτερικό κωδικό.
      const data = Object.fromEntries(new FormData(form));
      data.service = $("#service").selectedOptions[0].textContent;
      const subject = quote.subject + " – " + data.service;
      const lines = [quote.greeting, ""];
      for (const [key, value] of Object.entries(data)) {
        if (value.trim()) lines.push(quote[key] + ": " + value.trim());
      }
      const body = lines.join("\r\n");

      /*
       * Μελλοντική προαιρετική σύνδεση (αντικαθιστά το παρακάτω mailto).
       * Formspree: κάντε async τον χειριστή submit και στείλτε με fetch
       * στο δημόσιο endpoint της φόρμας POST, body: new FormData(form),
       * headers: { Accept: "application/json" }. Ελέγξτε το response.ok.
       * EmailJS: φορτώστε το επίσημο browser SDK και αντιστοιχίστε το data
       * στο πρότυπο με emailjs.send(serviceId, templateId, data, { publicKey }).
       * Εμφανίστε επιτυχία μόνο μετά από θετική απάντηση. Σε αποτυχία
       * κρατήστε τα πεδία και δώστε δυνατότητα νέας προσπάθειας.
       * Ρυθμίστε επιτρεπόμενα domains, προστασία από κατάχρηση και ενημέρωση
       * απορρήτου πριν ενεργοποιήσετε πάροχο. Καμία ιδιωτική τιμή στον browser.
       */
      preview.value = body;
      mail.href = "mailto:" + company.email + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
      feedback.textContent = "";
      dialog.showModal();
      dialog.scrollTop = 0;
      preview.scrollTop = 0;
    });

    $("#copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(preview.value);
        feedback.textContent = quote.copied;
      } catch {
        preview.focus();
        preview.select();
        feedback.textContent = quote.manual;
      }
    });
    dialog.addEventListener("close", () => {
      preview.value = "";
      mail.removeAttribute("href");
    });
  }

  renderCommon();
  renderHero();
  renderServices();
  renderCompany();
  renderFaq();
  setupNavigation();
  setupDialogs();
  setupQuote();
})();
