/* Hauled Out müügileht: keeled, paatide nimekiri, paadi leht ja küsimuste vorm.
   Paatide andmed tulevad failist boats.json (seda muudab halduspaneel aadressil /admin/). */
(function () {
  "use strict";

  /* ---------- SEADED: muuda neid ---------- */
  const CONFIG = {
    email: "info@hauledout.com",
    phone: "",          // nt "+358 40 123 4567". Kui täidetud, näidatakse lehel.
    formEndpoint: ""    // nt "https://formspree.io/f/abcdwxyz". Kui täidetud, saadetakse ostjate küsimused sinna.
  };

  const LANGS = ["fi", "sv", "fr", "en"];
  const LOCALES = { fi: "fi-FI", sv: "sv-SE", fr: "fr-FR", en: "en-GB" };
  const HOME = { fi: "fi.html", sv: "sv.html", fr: "fr.html", en: "index.html" };

  /* ---------- Tõlked (eesti keelt avalikul lehel pole) ---------- */
  const T = {
    en: {
      "aria.filter": "Filter boats",
      "ask.direct": "Or contact us directly",
      "ask.h": "Ask about a boat",
      "ask.p": "Questions about a boat, a viewing, or the boat you are looking for.",
      "boats.all": "All",
      "boats.empty": "No boats in this category right now. Ask us what is coming in.",
      "boats.example": "Example",
      "boats.eyebrow": "For sale",
      "boats.h2": "Boats looking for a new owner",
      "boats.lead": "Open a boat to see photos and details. Ask us anything.",
      "boats.loading": "Loading boats…",
      "boats.motor": "Motorboats",
      "boats.noEngine": "No engine",
      "boats.origin": "{place}",
      "boats.sail": "Sailboats",
      "boats.view": "View boat →",
      "c.email": "Email",
      "c.phone": "Phone",
      "c.phoneNote": "Phone calls in English",
      "cond.project": "Project boat",
      "cond.ready": "Ready to use",
      "cond.refurbished": "Refurbished",
      "detail.ask": "Ask about this boat",
      "detail.back": "All boats",
      "detail.close": "Close",
      "detail.description": "Description",
      "detail.equipment": "Equipment",
      "detail.next": "Next photo",
      "detail.noPhotos": "Photos coming soon",
      "detail.notFound": "This boat is no longer listed.",
      "detail.photo": "Photo {n} of {total}",
      "detail.photos": "Photos",
      "detail.prev": "Previous photo",
      "detail.specs": "Specifications",
      "detail.viewing": "You can see the boat in {place}.",
      "f.boat": "Which boat?",
      "f.boatAny": "General question",
      "f.email": "Email",
      "f.message": "Message",
      "f.messagePh": "What would you like to know?",
      "f.name": "Your name",
      "f.phone": "Phone",
      "f.privacy": "We only use these details to answer you.",
      "f.req": "required",
      "f.submitBuyer": "Send question",
      "form.copied": "Copied",
      "fuel.diesel": "Diesel",
      "fuel.electric": "Electric",
      "fuel.none": "No engine",
      "fuel.petrol": "Petrol",
      "hull.aluminium": "Aluminium",
      "hull.grp": "GRP (fibreglass)",
      "hull.other": "Other",
      "hull.steel": "Steel",
      "hull.wood": "Wood",
      "lang.label": "Language",
      "lang.name": "English",
      "meta.description": "Boats for sale from Hauled Out. We take care of abandoned boats in Finnish and Swedish harbours and give them a new life.",
      "nav.how": "How it works",
      "nav.menu": "Menu",
      "nav.sale": "For sale",
      "nav.work": "Our work",
      "page.title": "Boats for sale · Hauled Out",
      "res.copyMsg": "Copy message",
      "res.edit": "Edit message",
      "res.subjectBuyer": "Question about a boat",
      "spec.beam": "Beam",
      "spec.berths": "Berths",
      "spec.condition": "Condition",
      "spec.draft": "Draft",
      "spec.engine": "Engine",
      "spec.fuel": "Fuel",
      "spec.hours": "Engine hours",
      "spec.hull": "Hull material",
      "spec.length": "Length",
      "spec.place": "Location",
      "spec.power": "Engine power",
      "spec.trailer": "Trailer included",
      "spec.type": "Type",
      "spec.weight": "Weight",
      "spec.year": "Year",
      "status.reserved": "Reserved",
      "status.sold": "Sold",
      "t.motor": "Motorboat",
      "t.sail": "Sailboat",
      "unit.hp": "hp"
    },
    fi: {
      "aria.filter": "Suodata veneet",
      "ask.direct": "Tai ota yhteyttä suoraan",
      "ask.h": "Kysy veneestä",
      "ask.p": "Kysymyksiä veneestä, näytöstä tai veneestä, jota etsit.",
      "boats.all": "Kaikki",
      "boats.empty": "Tässä kategoriassa ei ole nyt veneitä. Kysy, mitä on tulossa.",
      "boats.example": "Esimerkki",
      "boats.eyebrow": "Myynnissä",
      "boats.h2": "Uutta omistajaa etsivät veneet",
      "boats.lead": "Avaa vene nähdäksesi kuvat ja tiedot. Kysy meiltä rohkeasti.",
      "boats.loading": "Ladataan veneitä…",
      "boats.motor": "Moottoriveneet",
      "boats.noEngine": "Ei moottoria",
      "boats.origin": "{place}",
      "boats.sail": "Purjeveneet",
      "boats.view": "Katso vene →",
      "c.email": "Sähköposti",
      "c.phone": "Puhelin",
      "c.phoneNote": "Puhelimessa puhumme englantia",
      "cond.project": "Projektivene",
      "cond.ready": "Käyttövalmis",
      "cond.refurbished": "Kunnostettu",
      "detail.ask": "Kysy tästä veneestä",
      "detail.back": "Kaikki veneet",
      "detail.close": "Sulje",
      "detail.description": "Kuvaus",
      "detail.equipment": "Varusteet",
      "detail.next": "Seuraava kuva",
      "detail.noPhotos": "Kuvat tulossa",
      "detail.notFound": "Tätä venettä ei enää löydy.",
      "detail.photo": "Kuva {n}/{total}",
      "detail.photos": "Kuvat",
      "detail.prev": "Edellinen kuva",
      "detail.specs": "Tekniset tiedot",
      "detail.viewing": "Veneen voi käydä katsomassa: {place}.",
      "f.boat": "Mikä vene?",
      "f.boatAny": "Yleinen kysymys",
      "f.email": "Sähköposti",
      "f.message": "Viesti",
      "f.messagePh": "Mitä haluaisit tietää?",
      "f.name": "Nimesi",
      "f.phone": "Puhelin",
      "f.privacy": "Käytämme tietoja vain vastataksemme sinulle.",
      "f.req": "pakollinen",
      "f.submitBuyer": "Lähetä kysymys",
      "form.copied": "Kopioitu",
      "fuel.diesel": "Diesel",
      "fuel.electric": "Sähkö",
      "fuel.none": "Ei moottoria",
      "fuel.petrol": "Bensiini",
      "hull.aluminium": "Alumiini",
      "hull.grp": "Lujitemuovi",
      "hull.other": "Muu",
      "hull.steel": "Teräs",
      "hull.wood": "Puu",
      "lang.label": "Kieli",
      "lang.name": "suomi",
      "meta.description": "Hauled Outin myytävät veneet. Hoidamme hylätyt veneet Suomen ja Ruotsin satamissa ja annamme niille uuden elämän.",
      "nav.how": "Näin se toimii",
      "nav.menu": "Valikko",
      "nav.sale": "Myynnissä",
      "nav.work": "Työmme",
      "page.title": "Myytävät veneet · Hauled Out",
      "res.copyMsg": "Kopioi viesti",
      "res.edit": "Muokkaa viestiä",
      "res.subjectBuyer": "Kysymys veneestä",
      "spec.beam": "Leveys",
      "spec.berths": "Makuupaikat",
      "spec.condition": "Kunto",
      "spec.draft": "Syväys",
      "spec.engine": "Moottori",
      "spec.fuel": "Polttoaine",
      "spec.hours": "Käyttötunnit",
      "spec.hull": "Runkomateriaali",
      "spec.length": "Pituus",
      "spec.place": "Sijainti",
      "spec.power": "Moottorin teho",
      "spec.trailer": "Traileri mukana",
      "spec.type": "Tyyppi",
      "spec.weight": "Paino",
      "spec.year": "Vuosimalli",
      "status.reserved": "Varattu",
      "status.sold": "Myyty",
      "t.motor": "Moottorivene",
      "t.sail": "Purjevene",
      "unit.hp": "hv"
    },
    sv: {
      "aria.filter": "Filtrera båtar",
      "ask.direct": "Eller kontakta oss direkt",
      "ask.h": "Fråga om en båt",
      "ask.p": "Frågor om en båt, en visning eller båten du letar efter.",
      "boats.all": "Alla",
      "boats.empty": "Inga båtar i den här kategorin just nu. Fråga oss vad som är på väg in.",
      "boats.example": "Exempel",
      "boats.eyebrow": "Till salu",
      "boats.h2": "Båtar som söker en ny ägare",
      "boats.lead": "Öppna en båt för att se bilder och detaljer. Fråga oss gärna.",
      "boats.loading": "Laddar båtar…",
      "boats.motor": "Motorbåtar",
      "boats.noEngine": "Ingen motor",
      "boats.origin": "{place}",
      "boats.sail": "Segelbåtar",
      "boats.view": "Visa båten →",
      "c.email": "E-post",
      "c.phone": "Telefon",
      "c.phoneNote": "I telefon talar vi engelska",
      "cond.project": "Projektbåt",
      "cond.ready": "Klar att använda",
      "cond.refurbished": "Renoverad",
      "detail.ask": "Fråga om båten",
      "detail.back": "Alla båtar",
      "detail.close": "Stäng",
      "detail.description": "Beskrivning",
      "detail.equipment": "Utrustning",
      "detail.next": "Nästa bild",
      "detail.noPhotos": "Bilder kommer snart",
      "detail.notFound": "Den här båten finns inte längre.",
      "detail.photo": "Bild {n} av {total}",
      "detail.photos": "Bilder",
      "detail.prev": "Föregående bild",
      "detail.specs": "Teknisk data",
      "detail.viewing": "Båten kan ses på plats i {place}.",
      "f.boat": "Vilken båt?",
      "f.boatAny": "Allmän fråga",
      "f.email": "E-post",
      "f.message": "Meddelande",
      "f.messagePh": "Vad vill du veta?",
      "f.name": "Ditt namn",
      "f.phone": "Telefon",
      "f.privacy": "Vi använder uppgifterna bara för att svara dig.",
      "f.req": "obligatoriskt",
      "f.submitBuyer": "Skicka fråga",
      "form.copied": "Kopierat",
      "fuel.diesel": "Diesel",
      "fuel.electric": "El",
      "fuel.none": "Ingen motor",
      "fuel.petrol": "Bensin",
      "hull.aluminium": "Aluminium",
      "hull.grp": "Glasfiber",
      "hull.other": "Annat",
      "hull.steel": "Stål",
      "hull.wood": "Trä",
      "lang.label": "Språk",
      "lang.name": "svenska",
      "meta.description": "Båtar till salu från Hauled Out. Vi tar hand om övergivna båtar i hamnar i Finland och Sverige och ger dem ett nytt liv.",
      "nav.how": "Så går det till",
      "nav.menu": "Meny",
      "nav.sale": "Till salu",
      "nav.work": "Vårt arbete",
      "page.title": "Båtar till salu · Hauled Out",
      "res.copyMsg": "Kopiera meddelandet",
      "res.edit": "Redigera meddelandet",
      "res.subjectBuyer": "Fråga om en båt",
      "spec.beam": "Bredd",
      "spec.berths": "Kojplatser",
      "spec.condition": "Skick",
      "spec.draft": "Djupgående",
      "spec.engine": "Motor",
      "spec.fuel": "Bränsle",
      "spec.hours": "Gångtimmar",
      "spec.hull": "Skrovmaterial",
      "spec.length": "Längd",
      "spec.place": "Plats",
      "spec.power": "Motoreffekt",
      "spec.trailer": "Trailer ingår",
      "spec.type": "Typ",
      "spec.weight": "Vikt",
      "spec.year": "Årsmodell",
      "status.reserved": "Reserverad",
      "status.sold": "Såld",
      "t.motor": "Motorbåt",
      "t.sail": "Segelbåt",
      "unit.hp": "hk"
    },
    fr: {
      "aria.filter": "Filtrer les bateaux",
      "ask.direct": "Ou contactez-nous directement",
      "ask.h": "Une question sur un bateau ?",
      "ask.p": "Une question sur un bateau, une visite ou le bateau que vous cherchez ?",
      "boats.all": "Tous",
      "boats.empty": "Aucun bateau dans cette catégorie pour le moment. Demandez-nous ce qui arrive bientôt.",
      "boats.example": "Exemple",
      "boats.eyebrow": "À vendre",
      "boats.h2": "Des bateaux qui cherchent un nouveau propriétaire",
      "boats.lead": "Ouvrez une annonce pour voir les photos et les détails. N’hésitez pas à nous écrire.",
      "boats.loading": "Chargement des bateaux…",
      "boats.motor": "Bateaux à moteur",
      "boats.noEngine": "Sans moteur",
      "boats.origin": "{place}",
      "boats.sail": "Voiliers",
      "boats.view": "Voir le bateau →",
      "c.email": "E-mail",
      "c.phone": "Téléphone",
      "c.phoneNote": "Au téléphone, nous parlons anglais",
      "cond.project": "Bateau à restaurer",
      "cond.ready": "Prêt à naviguer",
      "cond.refurbished": "Remis en état",
      "detail.ask": "Poser une question sur ce bateau",
      "detail.back": "Tous les bateaux",
      "detail.close": "Fermer",
      "detail.description": "Description",
      "detail.equipment": "Équipement",
      "detail.next": "Photo suivante",
      "detail.noPhotos": "Photos bientôt disponibles",
      "detail.notFound": "Ce bateau n’est plus en vente.",
      "detail.photo": "Photo {n} sur {total}",
      "detail.photos": "Photos",
      "detail.prev": "Photo précédente",
      "detail.specs": "Caractéristiques",
      "detail.viewing": "Le bateau peut être visité à {place}.",
      "f.boat": "Quel bateau ?",
      "f.boatAny": "Question générale",
      "f.email": "E-mail",
      "f.message": "Message",
      "f.messagePh": "Que souhaitez-vous savoir ?",
      "f.name": "Votre nom",
      "f.phone": "Téléphone",
      "f.privacy": "Nous utilisons ces informations uniquement pour vous répondre.",
      "f.req": "obligatoire",
      "f.submitBuyer": "Envoyer la question",
      "form.copied": "Copié",
      "fuel.diesel": "Diesel",
      "fuel.electric": "Électrique",
      "fuel.none": "Sans moteur",
      "fuel.petrol": "Essence",
      "hull.aluminium": "Aluminium",
      "hull.grp": "Polyester (fibre de verre)",
      "hull.other": "Autre",
      "hull.steel": "Acier",
      "hull.wood": "Bois",
      "lang.label": "Langue",
      "lang.name": "français",
      "meta.description": "Bateaux à vendre chez Hauled Out. Nous prenons en charge les bateaux abandonnés dans les ports de Finlande et de Suède et leur offrons une nouvelle vie.",
      "nav.how": "Comment ça marche",
      "nav.menu": "Menu",
      "nav.sale": "À vendre",
      "nav.work": "Nos réalisations",
      "page.title": "Bateaux à vendre · Hauled Out",
      "res.copyMsg": "Copier le message",
      "res.edit": "Modifier le message",
      "res.subjectBuyer": "Question sur un bateau",
      "spec.beam": "Largeur",
      "spec.berths": "Couchettes",
      "spec.condition": "État",
      "spec.draft": "Tirant d’eau",
      "spec.engine": "Moteur",
      "spec.fuel": "Carburant",
      "spec.hours": "Heures moteur",
      "spec.hull": "Matériau de coque",
      "spec.length": "Longueur",
      "spec.place": "Emplacement",
      "spec.power": "Puissance",
      "spec.trailer": "Remorque incluse",
      "spec.type": "Type",
      "spec.weight": "Poids",
      "spec.year": "Année",
      "status.reserved": "Réservé",
      "status.sold": "Vendu",
      "t.motor": "Bateau à moteur",
      "t.sail": "Voilier",
      "unit.hp": "ch"
    }
  };

  /* ---------- Joonised, kui paadil pilte pole ---------- */
  const SVG_SAIL =
    '<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect class="y-water" x="0" y="168" width="320" height="72"/>' +
    '<path class="y-wave" d="M28 196 q10 -5 20 0 t20 0 M214 210 q10 -5 20 0 t20 0"/>' +
    '<line class="y-mast" x1="148" y1="34" x2="148" y2="146"/>' +
    '<path class="y-sail" d="M144 40 L144 140 L84 140 Z"/>' +
    '<path class="y-sail" d="M153 48 L232 142 L153 140 Z"/>' +
    '<path class="y-hull" d="M66 146 Q160 154 258 136 L242 170 Q160 180 80 170 Z"/>' +
    '<path class="y-anti" d="M75 164 Q160 174 246 160 L242 170 Q160 180 80 170 Z"/>' +
    '<path class="y-out" d="M66 146 Q160 154 258 136 L242 170 Q160 180 80 170 Z"/>' +
    '</svg>';
  const SVG_MOTOR =
    '<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect class="y-water" x="0" y="168" width="320" height="72"/>' +
    '<path class="y-wave" d="M30 198 q10 -5 20 0 t20 0 M220 212 q10 -5 20 0 t20 0"/>' +
    '<path class="y-hull y-ol" d="M120 150 L140 118 L206 116 L226 142 Z"/>' +
    '<path class="y-win" d="M148 124 L200 123 L210 136 L142 137 Z"/>' +
    '<rect class="y-engine" x="42" y="144" width="16" height="38" rx="3"/>' +
    '<path class="y-hull" d="M56 148 Q160 156 268 134 L248 170 Q160 180 68 170 Z"/>' +
    '<path class="y-anti" d="M65 165 Q160 174 254 159 L248 170 Q160 180 68 170 Z"/>' +
    '<path class="y-out" d="M56 148 Q160 156 268 134 L248 170 Q160 180 68 170 Z"/>' +
    '</svg>';

  /* ---------- Abifunktsioonid ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  let lang = pickLang();
  let filter = "all";
  let boats = [];
  let loadState = "loading"; // "loading" | "ok" | "error"
  let currentId = null;
  let result = null;          // { mode: "ready" | "error" | "sent", text, sender }
  let gallery = { photos: [], index: 0, lbIndex: 0, lock: null, track: null, sync: null };
  let lastFocus = null;

  function t(key) {
    const own = T[lang] && T[lang][key];
    if (own != null) return own;
    return T.en[key] != null ? T.en[key] : key;
  }
  function has(key) { return T.en[key] != null; }
  function fill(str, vars) { return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)); }
  function make(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function localized(v) {
    if (!v) return "";
    if (typeof v === "string") return v;
    for (const k of [lang, "en", "fi", "sv", "fr", "et"]) if (v[k] && String(v[k]).trim()) return String(v[k]);
    return "";
  }
  function money(v, cur) {
    try { return new Intl.NumberFormat(LOCALES[lang], { style: "currency", currency: cur || "EUR", maximumFractionDigits: 0 }).format(v); }
    catch (e) { return v + " " + (cur || "EUR"); }
  }
  function num(v) {
    try { return new Intl.NumberFormat(LOCALES[lang], { maximumFractionDigits: 2 }).format(v); }
    catch (e) { return String(v); }
  }
  function tv(prefix, value) { return has(prefix + "." + value) ? t(prefix + "." + value) : String(value); }
  function photoURL(p, thumb) { return thumb ? (p.thumb || p.src) : (p.src || p.thumb); }

  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("lang"); if (LANGS.includes(s)) return s; } catch (e) {}
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (const n of list) { const c = String(n).slice(0, 2).toLowerCase(); if (LANGS.includes(c)) return c; }
    return "en";
  }

  /* ---------- Paatide andmed ---------- */
  function listed() {
    const rank = (b) => (b.status === "sold" ? 1 : 0);
    return boats
      .filter((b) => b && b.id && b.model && b.status !== "draft")
      .sort((a, b) => rank(a) - rank(b) || String(b.added || "").localeCompare(String(a.added || "")));
  }
  function findBoat(id) { return listed().find((b) => b.id === id) || null; }

  async function loadBoats() {
    try {
      const r = await fetch("boats.json", { cache: "no-cache" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      boats = Array.isArray(j) ? j : (j && Array.isArray(j.boats) ? j.boats : []);
      loadState = "ok";
    } catch (e) {
      boats = [];
      loadState = "error";
    }
    renderBoats();
    renderBoatOptions();
    if (currentId) renderDetail(currentId);
  }

  function engineText(b) {
    if (b.engine) return b.engine;
    if (b.fuel === "none") return t("boats.noEngine");
    return "";
  }

  function specRows(b) {
    const rows = [];
    const add = (key, val) => { if (val !== undefined && val !== null && val !== "") rows.push([key, t("spec." + key), String(val)]); };
    add("type", b.type ? tv("t", b.type) : "");
    add("year", b.year);
    add("length", b.length ? num(b.length) + " m" : "");
    add("beam", b.beam ? num(b.beam) + " m" : "");
    add("draft", b.draft ? num(b.draft) + " m" : "");
    add("weight", b.weight ? num(b.weight) + " kg" : "");
    add("hull", b.hull ? tv("hull", b.hull) : "");
    add("engine", engineText(b));
    add("power", b.power ? num(b.power) + " " + t("unit.hp") : "");
    add("hours", b.hours ? num(b.hours) + " h" : "");
    add("fuel", b.fuel && b.fuel !== "none" ? tv("fuel", b.fuel) : "");
    add("berths", b.berths);
    add("trailer", typeof b.trailer === "boolean" ? t(b.trailer ? "yes" : "no") : "");
    add("place", b.place);
    add("condition", b.condition ? tv("cond", b.condition) : "");
    return rows;
  }

  function placeholder(b) {
    const wrap = document.createDocumentFragment();
    const holder = make("div");
    holder.innerHTML = b.type === "motor" ? SVG_MOTOR : SVG_SAIL;
    wrap.appendChild(holder.firstChild);
    wrap.appendChild(make("span", "pic-note", t("detail.noPhotos")));
    return wrap;
  }

  /* ---------- Paatide nimekiri ---------- */
  function renderBoats() {
    const grid = $("#boatGrid");
    const empty = $("#boatEmpty");
    if (!grid) return;
    grid.replaceChildren();
    if (loadState !== "ok") {
      empty.hidden = false;
      empty.textContent = t(loadState === "loading" ? "boats.loading" : "boats.loadError");
      return;
    }
    const list = listed().filter((b) => filter === "all" || b.type === filter);
    list.forEach((b) => grid.appendChild(card(b)));
    empty.hidden = list.length > 0;
    empty.textContent = t("boats.empty");
  }

  function card(b) {
    const a = make("a", "boat" + (b.status === "sold" ? " is-sold" : ""));
    a.href = "#boat-" + b.id;
    const pic = make("div", "boat-pic");
    const cover = (b.photos || [])[0];
    if (cover) {
      const img = make("img");
      img.src = photoURL(cover, true);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      pic.appendChild(img);
    } else {
      pic.appendChild(placeholder(b));
    }
    if (b.example) pic.appendChild(make("span", "badge-example", t("boats.example")));
    if (b.status === "reserved" || b.status === "sold") pic.appendChild(make("span", "badge-status badge-" + b.status, t("status." + b.status)));
    a.appendChild(pic);

    const body = make("div", "boat-body");
    const meta = make("div", "boat-meta");
    if (["ready", "refurbished", "project"].includes(b.condition)) meta.appendChild(make("span", "chip chip-" + b.condition, t("cond." + b.condition)));
    if (b.place) meta.appendChild(make("span", "boat-origin", fill(t("boats.origin"), { place: b.place })));
    body.appendChild(meta);
    body.appendChild(make("h3", "boat-name", b.model));
    const spec = [b.length ? num(b.length) + " m" : null, b.year || null, engineText(b) || null].filter(Boolean).join(" · ");
    if (spec) body.appendChild(make("p", "boat-spec", spec));
    const sum = localized(b.summary);
    if (sum) body.appendChild(make("p", "boat-note", sum));
    const foot = make("div", "boat-foot");
    foot.appendChild(make("span", "boat-price", b.price != null ? money(b.price, b.currency) : ""));
    foot.appendChild(make("span", "boat-go", t("boats.view")));
    body.appendChild(foot);
    a.appendChild(body);
    return a;
  }

  function renderBoatOptions() {
    const sel = $("#bBoat");
    if (!sel) return;
    const keep = sel.value;
    sel.replaceChildren();
    const any = make("option", null, t("f.boatAny"));
    any.value = "";
    sel.appendChild(any);
    listed().filter((b) => b.status !== "sold").forEach((b) => {
      const o = make("option", null, [b.model, b.year].filter(Boolean).join(", "));
      o.value = b.id;
      sel.appendChild(o);
    });
    sel.value = keep;
    if (sel.value !== keep) sel.value = "";
  }

  /* ---------- Paadi leht ---------- */
  function renderDetail(id) {
    const host = $("#boatDetail");
    host.replaceChildren();
    gallery = { photos: [], index: 0, lbIndex: 0, lock: null, track: null, sync: null };
    const b = findBoat(id);
    if (!b) {
      if (loadState === "loading") { host.appendChild(make("p", "not-found", t("boats.loading"))); return; }
      const nf = make("div", "not-found");
      nf.appendChild(make("h1", "detail-title", t("detail.notFound")));
      const back = make("a", "btn btn-line", t("detail.back"));
      back.href = "#boats";
      nf.appendChild(back);
      host.appendChild(nf);
      document.title = t("page.title");
      return;
    }
    document.title = b.model + " · " + t("page.title");

    const grid = make("div", "detail-grid");
    grid.appendChild(buildGallery(b));

    const box = make("aside", "buybox");
    const meta = make("div", "boat-meta");
    if (["ready", "refurbished", "project"].includes(b.condition)) meta.appendChild(make("span", "chip chip-" + b.condition, t("cond." + b.condition)));
    if (b.status === "reserved" || b.status === "sold") meta.appendChild(make("span", "chip " + (b.status === "sold" ? "chip-sold" : "chip-project"), t("status." + b.status)));
    if (b.example) meta.appendChild(make("span", "chip chip-refurbished", t("boats.example")));
    if (meta.childNodes.length) box.appendChild(meta);
    box.appendChild(make("h1", "detail-title", b.model));
    const sub = [b.type ? tv("t", b.type) : null, b.year || null, b.place || null].filter(Boolean).join(" · ");
    if (sub) box.appendChild(make("p", "detail-sub", sub));
    if (b.price != null) box.appendChild(make("p", "detail-price", money(b.price, b.currency)));
    const sum = localized(b.summary);
    if (sum) box.appendChild(make("p", "detail-summary", sum));
    if (b.status !== "sold") {
      const ask = make("button", "btn btn-primary", t("detail.ask"));
      ask.type = "button";
      ask.addEventListener("click", () => askAbout(b.id));
      box.appendChild(ask);
    }
    const rows = specRows(b);
    const pick = ["length", "year", "engine", "hours", "berths", "hull"];
    const facts = pick.map((k) => rows.find((r) => r[0] === k)).filter(Boolean).slice(0, 4);
    if (facts.length) {
      const dl = make("dl", "keyfacts");
      facts.forEach((r) => { const d = make("div"); d.appendChild(make("dt", null, r[1])); d.appendChild(make("dd", null, r[2])); dl.appendChild(d); });
      box.appendChild(dl);
    }
    if (b.place && b.status !== "sold") box.appendChild(make("p", "viewing", fill(t("detail.viewing"), { place: b.place })));
    grid.appendChild(box);
    host.appendChild(grid);

    const body = make("div", "detail-body");
    const desc = make("div", "desc");
    const text = localized(b.description);
    const equipment = Array.isArray(b.equipment) ? b.equipment.filter((x) => String(x).trim()) : [];
    if (text || equipment.length) {
      if (text) {
        desc.appendChild(make("h2", null, t("detail.description")));
        text.split(/\n\s*\n/).forEach((para) => { if (para.trim()) desc.appendChild(make("p", null, para.trim())); });
      }
      if (equipment.length) {
        desc.appendChild(make(text ? "h3" : "h2", null, t("detail.equipment")));
        const ul = make("ul", "equip");
        equipment.forEach((x) => ul.appendChild(make("li", null, String(x))));
        desc.appendChild(ul);
      }
    }
    body.appendChild(desc);
    if (rows.length) {
      const specs = make("div", "specs");
      specs.appendChild(make("h2", null, t("detail.specs")));
      const dl = make("dl", "spec-table");
      rows.forEach((r) => { const d = make("div"); d.appendChild(make("dt", null, r[1])); d.appendChild(make("dd", null, r[2])); dl.appendChild(d); });
      specs.appendChild(dl);
      body.appendChild(specs);
    }
    host.appendChild(body);
  }

  function buildGallery(b) {
    const photos = Array.isArray(b.photos) ? b.photos.filter((p) => p && (p.src || p.thumb)) : [];
    gallery.photos = photos;
    const gal = make("div", "gallery");
    const stage = make("div", "stage");
    const track = make("div", "track");
    track.tabIndex = 0;
    track.setAttribute("aria-label", t("detail.photos"));
    gallery.track = track;

    if (!photos.length) {
      const fig = make("figure", "slide is-empty");
      fig.appendChild(placeholder(b));
      track.appendChild(fig);
      stage.appendChild(track);
      gal.appendChild(stage);
      return gal;
    }

    photos.forEach((p, i) => {
      const fig = make("figure", "slide");
      const img = make("img");
      img.src = photoURL(p, false);
      img.alt = fill(t("detail.photo"), { n: i + 1, total: photos.length });
      img.loading = i === 0 ? "eager" : "lazy";
      img.decoding = "async";
      fig.appendChild(img);
      fig.addEventListener("click", () => openLightbox(i));
      track.appendChild(fig);
    });
    stage.appendChild(track);

    let count = null;
    const thumbs = [];
    if (photos.length > 1) {
      const prev = make("button", "stage-btn stage-prev", "‹");
      prev.type = "button"; prev.setAttribute("aria-label", t("detail.prev"));
      prev.addEventListener("click", () => goTo(gallery.index - 1));
      const next = make("button", "stage-btn stage-next", "›");
      next.type = "button"; next.setAttribute("aria-label", t("detail.next"));
      next.addEventListener("click", () => goTo(gallery.index + 1));
      count = make("span", "stage-count");
      stage.appendChild(prev); stage.appendChild(next); stage.appendChild(count);
    }
    gal.appendChild(stage);

    if (photos.length > 1) {
      const row = make("div", "thumbs");
      photos.forEach((p, i) => {
        const btn = make("button", "thumb");
        btn.type = "button";
        btn.setAttribute("aria-label", fill(t("detail.photo"), { n: i + 1, total: photos.length }));
        const img = make("img");
        img.src = photoURL(p, true); img.alt = ""; img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", () => goTo(i));
        thumbs.push(btn);
        row.appendChild(btn);
      });
      gal.appendChild(row);
    }

    gallery.sync = () => {
      thumbs.forEach((btn, i) => btn.setAttribute("aria-current", String(i === gallery.index)));
      if (count) count.textContent = (gallery.index + 1) + " / " + photos.length;
    };
    let ticking = false;
    track.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const w = track.clientWidth || 1;
        const i = Math.round(track.scrollLeft / w);
        if (gallery.lock !== null) { if (i === gallery.lock) gallery.lock = null; else return; }
        if (i !== gallery.index) { gallery.index = Math.max(0, Math.min(photos.length - 1, i)); gallery.sync(); }
      });
    }, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { goTo(gallery.index + 1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { goTo(gallery.index - 1); e.preventDefault(); }
      else if (e.key === "Enter") { openLightbox(gallery.index); e.preventDefault(); }
    });
    gallery.sync();
    return gal;
  }

  /* Nupud ja pisipildid vahetavad pildi kohe. Sõrmega pühkimine jääb sujuvaks (scroll-snap). */
  function goTo(i) {
    const n = gallery.photos.length;
    if (!n || !gallery.track) return;
    gallery.index = (i + n) % n;
    gallery.lock = gallery.index;
    clearTimeout(gallery.unlock);
    gallery.unlock = setTimeout(() => { gallery.lock = null; }, 400);
    gallery.track.scrollTo({ left: gallery.index * gallery.track.clientWidth, behavior: "auto" });
    if (gallery.sync) gallery.sync();
  }

  /* ---------- Suur pildivaade ---------- */
  function openLightbox(i) {
    if (!gallery.photos.length) return;
    gallery.lbIndex = i;
    lastFocus = document.activeElement;
    $("#lightbox").hidden = false;
    document.documentElement.classList.add("no-scroll");
    showLightbox();
    $("#lbClose").focus();
  }
  function showLightbox() {
    const n = gallery.photos.length;
    const p = gallery.photos[gallery.lbIndex];
    if (!p) return;
    const img = $("#lbImg");
    img.src = photoURL(p, false);
    img.alt = fill(t("detail.photo"), { n: gallery.lbIndex + 1, total: n });
    $("#lbCount").textContent = n > 1 ? (gallery.lbIndex + 1) + " / " + n : "";
    $("#lbPrev").hidden = n < 2;
    $("#lbNext").hidden = n < 2;
  }
  function stepLightbox(d) {
    const n = gallery.photos.length;
    gallery.lbIndex = (gallery.lbIndex + d + n) % n;
    showLightbox();
  }
  function closeLightbox() {
    const lb = $("#lightbox");
    if (lb.hidden) return;
    lb.hidden = true;
    document.documentElement.classList.remove("no-scroll");
    if (gallery.photos.length && gallery.lbIndex !== gallery.index) goTo(gallery.lbIndex);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ---------- Aadressiriba (#boat-...) ---------- */
  function route() {
    const h = decodeURIComponent((location.hash || "").slice(1));
    const m = /^boat-([A-Za-z0-9-]+)$/.exec(h);
    if (m) {
      currentId = m[1];
      document.body.classList.add("is-detail");
      $("#boatView").hidden = false;
      renderDetail(currentId);
      window.scrollTo(0, 0);
      return;
    }
    const wasDetail = currentId !== null;
    currentId = null;
    closeLightbox();
    document.body.classList.remove("is-detail");
    $("#boatView").hidden = true;
    document.title = t("page.title");
    if (wasDetail) {
      const target = h && !LANGS.includes(h.toLowerCase()) ? document.getElementById(h) : null;
      (target || $("#boats")).scrollIntoView({ block: "start" });
    }
  }

  function askAbout(id) {
    result = null;
    renderResult();
    const sel = $("#bBoat");
    if (sel) sel.value = id;
    const target = $("#ask");
    if (target) target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    setTimeout(() => { const n = $("#bName"); if (n) n.focus({ preventScroll: true }); }, reduceMotion() ? 0 : 450);
  }

  /* ---------- Keel ---------- */
  function setLang(next, remember) {
    lang = next;
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-current", String(b.dataset.lang === lang)));
    const lb = $(".lang-btn");
    if (lb) {
      lb.setAttribute("aria-label", t("lang.label") + ": " + t("lang.name"));
      $(".flag", lb).className = "flag flag-" + lang;
      $(".lang-code", lb).textContent = lang.toUpperCase();
    }
    $$("[data-home]").forEach((a) => { a.href = HOME[lang] + a.dataset.home; });
    if (!currentId) document.title = t("page.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));
    renderBoats();
    renderBoatOptions();
    if (currentId) renderDetail(currentId);
    if (!$("#lightbox").hidden) showLightbox();
    renderResult();
    if (remember) {
      try { localStorage.setItem("lang", lang); } catch (e) {}
      try { history.replaceState(null, "", "?lang=" + lang + location.hash); } catch (e) {}
    }
  }

  /* ---------- Ostja vorm ---------- */
  function renderResult() {
    const box = $("#result");
    if (!box) return;
    $("#formAsk").hidden = !!result;
    box.hidden = !result;
    if (!result) return;
    const sent = result.mode === "sent";
    $("#resultH").textContent = t(sent ? "res.sentH" : "res.readyH");
    const pKey = sent ? "res.sentP" : result.mode === "error" ? "res.error" : "res.readyP";
    $("#resultP").textContent = fill(t(pKey), { email: sent ? result.sender : CONFIG.email });
    $("#resultMsg").textContent = result.text;
    $("#resultMsg").hidden = sent;
    $("#copyMsg").hidden = sent;
    const edit = $("#editMsg");
    edit.dataset.i18n = sent ? "res.another" : "res.edit";
    edit.textContent = t(edit.dataset.i18n);
  }

  function compose(form) {
    const lines = [t("res.subjectBuyer") + " · Hauled Out", ""];
    $$(".field", form).forEach((f) => {
      const ctl = f.querySelector("input, select, textarea");
      const lab = f.querySelector("label > span[data-i18n]");
      if (!ctl || !lab) return;
      const v = ctl.tagName === "SELECT" ? (ctl.value === "" ? "" : ctl.options[ctl.selectedIndex].text) : ctl.value.trim();
      if (!v) return;
      lines.push(ctl.tagName === "TEXTAREA" ? "\n" + lab.textContent + ":\n" + v : lab.textContent + ": " + v);
    });
    return lines.join("\n");
  }

  function showResult(r) {
    result = r;
    renderResult();
    const h = $("#resultH");
    if (h) h.focus();
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = compose(form);
    const sender = ($("#bEmail").value || "").trim();
    if (!CONFIG.formEndpoint) { showResult({ mode: "ready", text }); return; }
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    try {
      const fd = new FormData(form);
      fd.set("_subject", t("res.subjectBuyer") + " · Hauled Out");
      fd.set("_replyto", sender);
      fd.set("language", lang);
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      if (r.ok) { form.reset(); showResult({ mode: "sent", text, sender }); return; }
      showResult({ mode: "error", text });
    } catch (err) {
      showResult({ mode: "error", text });
    } finally {
      btn.disabled = false;
    }
  }

  function copyFrom(btn) {
    const src = document.getElementById(btn.dataset.copy);
    if (!src) return;
    const text = src.textContent;
    const ok = () => {
      btn.textContent = t("form.copied");
      clearTimeout(btn._reset);
      btn._reset = setTimeout(() => { btn.textContent = t(btn.dataset.i18n); }, 1600);
    };
    const selectIt = () => {
      const range = document.createRange();
      range.selectNodeContents(src);
      const s = window.getSelection();
      s.removeAllRanges();
      s.addRange(range);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(ok, selectIt); return; }
    } catch (e) { /* tagavara allpool */ }
    selectIt();
  }

  /* ---------- Keelevalik ja telefoni menüü ---------- */
  function closeMenus() {
    const list = $("#lang-list"), btn = $(".lang-btn"), links = $("#nav-links"), mb = $(".menu-btn");
    if (list) { list.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    if (links) { links.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }
  }
  function initMenus() {
    const list = $("#lang-list"), btn = $(".lang-btn"), links = $("#nav-links"), mb = $(".menu-btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = list.hidden;
      closeMenus();
      list.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
    mb.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !links.classList.contains("open");
      closeMenus();
      links.classList.toggle("open", open);
      mb.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenus(); });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".lang") && !e.target.closest(".menu-btn") && !e.target.closest("#nav-links")) closeMenus();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && (!list.hidden || links.classList.contains("open"))) { closeMenus(); btn.focus(); }
    });
  }

  /* ---------- Käivitus ---------- */
  function init() {
    $$("[data-email]").forEach((n) => { n.textContent = CONFIG.email; });
    const link = $("#emailLink");
    if (link) link.href = "mailto:" + CONFIG.email;
    if (CONFIG.phone) {
      $("#phoneLine").hidden = false;
      $("#phoneText").textContent = CONFIG.phone;
      $("#phoneLink").href = "tel:" + CONFIG.phone.replace(/[^\d+]/g, "");
    }

    $$("[data-lang]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); setLang(b.dataset.lang, true); closeMenus(); }));
    initMenus();
    $$("[data-filter]").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.filter;
      $$("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderBoats();
    }));
    $("#formAsk").addEventListener("submit", onSubmit);
    $$("[data-copy]").forEach((b) => b.addEventListener("click", () => copyFrom(b)));
    $("#editMsg").addEventListener("click", () => {
      result = null;
      renderResult();
      const first = $("#bName");
      if (first) first.focus();
    });

    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => stepLightbox(-1));
    $("#lbNext").addEventListener("click", () => stepLightbox(1));
    $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") { closeLightbox(); e.preventDefault(); }
      else if (e.key === "ArrowRight") { stepLightbox(1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { stepLightbox(-1); e.preventDefault(); }
      else if (e.key === "Tab") {
        const items = [$("#lbClose"), $("#lbPrev"), $("#lbNext")].filter((x) => !x.hidden);
        const i = items.indexOf(document.activeElement);
        const next = items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length];
        if (next) { next.focus(); e.preventDefault(); }
      }
    });

    window.addEventListener("hashchange", () => {
      const h = (location.hash || "").slice(1).toLowerCase();
      if (LANGS.includes(h) && h !== lang) setLang(h, true);
      route();
    });

    setLang(lang, false);
    route();
    loadBoats();
  }

  init();
})();
