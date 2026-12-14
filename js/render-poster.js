/**
 * Hydrates single-page posters and the gallery index page from window.POSTER_DATA
 * (defined in ../poster-data.js). Safe DOM updates with zero innerHTML on data strings.
 */
(function () {
  var data = window.POSTER_DATA;
  if (!data) return;

  function setText(selector, value, root) {
    if (value === undefined || value === null) return;
    var el = (root || document).querySelector(selector);
    if (el) el.textContent = value;
  }

  function setLines(el, lines) {
    if (!el || !Array.isArray(lines)) return;
    el.textContent = "";
    lines.forEach(function (line, idx) {
      if (idx > 0) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(line));
    });
  }

  function buildPhoneSvg() {
    var span = document.createElement("span");
    span.className = "tel-icon";
    span.setAttribute("aria-hidden", "true");
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("focusable", "false");
    var path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"
    );
    svg.appendChild(path);
    span.appendChild(svg);
    return span;
  }

  // 1. Gallery Hub Page (index.html)
  if (document.querySelector(".themes-stack") && data.hub) {
    setText(".hub-eyebrow", data.hub.dateBanner);
    setText(".hub-header h1", data.hub.title);
    setText(".hub-header .sub", data.hub.subtitle);
    return;
  }

  var lang = document.documentElement.lang === "mr" ? "mr" : "en";

  // 2. Traditional Lagnapatrika Posters (Theme 7 & Themes 12–15)
  var patrikaCanvas = document.querySelector(".poster-canvas.theme-marathi-patrika");
  if (patrikaCanvas && data.patrika && data.patrika[lang]) {
    var p = data.patrika[lang];

    var banner = document.querySelector(".patrika-banner-badge");
    if (banner && Array.isArray(p.bannerLines)) {
      banner.textContent = "";
      p.bannerLines.forEach(function (line) {
        var span = document.createElement("span");
        span.textContent = line;
        banner.appendChild(span);
      });
    }

    setText(".patrika-shloka", p.shloka);
    setLines(document.querySelector(".patrika-krupa"), p.invocationLines);

    var persons = document.querySelectorAll(".patrika-person");
    if (persons[0]) {
      setText(".patrika-hon", p.groomPrefix, persons[0]);
      setText(".patrika-person-name", p.groomName, persons[0]);
      setText(".patrika-parents-line", p.groomParentsLine, persons[0]);
    }
    setText(".patrika-conjunction", p.conjunction);
    if (persons[1]) {
      setText(".patrika-hon", p.bridePrefix, persons[1]);
      setText(".patrika-person-name", p.brideName, persons[1]);
      setText(".patrika-parents-line", p.brideParentsLine, persons[1]);
    }

    setText(".patrika-wedding-heading", p.weddingHeading);

    var muhurat = document.querySelector(".patrika-muhurat");
    if (muhurat) {
      muhurat.textContent = "";
      if (lang === "mr" && Array.isArray(p.muhuratBoldLines)) {
        p.muhuratBoldLines.forEach(function (line, idx) {
          if (idx > 0) muhurat.appendChild(document.createElement("br"));
          var strong = document.createElement("strong");
          strong.textContent = line;
          muhurat.appendChild(strong);
        });
        if (p.muhuratTailAfterLine2) {
          muhurat.appendChild(document.createTextNode(p.muhuratTailAfterLine2));
        }
        (p.muhuratBodyLines || []).forEach(function (line) {
          muhurat.appendChild(document.createElement("br"));
          muhurat.appendChild(document.createTextNode(line));
        });
      } else if (Array.isArray(p.muhuratLines)) {
        setLines(muhurat, p.muhuratLines);
      }
    }

    var hostsWrap = document.querySelector(".patrika-hosts");
    if (hostsWrap) {
      hostsWrap.textContent = "";
      var hTag = document.createElement("p");
      hTag.className = "patrika-section-tag";
      hTag.textContent = p.hostsHeading;
      hostsWrap.appendChild(hTag);

      (p.contacts || []).forEach(function (c) {
        var item = document.createElement("p");
        item.className = "patrika-host-item";
        var prefix = lang === "mr" ? " · मो. " : " · ";
        item.appendChild(document.createTextNode(c.name + prefix));
        var tel = document.createElement("span");
        tel.className = "patrika-tel";
        tel.textContent = c.phone;
        item.appendChild(tel);
        hostsWrap.appendChild(item);
      });

      if (p.familyHighlight) {
        var fam = document.createElement("p");
        fam.className = "patrika-family-highlight";
        fam.textContent = p.familyHighlight;
        hostsWrap.appendChild(fam);
      }
    }

    setText(".patrika-prewedding .patrika-section-tag", p.preWeddingHeading);
    setLines(document.querySelector(".patrika-prewedding-line"), p.preWeddingLines);

    setText(".patrika-venue-label", p.venueLabel);
    setText(".patrika-venue-name", p.venueName);
    setLines(document.querySelector(".patrika-venue-loc"), p.venueAddressLines);
    return;
  }

  // 3. Modern Grid Posters (Original + Themes 1–6 + Themes 8–11)
  var d = data[lang];
  if (!d) return;

  setText(".shloka-line", d.shloka);
  setText(".title-eyebrow", d.titleEyebrow);
  setText(".title-script", d.titleScript);
  setText(".title-sub", d.titleSub);

  var blocks = document.querySelectorAll(".couple-block .person-block");
  if (blocks[0]) {
    setText(".person-name", d.groomName, blocks[0]);
    setText(".person-parents", d.groomParents, blocks[0]);
  }
  setText(".couple-and", d.coupleJoiner);
  if (blocks[1]) {
    setText(".person-name", d.brideName, blocks[1]);
    setText(".person-parents", d.brideParents, blocks[1]);
  }

  setText(".itinerary-heading", d.itineraryHeading);

  var grid = document.querySelector(".events-grid");
  if (grid && Array.isArray(d.events)) {
    grid.textContent = "";
    grid.setAttribute("data-count", String(d.events.length));
    d.events.forEach(function (ev) {
      var tile = document.createElement("article");
      tile.className = ev.highlight ? "event-tile highlight" : "event-tile";

      var dateEl = document.createElement("span");
      dateEl.className = "event-date";
      dateEl.textContent = ev.date;
      tile.appendChild(dateEl);

      var titleEl = document.createElement("h3");
      titleEl.className = "event-title";
      if (lang === "mr") titleEl.setAttribute("lang", "sa");
      titleEl.textContent = ev.title;
      tile.appendChild(titleEl);

      var timeEl = document.createElement("span");
      timeEl.className = "event-time";
      timeEl.textContent = ev.time;
      tile.appendChild(timeEl);

      var venueEl = document.createElement("p");
      venueEl.className = "event-venue";
      venueEl.textContent = ev.venue;
      tile.appendChild(venueEl);

      var addrEl = document.createElement("p");
      addrEl.className = "event-address";
      addrEl.textContent = ev.address;
      tile.appendChild(addrEl);

      grid.appendChild(tile);
    });
  }

  setText(".blessing-line", d.blessing);
  setText(".contacts-heading", d.contactsHeading);

  var cRow = document.querySelector(".contacts-row");
  if (cRow && Array.isArray(d.contacts)) {
    cRow.textContent = "";
    d.contacts.forEach(function (c) {
      var item = document.createElement("div");
      item.className = "contact-item";

      var person = document.createElement("span");
      person.className = "contact-person";
      person.textContent = c.name;
      item.appendChild(person);

      var phoneSpan = document.createElement("span");
      phoneSpan.className = "contact-phone";
      phoneSpan.appendChild(buildPhoneSvg());
      phoneSpan.appendChild(document.createTextNode(" " + c.phone));
      item.appendChild(phoneSpan);

      cRow.appendChild(item);
    });
  }

  setText(".hashtag-line", d.hashtag);
})();
