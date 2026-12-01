/* Hauled Out haldus.
   Paatide andmed on failis boats.json ja pildid kaustas images/boats/ samas GitHubi hoidlas, kus on leht.
   Salvestamine teeb hoidlasse ühe uue versiooni (commit). GitHub Pages avaldab selle umbes minutiga. */
(function () {
  "use strict";

  const STORE_KEY = "ho-admin";
  const SITE = "../";                  // lehe juur halduse kausta suhtes
  const MAX_FULL = 1600, MAX_THUMB = 720;
  const MAX_PHOTOS = 24;
  const LANGS = ["et", "fi", "sv", "en"];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  let session = null;       // { repo, branch, token, demo }
  let boats = [];
  let demoData = null;
  let editing = null;       // { id, isNew, example, added, photos: [], removed: [], processing }
  let dirty = false;
  const previews = new Map(); // tee -> data-URL, et värsked pildid paistaks enne lehe uuenemist

  /* ---------- Väikesed abilised ---------- */
  function make(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function money(v, cur) {
    try { return new Intl.NumberFormat("et-EE", { style: "currency", currency: cur || "EUR", maximumFractionDigits: 0 }).format(v); }
    catch (e) { return v + " " + (cur || "EUR"); }
  }
  const STATUS = { "for-sale": "Müügis", reserved: "Broneeritud", sold: "Müüdud", draft: "Peidetud" };

  function b64FromText(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function textFromB64(b64) {
    const bin = atob(String(b64).replace(/\s/g, ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function normalizeData(j) {
    const list = Array.isArray(j) ? j : (j && Array.isArray(j.boats) ? j.boats : []);
    return { boats: list };
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 5000);
  }
  function busy(btn, label) { btn.dataset.idle = btn.textContent; btn.textContent = label; btn.disabled = true; }
  function idle(btn) { if (btn.dataset.idle) btn.textContent = btn.dataset.idle; btn.disabled = false; }

  function twoStep(btn, confirmLabel, action) {
    if (btn.dataset.armed === "1") { disarm(btn); action(); return; }
    btn.dataset.armed = "1";
    btn.dataset.label = btn.textContent;
    btn.textContent = confirmLabel;
    btn.classList.add("is-armed");
    clearTimeout(btn._t);
    btn._t = setTimeout(() => disarm(btn), 5000);
  }
  function disarm(btn) {
    if (btn.dataset.armed !== "1") return;
    btn.dataset.armed = "";
    btn.textContent = btn.dataset.label;
    btn.classList.remove("is-armed");
    clearTimeout(btn._t);
  }

  /* ---------- Seadmes meeles hoidmine ---------- */
  function readSaved() {
    for (const store of ["localStorage", "sessionStorage"]) {
      try { const v = window[store].getItem(STORE_KEY); if (v) return JSON.parse(v); } catch (e) { /* pole saadaval */ }
    }
    return null;
  }
  function writeSaved(remember) {
    const data = JSON.stringify({ repo: session.repo, branch: session.branch, token: session.token });
    try { (remember ? localStorage : sessionStorage).setItem(STORE_KEY, data); } catch (e) { /* pole saadaval */ }
    try { (remember ? sessionStorage : localStorage).removeItem(STORE_KEY); } catch (e) { /* pole saadaval */ }
  }
  function clearSaved() {
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* pole saadaval */ }
    try { sessionStorage.removeItem(STORE_KEY); } catch (e) { /* pole saadaval */ }
  }

  /* ---------- GitHub ---------- */
  function repoPath() { return session.repo.split("/").map(encodeURIComponent).join("/"); }
  function branchPath() { return session.branch.split("/").map(encodeURIComponent).join("/"); }

  async function gh(path, opts) {
    opts = opts || {};
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + session.token,
      "X-GitHub-Api-Version": "2022-11-28"
    };
    if (opts.body) headers["Content-Type"] = "application/json";
    let r;
    try {
      r = await fetch("https://api.github.com/repos/" + repoPath() + path, {
        method: opts.method || "GET", headers, body: opts.body, cache: "no-store"
      });
    } catch (e) {
      const err = new Error("network"); err.status = 0; throw err;
    }
    if (!r.ok) {
      const err = new Error("HTTP " + r.status);
      err.status = r.status;
      try { err.detail = (await r.json()).message; } catch (x) { /* tühi vastus */ }
      throw err;
    }
    return r.status === 204 ? null : r.json();
  }
  const post = (obj) => ({ method: "POST", body: JSON.stringify(obj) });

  async function readBoatsAt(ref) {
    try {
      const f = await gh("/contents/boats.json?ref=" + encodeURIComponent(ref));
      return normalizeData(JSON.parse(textFromB64(f.content || "")));
    } catch (e) {
      if (e.status === 404) return { boats: [] };
      throw e;
    }
  }

  function errText(e) {
    if (!e || e.status === 0) return "GitHubiga ei saanud ühendust. Kontrolli internetiühendust ja proovi uuesti.";
    if (e.status === 401) return "Ligipääsuvõti ei kehti või on aegunud. Tee GitHubis uus võti ja logi uuesti sisse.";
    if (e.status === 403) {
      if (e.detail && /rate limit/i.test(e.detail)) return "GitHub piiras päringuid. Oota paar minutit ja proovi uuesti.";
      return "Võtmel pole õigust sellesse hoidlasse kirjutada. Anna võtmele GitHubis õigus Contents: Read and write.";
    }
    if (e.status === 404) return "Hoidlat või haru ei leitud. Kontrolli hoidla nime ja haru ning seda, et võti on sellele hoidlale antud.";
    if (e.status === 409 || e.status === 422) return "Hoidlas muutus vahepeal midagi. Proovi uuesti salvestada.";
    if (e.status === "data") return e.message;
    return "Midagi läks valesti (viga " + e.status + "). Proovi uuesti.";
  }

  /* Muudab boats.json-i ja laeb pildid üles ühe versioonina.
     mutate(data) saab hoidla värskeima sisu ja tagastab uue sisu. */
  async function persist(mutate, message, uploads, deletes, onProgress) {
    if (session.demo) {
      demoData = mutate(clone(demoData));
      return clone(demoData);
    }
    for (let attempt = 0; attempt < 2; attempt++) {
      const ref = await gh("/git/ref/heads/" + branchPath());
      const head = ref.object.sha;
      const current = await readBoatsAt(head);
      const next = mutate(current);
      const commit = await gh("/git/commits/" + head);
      const tree = [];
      for (let i = 0; i < uploads.length; i++) {
        if (onProgress) onProgress(i + 1, uploads.length);
        const blob = await gh("/git/blobs", post({ content: uploads[i].base64, encoding: "base64" }));
        tree.push({ path: uploads[i].path, mode: "100644", type: "blob", sha: blob.sha });
      }
      const json = await gh("/git/blobs", post({ content: b64FromText(JSON.stringify(next, null, 2) + "\n"), encoding: "base64" }));
      tree.push({ path: "boats.json", mode: "100644", type: "blob", sha: json.sha });
      const withDeletes = tree.concat(deletes.map((p) => ({ path: p, mode: "100644", type: "blob", sha: null })));
      let newTree;
      try {
        newTree = await gh("/git/trees", post({ base_tree: commit.tree.sha, tree: withDeletes }));
      } catch (e) {
        if (e.status !== 422 || !deletes.length) throw e;
        newTree = await gh("/git/trees", post({ base_tree: commit.tree.sha, tree }));   // vanad pildid jäävad alles, see ei sega
      }
      const newCommit = await gh("/git/commits", post({ message, tree: newTree.sha, parents: [head] }));
      try {
        await gh("/git/refs/heads/" + branchPath(), { method: "PATCH", body: JSON.stringify({ sha: newCommit.sha, force: false }) });
        return next;
      } catch (e) {
        if ((e.status === 422 || e.status === 409) && attempt === 0) continue;
        throw e;
      }
    }
    throw Object.assign(new Error("retry"), { status: 409 });
  }

  /* ---------- Pildid ---------- */
  function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = () => reject(fr.error);
      fr.readAsDataURL(blob);
    });
  }
  async function decode(file) {
    if (window.createImageBitmap) {
      try { return await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) { /* proovi allpool */ }
    }
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  }
  async function toJpeg(src, max, quality) {
    const sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
    if (!sw || !sh) throw new Error("empty image");
    const s = Math.min(1, max / Math.max(sw, sh));
    const w = Math.max(1, Math.round(sw * s)), h = Math.max(1, Math.round(sh * s));
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(src, 0, 0, w, h);
    const blob = await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), "image/jpeg", quality));
    const dataUrl = await blobToDataURL(blob);
    return { dataUrl, base64: dataUrl.slice(dataUrl.indexOf(",") + 1), w, h };
  }
  async function processPhoto(file) {
    const src = await decode(file);
    try {
      const full = await toJpeg(src, MAX_FULL, 0.82);
      const thumb = await toJpeg(src, MAX_THUMB, 0.78);
      return { _new: true, _full: full.dataUrl, _thumb: thumb.dataUrl, _fullB64: full.base64, _thumbB64: thumb.base64, w: full.w, h: full.h };
    } finally {
      if (src.close) src.close();
    }
  }
  function photoSrc(p, thumb) {
    if (p._new) return thumb ? p._thumb : p._full;
    const path = thumb ? (p.thumb || p.src) : (p.src || p.thumb);
    return previews.get(path) || (SITE + path);
  }

  /* ---------- Vaated ---------- */
  function show(view) {
    ["viewLogin", "viewList", "viewEdit"].forEach((v) => { $("#" + v).hidden = v !== view; });
    window.scrollTo(0, 0);
  }

  function enterApp() {
    $("#logoutBtn").hidden = false;
    $("#modeTag").hidden = !session.demo;
    renderList();
    show("viewList");
  }

  async function loadList() {
    if (session.demo) {
      if (!demoData) demoData = await fetchDemo();
      boats = clone(demoData).boats;
    } else {
      boats = (await readBoatsAt(session.branch)).boats;
    }
  }
  async function fetchDemo() {
    for (const u of [SITE + "boats.json", "boats.json"]) {
      try {
        const r = await fetch(u, { cache: "no-cache" });
        if (r.ok) return normalizeData(await r.json());
      } catch (e) { /* proovi järgmist */ }
    }
    return { boats: [] };
  }

  function renderList() {
    const ul = $("#boatList");
    ul.replaceChildren();
    const sorted = boats.slice().sort((a, b) => String(b.added || "").localeCompare(String(a.added || "")));
    const forSale = boats.filter((b) => b.status === "for-sale" || !b.status).length;
    $("#listCount").textContent = boats.length ? boats.length + " paati, neist " + forSale + " müügis" : "";
    sorted.forEach((b) => {
      const li = make("li");
      const btn = make("button", "a-row-btn");
      btn.type = "button";
      btn.addEventListener("click", () => openEditor(b.id));
      const th = make("span", "a-thumb");
      const cover = (b.photos || [])[0];
      if (cover) { const img = make("img"); img.src = photoSrc(cover, true); img.alt = ""; img.loading = "lazy"; th.appendChild(img); }
      else th.textContent = "Pilti pole";
      btn.appendChild(th);
      const text = make("span", "a-row-text");
      text.appendChild(make("strong", null, [b.model, b.year].filter(Boolean).join(", ")));
      text.appendChild(make("span", null, [b.price != null ? money(b.price, b.currency) : null, b.place || null].filter(Boolean).join(" · ")));
      btn.appendChild(text);
      const side = make("span", "a-row-side");
      const st = b.status || "for-sale";
      side.appendChild(make("span", "a-chip a-chip-" + st, STATUS[st] || st));
      if (b.example) side.appendChild(make("span", "a-chip a-chip-example", "Näidis"));
      side.appendChild(make("span", "a-edit-link", "Muuda →"));
      btn.appendChild(side);
      li.appendChild(btn);
      ul.appendChild(li);
    });
    $("#listEmpty").hidden = boats.length > 0;
    const ex = boats.filter((b) => b.example).length;
    $("#exampleNotice").hidden = ex === 0;
    $("#exampleText").textContent = "Nimekirjas on " + ex + " näidispaati. Kustuta need, kui hakkad päris paate lisama.";
  }

  /* ---------- Muutmise vorm ---------- */
  const FIELDS = {
    type: "fType", model: "fModel", price: "fPrice", currency: "fCurrency", place: "fPlace", condition: "fCondition",
    year: "fYear", length: "fLength", beam: "fBeam", draft: "fDraft", weight: "fWeight", hull: "fHull",
    engine: "fEngine", power: "fPower", hours: "fHours", fuel: "fFuel", berths: "fBerths"
  };
  const LABELS = {
    price: "Hind", year: "Aasta", length: "Pikkus", beam: "Laius", draft: "Süvis", weight: "Kaal",
    power: "Võimsus", hours: "Mootoritunnid", berths: "Magamiskohti"
  };
  const NUMERIC = ["price", "year", "length", "beam", "draft", "weight", "power", "hours", "berths"];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function numText(v) { return v == null || v === "" ? "" : String(v).replace(".", ","); }

  function openEditor(id) {
    const b = id ? boats.find((x) => x.id === id) : null;
    editing = {
      id: b ? b.id : null,
      isNew: !b,
      example: !!(b && b.example),
      added: b ? b.added : null,
      photos: b ? clone(b.photos || []) : [],
      removed: [],
      processing: false
    };
    const v = b || { type: "sail", currency: "EUR", condition: "ready", status: "for-sale" };
    Object.keys(FIELDS).forEach((k) => {
      const el = $("#" + FIELDS[k]);
      const val = v[k];
      el.value = NUMERIC.includes(k) ? numText(val) : (val == null ? "" : String(val));
      if (el.tagName === "SELECT" && el.selectedIndex < 0) el.selectedIndex = 0;
      el.removeAttribute("aria-invalid");
    });
    $("#fTrailer").value = typeof v.trailer === "boolean" ? (v.trailer ? "yes" : "no") : "";
    const st = $('input[name="status"][value="' + (v.status || "for-sale") + '"]') || $('input[name="status"][value="for-sale"]');
    st.checked = true;
    LANGS.forEach((l) => {
      $("#sum" + cap(l)).value = (v.summary && v.summary[l]) || "";
      $("#desc" + cap(l)).value = (v.description && v.description[l]) || "";
    });
    $("#fEquipment").value = Array.isArray(v.equipment) ? v.equipment.join("\n") : "";
    $("#editTitle").textContent = b ? b.model : "Uus paat";
    $("#deleteBtn").hidden = !b;
    $("#editExample").hidden = !editing.example;
    $("#saveError").hidden = true;
    $("#saveProgress").hidden = true;
    $("#photoStatus").textContent = "";
    $$(".a-savebar button, #backBtn").forEach(disarm);
    setLangTab("et");
    updateDots();
    renderPhotos();
    dirty = false;
    show("viewEdit");
  }

  function renderPhotos() {
    const grid = $("#photoGrid");
    grid.replaceChildren();
    const n = editing.photos.length;
    editing.photos.forEach((p, i) => {
      const item = make("div", "a-photo");
      const img = make("img");
      img.src = photoSrc(p, true);
      img.alt = "Pilt " + (i + 1);
      item.appendChild(img);
      if (i === 0) item.appendChild(make("span", "a-cover", "Kaanepilt"));
      const bar = make("div", "a-photo-bar");
      const left = make("button", null, "←");
      left.type = "button"; left.setAttribute("aria-label", "Liiguta pilt " + (i + 1) + " ettepoole"); left.disabled = i === 0;
      left.addEventListener("click", () => movePhoto(i, -1));
      const right = make("button", null, "→");
      right.type = "button"; right.setAttribute("aria-label", "Liiguta pilt " + (i + 1) + " tahapoole"); right.disabled = i === n - 1;
      right.addEventListener("click", () => movePhoto(i, 1));
      const del = make("button", "a-x", "✕");
      del.type = "button"; del.setAttribute("aria-label", "Eemalda pilt " + (i + 1));
      del.addEventListener("click", () => removePhoto(i));
      bar.appendChild(left); bar.appendChild(right); bar.appendChild(del);
      item.appendChild(bar);
      grid.appendChild(item);
    });
  }
  function movePhoto(i, d) {
    const j = i + d;
    if (j < 0 || j >= editing.photos.length) return;
    const list = editing.photos;
    [list[i], list[j]] = [list[j], list[i]];
    dirty = true;
    renderPhotos();
  }
  function removePhoto(i) {
    const [p] = editing.photos.splice(i, 1);
    if (p && !p._new) {
      if (p.src) editing.removed.push(p.src);
      if (p.thumb && p.thumb !== p.src) editing.removed.push(p.thumb);
    }
    dirty = true;
    renderPhotos();
  }
  async function addPhotos(files) {
    const room = MAX_PHOTOS - editing.photos.length;
    if (room <= 0) { $("#photoStatus").textContent = "Ühel paadil võib olla kuni " + MAX_PHOTOS + " pilti."; return; }
    const list = files.slice(0, room);
    editing.processing = true;
    let ok = 0, bad = 0;
    for (let i = 0; i < list.length; i++) {
      $("#photoStatus").textContent = "Töötlen pilte: " + (i + 1) + "/" + list.length;
      try {
        editing.photos.push(await processPhoto(list[i]));
        ok++;
        renderPhotos();
      } catch (e) { bad++; }
    }
    editing.processing = false;
    if (ok) dirty = true;
    let msg = ok ? ok + " pilti lisatud." : "";
    if (bad) msg += (msg ? " " : "") + bad + " pilti ei õnnestunud avada. Proovi JPG või PNG faili.";
    if (files.length > list.length) msg += " Üle " + MAX_PHOTOS + " pildi ei saa lisada.";
    $("#photoStatus").textContent = msg;
  }

  function setLangTab(l) {
    $$(".a-langtabs [role=tab]").forEach((b) => {
      const on = b.dataset.lang === l;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    $$(".a-langpane").forEach((p) => { p.hidden = p.dataset.pane !== l; });
  }
  function updateDots() {
    $$(".a-langtabs [role=tab]").forEach((b) => {
      const l = cap(b.dataset.lang);
      const filled = $("#sum" + l).value.trim() || $("#desc" + l).value.trim();
      b.querySelector(".a-dot").hidden = !filled;
    });
  }

  function parseNum(raw) {
    const s = String(raw).trim().replace(/\s/g, "").replace(",", ".");
    if (!s) return undefined;
    const x = Number(s);
    return Number.isFinite(x) ? x : NaN;
  }
  function langObj(prefix) {
    const o = {};
    LANGS.forEach((l) => { const v = $("#" + prefix + cap(l)).value.trim(); if (v) o[l] = v; });
    return Object.keys(o).length ? o : undefined;
  }

  function readForm() {
    const b = {};
    const errors = [];
    Object.keys(FIELDS).forEach((k) => {
      const el = $("#" + FIELDS[k]);
      el.removeAttribute("aria-invalid");
      if (NUMERIC.includes(k)) {
        const n = parseNum(el.value);
        if (Number.isNaN(n) || (n !== undefined && n < 0)) { errors.push("„" + LABELS[k] + "“ peab olema number, nt 8,25."); el.setAttribute("aria-invalid", "true"); }
        else if (n !== undefined) b[k] = (k === "year" || k === "berths" || k === "hours" || k === "weight") ? Math.round(n) : n;
      } else {
        const v = el.value.trim();
        if (v) b[k] = v;
      }
    });
    b.status = ($('input[name="status"]:checked') || {}).value || "for-sale";
    const tr = $("#fTrailer").value;
    if (tr) b.trailer = tr === "yes";
    const summary = langObj("sum");
    if (summary) b.summary = summary;
    const description = langObj("desc");
    if (description) b.description = description;
    const equipment = $("#fEquipment").value.split("\n").map((x) => x.trim()).filter(Boolean);
    if (equipment.length) b.equipment = equipment;
    if (!b.model) { errors.unshift("Sisesta paadi mark ja mudel."); $("#fModel").setAttribute("aria-invalid", "true"); }
    if (b.price === undefined && !errors.some((e) => e.includes("Hind"))) { errors.push("Sisesta hind, nt 9800."); $("#fPrice").setAttribute("aria-invalid", "true"); }
    if (b.year !== undefined && (b.year < 1900 || b.year > 2100)) { errors.push("Aasta peab olema vahemikus 1900–2100."); $("#fYear").setAttribute("aria-invalid", "true"); }
    return { b, errors };
  }

  function slug(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "paat";
  }
  function makeId(model, year) {
    const base = slug(model) + (year ? "-" + year : "");
    let id;
    do { id = base + "-" + Math.random().toString(36).slice(2, 6); } while (boats.some((x) => x.id === id));
    return id;
  }
  function stripPhoto(p) {
    const o = { src: p.src };
    if (p.thumb) o.thumb = p.thumb;
    if (p.w) o.w = p.w;
    if (p.h) o.h = p.h;
    return o;
  }

  async function save() {
    const errBox = $("#saveError");
    errBox.hidden = true;
    if (editing.processing) { errBox.textContent = "Oota, pildid on veel töötlemisel."; errBox.hidden = false; return; }
    const { b, errors } = readForm();
    if (errors.length) { errBox.textContent = errors.join(" "); errBox.hidden = false; return; }

    const isNew = editing.isNew;
    b.id = isNew ? makeId(b.model, b.year) : editing.id;
    b.added = editing.added || today();
    const stamp = Date.now().toString(36);
    const uploads = [];
    const photos = [];
    editing.photos.forEach((p, i) => {
      if (p._new) {
        const base = "images/boats/" + b.id + "/" + stamp + "-" + (i + 1);
        uploads.push({ path: base + ".jpg", base64: p._fullB64 }, { path: base + "-t.jpg", base64: p._thumbB64 });
        previews.set(base + ".jpg", p._full);
        previews.set(base + "-t.jpg", p._thumb);
        photos.push({ src: base + ".jpg", thumb: base + "-t.jpg", w: p.w, h: p.h });
      } else {
        photos.push(stripPhoto(p));
      }
    });
    b.photos = photos;
    const deletes = editing.removed.slice();
    const message = (isNew ? "Lisa paat: " : "Muuda paati: ") + b.model;

    const btn = $("#saveBtn");
    const prog = $("#saveProgress");
    busy(btn, "Salvestan…");
    prog.hidden = false;
    prog.textContent = uploads.length ? "Valmistan ette…" : "Salvestan…";
    try {
      const next = await persist((data) => {
        const i = data.boats.findIndex((x) => x.id === b.id);
        if (i >= 0) data.boats[i] = b; else data.boats.unshift(b);
        return data;
      }, message, uploads, deletes, (done, total) => {
        prog.textContent = "Laen pilte üles: " + Math.ceil(done / 2) + "/" + Math.ceil(total / 2);
      });
      boats = next.boats;
      dirty = false;
      renderList();
      show("viewList");
      toast(session.demo ? "Demo: salvestatud ainult selles aknas." : "Salvestatud. Lehel paistab muudatus umbes minuti pärast.");
    } catch (e) {
      errBox.textContent = errText(e);
      errBox.hidden = false;
    } finally {
      idle(btn);
      prog.hidden = true;
    }
  }

  async function removeBoat() {
    const b = boats.find((x) => x.id === editing.id);
    if (!b) return;
    const deletes = [];
    (b.photos || []).forEach((p) => { if (p.src) deletes.push(p.src); if (p.thumb && p.thumb !== p.src) deletes.push(p.thumb); });
    const btn = $("#deleteBtn");
    busy(btn, "Kustutan…");
    try {
      const next = await persist((data) => { data.boats = data.boats.filter((x) => x.id !== b.id); return data; }, "Kustuta paat: " + b.model, [], deletes);
      boats = next.boats;
      dirty = false;
      renderList();
      show("viewList");
      toast(session.demo ? "Demo: kustutatud ainult selles aknas." : "Paat kustutatud. Lehelt kaob see umbes minuti pärast.");
    } catch (e) {
      $("#saveError").textContent = errText(e);
      $("#saveError").hidden = false;
    } finally {
      idle(btn);
    }
  }

  async function removeExamples() {
    const btn = $("#delExamplesBtn");
    busy(btn, "Kustutan…");
    try {
      const next = await persist((data) => { data.boats = data.boats.filter((x) => !x.example); return data; }, "Kustuta näidispaadid", [], []);
      boats = next.boats;
      renderList();
      toast(session.demo ? "Demo: näidised kustutatud ainult selles aknas." : "Näidised kustutatud.");
    } catch (e) {
      toast(errText(e));
    } finally {
      idle(btn);
    }
  }

  function leaveEditor(btn) {
    if (!dirty) { show("viewList"); return; }
    twoStep(btn, "Muudatused kaovad. Vajuta uuesti", () => { dirty = false; show("viewList"); });
  }

  /* ---------- Sisselogimine ---------- */
  function loginError(msg) {
    const el = $("#loginError");
    el.textContent = msg;
    el.hidden = !msg;
  }

  async function login(e) {
    e.preventDefault();
    loginError("");
    const repo = $("#lgRepo").value.trim()
      .replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/\.git$/i, "").replace(/\/+$/, "");
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) { loginError("Hoidla nimi peab olema kujul kasutajanimi/hoidla."); return; }
    const branch = $("#lgBranch").value.trim() || "main";
    const token = $("#lgToken").value.trim();
    if (!token) { loginError("Sisesta ligipääsuvõti."); return; }
    session = { repo, branch, token, demo: false };
    const btn = $("#loginBtn");
    busy(btn, "Kontrollin…");
    try {
      await gh("");
      await gh("/git/ref/heads/" + branchPath());
      await loadList();
      writeSaved($("#lgRemember").checked);
      $("#lgToken").value = "";
      enterApp();
    } catch (err) {
      session = null;
      loginError(errText(err));
    } finally {
      idle(btn);
    }
  }

  async function startDemo() {
    session = { demo: true };
    await loadList();
    enterApp();
  }

  function logout() {
    clearSaved();
    session = null;
    boats = [];
    demoData = null;
    $("#logoutBtn").hidden = true;
    $("#modeTag").hidden = true;
    loginError("");
    show("viewLogin");
  }

  /* ---------- Käivitus ---------- */
  function init() {
    $("#loginForm").addEventListener("submit", login);
    $("#demoBtn").addEventListener("click", startDemo);
    $("#logoutBtn").addEventListener("click", logout);
    $("#addBtn").addEventListener("click", () => openEditor(null));
    $("#delExamplesBtn").addEventListener("click", (e) => twoStep(e.currentTarget, "Kinnita: kustuta kõik näidised", removeExamples));
    $("#backBtn").addEventListener("click", (e) => leaveEditor(e.currentTarget));
    $("#cancelBtn").addEventListener("click", (e) => leaveEditor(e.currentTarget));
    $("#deleteBtn").addEventListener("click", (e) => twoStep(e.currentTarget, "Kinnita: kustuta jäädavalt", removeBoat));
    $("#editForm").addEventListener("submit", (e) => { e.preventDefault(); save(); });
    $("#editForm").addEventListener("input", (e) => {
      dirty = true;
      if (e.target.id && /^(sum|desc)/.test(e.target.id)) updateDots();
    });
    $("#fPhotos").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = "";
      if (files.length) addPhotos(files);
    });
    const tabs = $$(".a-langtabs [role=tab]");
    tabs.forEach((b) => b.addEventListener("click", () => setLangTab(b.dataset.lang)));
    $(".a-langtabs").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const i = tabs.findIndex((b) => b.getAttribute("aria-selected") === "true");
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      setLangTab(next.dataset.lang);
      next.focus();
      e.preventDefault();
    });
    window.addEventListener("beforeunload", (e) => {
      if (dirty && !$("#viewEdit").hidden) { e.preventDefault(); e.returnValue = ""; }
    });

    const saved = readSaved();
    if (saved && saved.repo && saved.token) {
      $("#lgRepo").value = saved.repo;
      $("#lgBranch").value = saved.branch || "main";
      session = { repo: saved.repo, branch: saved.branch || "main", token: saved.token, demo: false };
      loadList().then(enterApp).catch((err) => {
        session = null;
        show("viewLogin");
        loginError(errText(err));
      });
    } else {
      show("viewLogin");
    }
  }

  init();
})();
