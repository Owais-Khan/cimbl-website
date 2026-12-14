// Shared by every page. Each part runs only if its elements are on the page.
{
  const D = window.CIMBL || {};
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const people = D.people || [], alumni = D.alumni || [], pubs = D.pubs || [], news = D.news || [], gallery = D.gallery || [];
  const set = (sel, v) => { const el = $(sel); if (el) el.textContent = v; };

  const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join("");
  const pic = (p, alt) => p.photo
    ? `<img src="${esc(p.photo)}" alt="${alt ? esc(p.name) : ""}" width="560" height="560" loading="lazy">`
    : `<div class="mono" aria-hidden="true">${esc(initials(p.name))}</div>`;

  // Home: figures counted from the data so they stay current
  if (pubs.length) {
    set("#s-pubs", pubs.filter(p => p.k === "j").length);
    set("#s-pat", pubs.filter(p => p.k === "p").length);
    set("#s-hqp", new Set([...people, ...alumni].map(p => p.name)).size);
  }

  // Home: latest news
  const latest = $("#latest");
  if (latest) latest.innerHTML = news.slice(0, 5).map(n => `<li><time>${esc(n.d)}</time><p>${esc(n.t)}</p></li>`).join("");

  // Home: four recent landscape photos
  const strip = $("#strip");
  if (strip) strip.innerHTML = gallery.filter(g => !g.p).slice(0, 4).map(g =>
    `<figure><img src="${esc(g.src)}" alt="" loading="lazy"><figcaption>${esc(g.cap)}</figcaption></figure>`
  ).join("");

  // People
  const peopleEl = $("#people");
  if (peopleEl) peopleEl.innerHTML = people.map(p =>
    `<article class="person">${pic(p, true)}<h3>${esc(p.name)}</h3><div class="r">${esc(p.role)}</div></article>`
  ).join("");
  // Alumni, filterable by degree level. "MASc; BASc" counts as both master's and bachelor's.
  const alumniEl = $("#alumni tbody"), alchips = $("#alchips");
  if (alumniEl) {
    const levels = [["all", "All"], ["phd", "PhD"], ["m", "Master's"], ["b", "Bachelor's"]];
    const has = (p, lv) => lv === "all" ||
      (lv === "phd" && /\bPhD\b/.test(p.deg)) ||
      (lv === "m" && /\bM(ASc|Eng|Sc|A)\b/.test(p.deg)) ||
      (lv === "b" && /\bB(ASc|Eng|Sc|A)\b/.test(p.deg));
    let level = "all";
    const drawAlumni = () => {
      alumniEl.innerHTML = alumni.filter(p => has(p, level)).map(p =>
        `<tr><td class="nm">${esc(p.name)}</td><td>${esc(p.deg)}</td><td>${esc(p.yrs)}</td><td>${esc(p.now)}</td></tr>`
      ).join("");
    };
    if (alchips) {
      alchips.innerHTML = levels.map(([k, label]) =>
        `<button type="button" class="chip" data-k="${k}" aria-pressed="${k === level}">${label}<small>${alumni.filter(p => has(p, k)).length}</small></button>`
      ).join("");
      alchips.addEventListener("click", e => {
        const b = e.target.closest(".chip");
        if (!b) return;
        level = b.dataset.k;
        alchips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
        drawAlumni();
      });
    }
    drawAlumni();
  }

  // Publications
  const publist = $("#publist");
  if (publist) {
    const kinds = [["all", "All"], ["j", "Journal articles"], ["r", "Under review"], ["c", "Conference"], ["p", "Patents"]]
      .filter(([k]) => k === "all" || pubs.some(p => p.k === k)); // hide empty types
    const order = { j: 0, r: 1, c: 2, p: 3 };
    let kind = "all", q = "";

    const authors = a => {
      let L = a.split(/,\s*/), tail = "";
      const n = L.length;
      if (n > 12) {
        const i = L.findIndex(x => x.trim() === "MO. Khan");
        L = [...L.slice(0, 3), "…", ...(i > 2 && i < n - 1 ? [L[i], "…"] : []), L[n - 1]];
        tail = ` (${n} authors)`;
      }
      return L.map(x => {
        x = x.trim();
        if (x === "MO. Khan") return `<b>${esc(x)}</b>`;
        if (x.endsWith("*")) return `<u>${esc(x.slice(0, -1))}</u>`;
        return esc(x);
      }).join(", ") + esc(tail);
    };
    const tagOf = p => p.k === "r" ? (p.d || "Under review") : p.k === "c" ? (p.d === "Submitted" ? "Conference, submitted" : "Conference") : p.k === "p" ? "Patent" : "";
    const venue = p => {
      const tag = tagOf(p);
      const det = p.k === "j" || p.k === "p" ? (p.d ? `, ${esc(p.d)}` : "") : "";
      return `<i>${esc(p.v)}</i>${det}${tag ? `<span class="tag">${esc(tag)}</span>` : ""}`;
    };

    const chips = $("#chips");
    chips.innerHTML = kinds.map(([k, label]) => {
      const n = k === "all" ? pubs.length : pubs.filter(p => p.k === k).length;
      return `<button type="button" class="chip" id="chip-${k}" data-k="${k}" aria-pressed="${k === kind}">${label}<small>${n}</small></button>`;
    }).join("");

    const drawPubs = () => {
      const words = q.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = pubs.filter(p =>
        (kind === "all" || p.k === kind) &&
        words.every(w => `${p.t} ${p.a} ${p.v} ${p.y}`.toLowerCase().replace(/\*/g, "").includes(w))
      ).sort((a, b) => b.y - a.y || order[a.k] - order[b.k]);
      const years = [...new Set(hits.map(p => p.y))].sort((a, b) => b - a);
      publist.innerHTML = hits.length
        ? years.map(y => `<div class="year"><h2>${esc(y)}</h2><div>${
            hits.filter(p => p.y === y).map(p =>
              `<div class="pub"><div class="t">${esc(p.t)}</div><div class="a">${authors(p.a)}</div><div class="v">${venue(p)}</div></div>`
            ).join("")}</div></div>`).join("")
        : `<p class="empty">No publications match “${esc(q)}”.</p>`;
      set("#count", hits.length === pubs.length ? `${pubs.length} entries` : `${hits.length} of ${pubs.length} entries`);
    };

    chips.addEventListener("click", e => {
      const b = e.target.closest(".chip");
      if (!b) return;
      kind = b.dataset.k;
      chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
      drawPubs();
    });
    $("#q").addEventListener("input", e => { q = e.target.value.trim(); drawPubs(); });
    drawPubs();
  }

  // Lab life: photos grouped by year, a button per year, and a photo viewer.
  // The year comes from y in data.js, or else from the file name (img/gallery/2024-...).
  const gal = $("#gallery");
  if (gal) {
    const yearOf = g => String(g.y || (g.src.match(/(\d{4})[^/]*$/) || [])[1] || "Undated");
    const years = [...new Set(gallery.map(yearOf))].sort((a, b) => b.localeCompare(a));
    const yearsEl = $("#years");
    let year = years.includes(location.hash.slice(1)) ? location.hash.slice(1) : "all";
    let shown = [];

    const fig = (g, i) =>
      `<figure class="${g.p ? "p" : ""}"><a href="${esc(g.src)}" data-i="${i}" aria-label="View larger: ${esc(g.cap)}"><img src="${esc(g.src)}" alt="" loading="${i < 6 ? "eager" : "lazy"}"></a><figcaption>${esc(g.cap)}</figcaption></figure>`;
    const drawGallery = () => {
      shown = [];
      gal.innerHTML = years.filter(y => year === "all" || y === year).map(y => {
        const items = gallery.filter(g => yearOf(g) === y);
        const html = items.map(g => fig(g, shown.push(g) - 1)).join("");
        return `<section class="gyear"><h2>${esc(y)} <small>${items.length} photo${items.length === 1 ? "" : "s"}</small></h2><div class="gallery">${html}</div></section>`;
      }).join("");
      if (yearsEl) yearsEl.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.k === year));
    };
    if (yearsEl) {
      yearsEl.innerHTML = [["all", "All years", gallery.length], ...years.map(y => [y, y, gallery.filter(g => yearOf(g) === y).length])]
        .map(([k, label, n]) => `<button type="button" class="chip" data-k="${esc(k)}" aria-pressed="false">${esc(label)}<small>${n}</small></button>`).join("");
      yearsEl.addEventListener("click", e => {
        const b = e.target.closest(".chip");
        if (!b) return;
        year = b.dataset.k;
        try { history.replaceState(null, "", year === "all" ? location.pathname : "#" + year); } catch (err) {}
        drawGallery();
      });
    }
    drawGallery();

    const lb = $("#lb");
    if (lb && lb.showModal) {
      let cur = 0, opener = null;
      const show = i => {
        cur = (i + shown.length) % shown.length;
        $("#lb-img").src = shown[cur].src;
        set("#lb-cap", `${shown[cur].cap} (${cur + 1} of ${shown.length})`);
      };
      gal.addEventListener("click", e => {
        const a = e.target.closest("a[data-i]");
        if (!a) return;
        e.preventDefault();
        opener = a;
        show(+a.dataset.i);
        lb.showModal();
      });
      $("#lb-p").addEventListener("click", () => show(cur - 1));
      $("#lb-n").addEventListener("click", () => show(cur + 1));
      $("#lb-x").addEventListener("click", () => lb.close());
      lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
      lb.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
      });
      lb.addEventListener("close", () => { if (opener) opener.focus(); });
    }
  }

  // Research video: plays only while visible, never under reduced motion
  const vid = $("#flowvid");
  if (vid) {
    if (reduce) { vid.controls = true; }
    else if ("IntersectionObserver" in window) {
      const vidObserver = new IntersectionObserver(es => {
        for (const e of es) {
          if (e.isIntersecting) { vid.preload = "auto"; vid.play().catch(() => { vid.controls = true; }); }
          else vid.pause();
        }
      }, { threshold: 0.25 });
      vidObserver.observe(vid);
    }
  }

  // On narrow screens the menu scrolls sideways: bring the current page's link into view
  const nav = $(".top nav"), here = $(".top nav [aria-current=page]");
  if (nav && here && nav.scrollWidth > nav.clientWidth) {
    nav.scrollLeft += here.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - here.offsetWidth) / 2;
  }

  set("#yr", new Date().getFullYear());
}
