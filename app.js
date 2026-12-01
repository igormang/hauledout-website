/* Hauled Out: keeled, paatide nimekiri, paadi leht ja kontaktivorm.
   Paatide andmed tulevad failist boats.json (seda muudab halduspaneel aadressil /admin/). */
(function () {
  "use strict";

  /* ---------- SEADED: muuda neid ---------- */
  const CONFIG = {
    email: "info@hauledout.com",
    phone: "",          // nt "+358 40 123 4567". Kui täidetud, näidatakse lehel.
    formEndpoint: ""    // nt "https://formspree.io/f/abcdwxyz". Kui täidetud, saadetakse ostjate küsimused sinna.
  };

  const LANGS = ["fi", "sv", "en", "et"];
  const LOCALES = { fi: "fi-FI", sv: "sv-SE", en: "en-GB", et: "et-EE" };

  /* ---------- Tõlked ---------- */
  const T = {
    en: {
      "meta.description": "Hauled Out buys abandoned and unwanted boats from marinas and boat clubs in Finland and Sweden, and sells them on.",
      "skip": "Skip to content",
      "aria.nav": "Main navigation", "aria.lang": "Language", "aria.filter": "Filter boats",
      "nav.marinas": "For marinas", "nav.how": "How it works", "nav.boats": "Boats for sale", "nav.faq": "FAQ", "nav.cta": "Report a boat",
      "hero.eyebrow": "For marinas and boat clubs · Finland · Sweden",
      "hero.h1a": "Abandoned boat in your marina?",
      "hero.h1b": "We'll buy it.",
      "hero.lead": "We buy boats that nobody uses any more and that sit in berths and yards for years while the fees go unpaid. You get the space back, and unpaid fees can be paid from the purchase price. We take care of the owner, the paperwork and the move.",
      "hero.cta1": "Report a boat", "hero.cta2": "See boats for sale",
      "hero.p1": "No cost to the marina", "hero.p2": "We contact the owner", "hero.p3": "We lift and move the boat",
      "yard.alt": "A sailboat on stands in a boatyard for the winter.",
      "yard.stamp": "Bought", "yard.berthL": "Berth", "yard.unpaidL": "Unpaid since", "yard.feesL": "Marina fees", "yard.feesV": "Paid",
      "who.eyebrow": "Everyone comes out ahead",
      "who.h2": "One deal, three winners",
      "who.marinaL": "The marina", "who.marinaH": "The berth earns money again",
      "who.marinaP": "A paying customer gets the space. Unpaid berth and storage fees can be paid to you from the purchase price. No auction, no months of letters, no cost.",
      "who.ownerL": "The owner", "who.ownerH": "The bills stop",
      "who.ownerP": "We pay a fair price, settle what is owed to the marina and take the boat away. One phone call instead of another year of fees for a boat they no longer use.",
      "who.buyerL": "The buyer", "who.buyerH": "A checked boat at a fair price",
      "who.buyerP": "Every boat is cleaned and looked over. We tell you plainly what has been done and what hasn't, so there are no surprises at the viewing.",
      "how.eyebrow": "How it works",
      "how.h2": "From a forgotten berth to a new owner",
      "how.s1h": "You send a couple of photos", "how.s1p": "Reply to our email or write to us: a few photos, where the boat is and roughly how long the fees have gone unpaid. No forms.",
      "how.s2h": "We reach the owner", "how.s2p": "You forward our offer, or we find the owner through public registers. Then we make a cash offer.",
      "how.s3h": "We buy it and move it out", "how.s3p": "Written bill of sale, fees to the marina settled from the price, lifting and transport paid by us.",
      "how.s4h": "The boat gets a second life", "how.s4p": "We clean and fix what is worth fixing and sell the boat on, here or as it is.",
      "boats.eyebrow": "For sale",
      "boats.h2": "Boats from marina clearances",
      "boats.lead": "Cleaned, checked and honestly priced. Open a boat to see photos and details.",
      "boats.all": "All", "boats.sail": "Sailboats", "boats.motor": "Motorboats",
      "boats.example": "Example", "boats.view": "View boat →", "boats.origin": "Marina clearance · {place}",
      "boats.noEngine": "No engine", "boats.empty": "No boats in this category right now. Ask us what is coming in.",
      "boats.loading": "Loading boats…", "boats.loadError": "The boats couldn't be loaded. Refresh the page.",
      "cond.ready": "Ready to use", "cond.refurbished": "Refurbished", "cond.project": "Project boat",
      "status.reserved": "Reserved", "status.sold": "Sold",
      "t.sail": "Sailboat", "t.motor": "Motorboat",
      "spec.type": "Type", "spec.year": "Year", "spec.length": "Length", "spec.beam": "Beam", "spec.draft": "Draft",
      "spec.weight": "Weight", "spec.hull": "Hull material", "spec.engine": "Engine", "spec.power": "Engine power",
      "spec.hours": "Engine hours", "spec.fuel": "Fuel", "spec.berths": "Berths", "spec.trailer": "Trailer included",
      "spec.place": "Location", "spec.condition": "Condition",
      "hull.grp": "GRP (fibreglass)", "hull.aluminium": "Aluminium", "hull.wood": "Wood", "hull.steel": "Steel", "hull.other": "Other",
      "fuel.diesel": "Diesel", "fuel.petrol": "Petrol", "fuel.electric": "Electric", "fuel.none": "No engine",
      "unit.hp": "hp", "yes": "Yes", "no": "No",
      "detail.back": "All boats", "detail.ask": "Ask about this boat",
      "detail.description": "Description", "detail.equipment": "Equipment", "detail.specs": "Specifications",
      "detail.viewing": "You can see the boat in {place}.", "detail.noPhotos": "Photos coming soon",
      "detail.notFound": "This boat is no longer listed.",
      "detail.prev": "Previous photo", "detail.next": "Next photo", "detail.close": "Close",
      "detail.photos": "Photos", "detail.photo": "Photo {n} of {total}",
      "mb.eyebrow": "For marinas",
      "mb.h2": "Got a boat like this?",
      "mb.lead": "No forms to fill in. Send us a couple of photos and a few words about the boat, and we take it from there.",
      "mb.listH": "What helps us",
      "mb.l1": "2–3 photos of the boat",
      "mb.l2": "Where it is: in the water, in the yard or in a hall",
      "mb.l3": "Roughly how long the fees have gone unpaid",
      "mb.send": "Send to", "mb.call": "Or call",
      "ask.h": "Ask about a boat",
      "ask.p": "Questions about a boat, a viewing, or the boat you are looking for.",
      "form.copy": "Copy", "form.copied": "Copied",
      "f.name": "Your name", "f.email": "Email", "f.phone": "Phone",
      "f.boat": "Which boat?", "f.boatAny": "General question", "f.message": "Message", "f.messagePh": "What would you like to know?",
      "f.submitBuyer": "Send question", "f.req": "required", "f.privacy": "We only use these details to answer you.",
      "res.readyH": "Your message is ready", "res.readyP": "Copy it and send it to {email}.",
      "res.copyMsg": "Copy message", "res.edit": "Edit message", "res.another": "Write another message",
      "res.sentH": "Thanks, your message was sent", "res.sentP": "We'll reply to {email}.",
      "res.error": "The message couldn't be sent. Copy it and email it to {email}.",
      "res.subjectBuyer": "Question about a boat",
      "faq.eyebrow": "Questions", "faq.h2": "Frequently asked",
      "faq.q1": "What kinds of boats do you buy?",
      "faq.a1": "Sailboats, motorboats, small yachts and day cruisers, roughly 4 to 12 metres. Boats that don't run, have no engine or haven't moved in years are fine too.",
      "faq.q2": "Does it cost the marina anything?",
      "faq.a2": "No. We buy the boat from the owner and pay for lifting and transport. If the owner agrees, unpaid fees are paid to the marina from the purchase price.",
      "faq.q3": "Do we have to give you the owner's contact details?",
      "faq.a3": "No. If you'd rather not share personal data, forward our offer to the owner and let them contact us.",
      "faq.q4": "What if nobody can reach the owner?",
      "faq.a4": "Then the marina first has to follow the legal process for abandoned property in its country. Once the marina has the right to sell the boat, we can buy it from you directly.",
      "faq.q5": "Where do you operate?",
      "faq.a5": "In Finland and Sweden, Åland included. Ask us about Estonia and the rest of the Baltic Sea.",
      "faq.q6": "Can I see a boat before I buy it?",
      "faq.a6": "Yes. You can view every boat where it stands. Ask us for more photos, engine hours and a list of what we have done to it.",
      "footer.tag": "Abandoned boat solutions for marinas and boat clubs."
    },

    fi: {
      "meta.description": "Hauled Out ostaa hylättyjä ja tarpeettomia veneitä satamista ja veneseuroista Suomessa ja Ruotsissa ja myy ne eteenpäin.",
      "skip": "Siirry sisältöön",
      "aria.nav": "Päävalikko", "aria.lang": "Kieli", "aria.filter": "Suodata veneet",
      "nav.marinas": "Satamille", "nav.how": "Näin se toimii", "nav.boats": "Myytävät veneet", "nav.faq": "Kysymykset", "nav.cta": "Ilmoita vene",
      "hero.eyebrow": "Satamille ja veneseuroille · Suomi · Ruotsi",
      "hero.h1a": "Hylätty vene satamassa?",
      "hero.h1b": "Me ostamme sen.",
      "hero.lead": "Ostamme veneet, joita kukaan ei enää käytä ja jotka seisovat laituripaikoilla tai telakka-alueilla vuodesta toiseen maksut maksamatta. Saatte paikan takaisin, ja maksamattomat maksut voidaan maksaa kauppahinnasta. Me hoidamme yhteydet omistajaan, paperit ja siirron.",
      "hero.cta1": "Ilmoita vene", "hero.cta2": "Katso myytävät veneet",
      "hero.p1": "Ei kuluja satamalle", "hero.p2": "Otamme yhteyttä omistajaan", "hero.p3": "Nostamme ja siirrämme veneen",
      "yard.alt": "Purjevene pukeilla telakka-alueella talvisäilytyksessä.",
      "yard.stamp": "Ostettu", "yard.berthL": "Paikka", "yard.unpaidL": "Maksamatta vuodesta", "yard.feesL": "Satamamaksut", "yard.feesV": "Maksettu",
      "who.eyebrow": "Kaikki hyötyvät",
      "who.h2": "Yksi kauppa, kolme voittajaa",
      "who.marinaL": "Satama", "who.marinaH": "Paikka tuottaa taas",
      "who.marinaP": "Maksava asiakas saa paikan. Maksamattomat laituri- ja säilytysmaksut voidaan maksaa teille kauppahinnasta. Ei huutokauppaa, ei kuukausien kirjeenvaihtoa, ei kuluja.",
      "who.ownerL": "Omistaja", "who.ownerH": "Laskut loppuvat",
      "who.ownerP": "Maksamme reilun hinnan, hoidamme velan satamalle ja viemme veneen pois. Yksi puhelu vuoden lisämaksujen sijaan veneestä, jota ei enää käytetä.",
      "who.buyerL": "Ostaja", "who.buyerH": "Tarkastettu vene reiluun hintaan",
      "who.buyerP": "Jokainen vene puhdistetaan ja käydään läpi. Kerromme suoraan, mitä on tehty ja mitä ei, joten näytössä ei tule yllätyksiä.",
      "how.eyebrow": "Näin se toimii",
      "how.h2": "Unohdetulta paikalta uudelle omistajalle",
      "how.s1h": "Lähetätte pari kuvaa", "how.s1p": "Vastatkaa sähköpostiimme tai kirjoittakaa meille: muutama kuva, missä vene on ja suunnilleen kuinka kauan maksut ovat olleet maksamatta. Ei lomakkeita.",
      "how.s2h": "Tavoitamme omistajan", "how.s2p": "Välitätte tarjouksemme omistajalle, tai etsimme omistajan julkisista rekistereistä. Sitten teemme käteistarjouksen.",
      "how.s3h": "Ostamme ja siirrämme veneen", "how.s3p": "Kirjallinen kauppakirja, satamamaksut kauppahinnasta, nosto ja kuljetus meidän kustannuksellamme.",
      "how.s4h": "Vene saa uuden elämän", "how.s4p": "Puhdistamme ja korjaamme sen, mikä kannattaa, ja myymme veneen eteenpäin, täällä tai sellaisenaan.",
      "boats.eyebrow": "Myynnissä",
      "boats.h2": "Veneet satamien tyhjennyksistä",
      "boats.lead": "Puhdistettu, tarkastettu ja rehellisesti hinnoiteltu. Avaa vene nähdäksesi kuvat ja tiedot.",
      "boats.all": "Kaikki", "boats.sail": "Purjeveneet", "boats.motor": "Moottoriveneet",
      "boats.example": "Esimerkki", "boats.view": "Katso vene →", "boats.origin": "Satamatyhjennys · {place}",
      "boats.noEngine": "Ei moottoria", "boats.empty": "Tässä kategoriassa ei ole nyt veneitä. Kysy, mitä on tulossa.",
      "boats.loading": "Ladataan veneitä…", "boats.loadError": "Veneitä ei voitu ladata. Päivitä sivu.",
      "cond.ready": "Käyttövalmis", "cond.refurbished": "Kunnostettu", "cond.project": "Projektivene",
      "status.reserved": "Varattu", "status.sold": "Myyty",
      "t.sail": "Purjevene", "t.motor": "Moottorivene",
      "spec.type": "Tyyppi", "spec.year": "Vuosimalli", "spec.length": "Pituus", "spec.beam": "Leveys", "spec.draft": "Syväys",
      "spec.weight": "Paino", "spec.hull": "Runkomateriaali", "spec.engine": "Moottori", "spec.power": "Moottorin teho",
      "spec.hours": "Käyttötunnit", "spec.fuel": "Polttoaine", "spec.berths": "Makuupaikat", "spec.trailer": "Traileri mukana",
      "spec.place": "Sijainti", "spec.condition": "Kunto",
      "hull.grp": "Lujitemuovi", "hull.aluminium": "Alumiini", "hull.wood": "Puu", "hull.steel": "Teräs", "hull.other": "Muu",
      "fuel.diesel": "Diesel", "fuel.petrol": "Bensiini", "fuel.electric": "Sähkö", "fuel.none": "Ei moottoria",
      "unit.hp": "hv", "yes": "Kyllä", "no": "Ei",
      "detail.back": "Kaikki veneet", "detail.ask": "Kysy tästä veneestä",
      "detail.description": "Kuvaus", "detail.equipment": "Varusteet", "detail.specs": "Tekniset tiedot",
      "detail.viewing": "Veneen voi käydä katsomassa: {place}.", "detail.noPhotos": "Kuvat tulossa",
      "detail.notFound": "Tätä venettä ei enää löydy.",
      "detail.prev": "Edellinen kuva", "detail.next": "Seuraava kuva", "detail.close": "Sulje",
      "detail.photos": "Kuvat", "detail.photo": "Kuva {n}/{total}",
      "mb.eyebrow": "Satamille",
      "mb.h2": "Onko teillä tällainen vene?",
      "mb.lead": "Ei lomakkeita. Lähettäkää pari kuvaa ja muutama sana veneestä, niin hoidamme loput.",
      "mb.listH": "Meitä auttaa",
      "mb.l1": "2–3 kuvaa veneestä",
      "mb.l2": "Missä vene on: vedessä, telakka-alueella vai hallissa",
      "mb.l3": "Suunnilleen kuinka kauan maksut ovat olleet maksamatta",
      "mb.send": "Lähetä osoitteeseen", "mb.call": "Tai soita",
      "ask.h": "Kysy veneestä",
      "ask.p": "Kysymyksiä veneestä, näytöstä tai veneestä, jota etsit.",
      "form.copy": "Kopioi", "form.copied": "Kopioitu",
      "f.name": "Nimesi", "f.email": "Sähköposti", "f.phone": "Puhelin",
      "f.boat": "Mikä vene?", "f.boatAny": "Yleinen kysymys", "f.message": "Viesti", "f.messagePh": "Mitä haluaisit tietää?",
      "f.submitBuyer": "Lähetä kysymys", "f.req": "pakollinen", "f.privacy": "Käytämme tietoja vain vastataksemme sinulle.",
      "res.readyH": "Viestisi on valmis", "res.readyP": "Kopioi se ja lähetä osoitteeseen {email}.",
      "res.copyMsg": "Kopioi viesti", "res.edit": "Muokkaa viestiä", "res.another": "Kirjoita uusi viesti",
      "res.sentH": "Kiitos, viestisi lähti", "res.sentP": "Vastaamme osoitteeseen {email}.",
      "res.error": "Viestiä ei voitu lähettää. Kopioi se ja lähetä osoitteeseen {email}.",
      "res.subjectBuyer": "Kysymys veneestä",
      "faq.eyebrow": "Kysymyksiä", "faq.h2": "Usein kysyttyä",
      "faq.q1": "Millaisia veneitä ostatte?",
      "faq.a1": "Purjeveneitä, moottoriveneitä, pieniä jahteja ja daycruisereita, noin 4–12 metriä. Myös veneet, jotka eivät käy, joissa ei ole moottoria tai jotka ovat seisoneet vuosia, käyvät.",
      "faq.q2": "Maksaako tämä satamalle jotain?",
      "faq.a2": "Ei. Ostamme veneen omistajalta ja maksamme noston ja kuljetuksen. Jos omistaja suostuu, maksamattomat maksut maksetaan satamalle kauppahinnasta.",
      "faq.q3": "Pitääkö meidän antaa omistajan yhteystiedot?",
      "faq.a3": "Ei. Jos ette halua luovuttaa henkilötietoja, välittäkää tarjouksemme omistajalle, niin hän ottaa yhteyttä meihin.",
      "faq.q4": "Entä jos omistajaa ei tavoiteta?",
      "faq.a4": "Silloin sataman on ensin noudatettava oman maansa lain mukaista menettelyä hylätyn omaisuuden osalta. Kun satamalla on oikeus myydä vene, voimme ostaa sen suoraan teiltä.",
      "faq.q5": "Missä toimitte?",
      "faq.a5": "Suomessa ja Ruotsissa, myös Ahvenanmaalla. Kysy meiltä Virosta ja muusta Itämeren alueesta.",
      "faq.q6": "Voinko nähdä veneen ennen ostoa?",
      "faq.a6": "Kyllä. Jokaisen veneen voi käydä katsomassa sen sijaintipaikalla. Pyydä lisää kuvia, moottorin käyttötunnit ja lista tehdyistä töistä.",
      "footer.tag": "Ratkaisu hylättyihin veneisiin satamille ja veneseuroille."
    },

    sv: {
      "meta.description": "Hauled Out köper övergivna och oönskade båtar från hamnar och båtklubbar i Finland och Sverige och säljer dem vidare.",
      "skip": "Hoppa till innehållet",
      "aria.nav": "Huvudmeny", "aria.lang": "Språk", "aria.filter": "Filtrera båtar",
      "nav.marinas": "För hamnar", "nav.how": "Så fungerar det", "nav.boats": "Båtar till salu", "nav.faq": "Frågor", "nav.cta": "Anmäl en båt",
      "hero.eyebrow": "För hamnar och båtklubbar · Finland · Sverige",
      "hero.h1a": "Övergiven båt i hamnen?",
      "hero.h1b": "Vi köper den.",
      "hero.lead": "Vi köper båtar som ingen använder längre och som står på båtplatser och uppställningsplatser år efter år medan avgifterna förblir obetalda. Ni får tillbaka platsen, och obetalda avgifter kan betalas från köpesumman. Vi sköter kontakten med ägaren, papperen och flytten.",
      "hero.cta1": "Anmäl en båt", "hero.cta2": "Se båtar till salu",
      "hero.p1": "Ingen kostnad för hamnen", "hero.p2": "Vi kontaktar ägaren", "hero.p3": "Vi lyfter och flyttar båten",
      "yard.alt": "En segelbåt på bockar i vinterförvaring på en uppställningsplats.",
      "yard.stamp": "Köpt", "yard.berthL": "Plats", "yard.unpaidL": "Obetalt sedan", "yard.feesL": "Hamnavgifter", "yard.feesV": "Betalda",
      "who.eyebrow": "Alla vinner",
      "who.h2": "En affär, tre vinnare",
      "who.marinaL": "Hamnen", "who.marinaH": "Platsen ger intäkter igen",
      "who.marinaP": "En betalande kund får platsen. Obetalda hamn- och uppställningsavgifter kan betalas till er från köpesumman. Ingen auktion, inga månader av brev, inga kostnader.",
      "who.ownerL": "Ägaren", "who.ownerH": "Räkningarna slutar komma",
      "who.ownerP": "Vi betalar ett rimligt pris, reglerar skulden till hamnen och hämtar båten. Ett samtal i stället för ännu ett år av avgifter för en båt som inte används.",
      "who.buyerL": "Köparen", "who.buyerH": "En genomgången båt till rimligt pris",
      "who.buyerP": "Varje båt rengörs och gås igenom. Vi säger rakt ut vad som är gjort och vad som inte är det, så att det inte blir några överraskningar på visningen.",
      "how.eyebrow": "Så fungerar det",
      "how.h2": "Från bortglömd plats till ny ägare",
      "how.s1h": "Ni skickar ett par bilder", "how.s1p": "Svara på vårt mejl eller skriv till oss: några bilder, var båten står och ungefär hur länge avgifterna varit obetalda. Inga formulär.",
      "how.s2h": "Vi når ägaren", "how.s2p": "Ni vidarebefordrar vårt erbjudande, eller så hittar vi ägaren via offentliga register. Sedan lägger vi ett kontantbud.",
      "how.s3h": "Vi köper och flyttar båten", "how.s3p": "Skriftligt köpekontrakt, avgifterna till hamnen betalas från köpesumman, lyft och transport på vår bekostnad.",
      "how.s4h": "Båten får ett nytt liv", "how.s4p": "Vi rengör och lagar det som är värt att laga och säljer båten vidare, här eller i befintligt skick.",
      "boats.eyebrow": "Till salu",
      "boats.h2": "Båtar från hamnröjningar",
      "boats.lead": "Rengjorda, genomgångna och ärligt prissatta. Öppna en båt för att se bilder och detaljer.",
      "boats.all": "Alla", "boats.sail": "Segelbåtar", "boats.motor": "Motorbåtar",
      "boats.example": "Exempel", "boats.view": "Visa båten →", "boats.origin": "Hamnröjning · {place}",
      "boats.noEngine": "Ingen motor", "boats.empty": "Inga båtar i den här kategorin just nu. Fråga oss vad som är på väg in.",
      "boats.loading": "Laddar båtar…", "boats.loadError": "Båtarna kunde inte laddas. Ladda om sidan.",
      "cond.ready": "Klar att använda", "cond.refurbished": "Renoverad", "cond.project": "Projektbåt",
      "status.reserved": "Reserverad", "status.sold": "Såld",
      "t.sail": "Segelbåt", "t.motor": "Motorbåt",
      "spec.type": "Typ", "spec.year": "Årsmodell", "spec.length": "Längd", "spec.beam": "Bredd", "spec.draft": "Djupgående",
      "spec.weight": "Vikt", "spec.hull": "Skrovmaterial", "spec.engine": "Motor", "spec.power": "Motoreffekt",
      "spec.hours": "Gångtimmar", "spec.fuel": "Bränsle", "spec.berths": "Kojplatser", "spec.trailer": "Trailer ingår",
      "spec.place": "Plats", "spec.condition": "Skick",
      "hull.grp": "Glasfiber", "hull.aluminium": "Aluminium", "hull.wood": "Trä", "hull.steel": "Stål", "hull.other": "Annat",
      "fuel.diesel": "Diesel", "fuel.petrol": "Bensin", "fuel.electric": "El", "fuel.none": "Ingen motor",
      "unit.hp": "hk", "yes": "Ja", "no": "Nej",
      "detail.back": "Alla båtar", "detail.ask": "Fråga om båten",
      "detail.description": "Beskrivning", "detail.equipment": "Utrustning", "detail.specs": "Teknisk data",
      "detail.viewing": "Båten kan ses på plats i {place}.", "detail.noPhotos": "Bilder kommer snart",
      "detail.notFound": "Den här båten finns inte längre.",
      "detail.prev": "Föregående bild", "detail.next": "Nästa bild", "detail.close": "Stäng",
      "detail.photos": "Bilder", "detail.photo": "Bild {n} av {total}",
      "mb.eyebrow": "För hamnar",
      "mb.h2": "Har ni en sådan båt?",
      "mb.lead": "Inga formulär. Skicka ett par bilder och några ord om båten, så tar vi det därifrån.",
      "mb.listH": "Det som hjälper oss",
      "mb.l1": "2–3 bilder på båten",
      "mb.l2": "Var den står: i vattnet, på land eller i en hall",
      "mb.l3": "Ungefär hur länge avgifterna varit obetalda",
      "mb.send": "Skicka till", "mb.call": "Eller ring",
      "ask.h": "Fråga om en båt",
      "ask.p": "Frågor om en båt, en visning eller båten du letar efter.",
      "form.copy": "Kopiera", "form.copied": "Kopierat",
      "f.name": "Ditt namn", "f.email": "E-post", "f.phone": "Telefon",
      "f.boat": "Vilken båt?", "f.boatAny": "Allmän fråga", "f.message": "Meddelande", "f.messagePh": "Vad vill du veta?",
      "f.submitBuyer": "Skicka fråga", "f.req": "obligatoriskt", "f.privacy": "Vi använder uppgifterna bara för att svara dig.",
      "res.readyH": "Ditt meddelande är klart", "res.readyP": "Kopiera det och skicka till {email}.",
      "res.copyMsg": "Kopiera meddelandet", "res.edit": "Redigera meddelandet", "res.another": "Skriv ett nytt meddelande",
      "res.sentH": "Tack, ditt meddelande är skickat", "res.sentP": "Vi svarar till {email}.",
      "res.error": "Meddelandet kunde inte skickas. Kopiera det och mejla till {email}.",
      "res.subjectBuyer": "Fråga om en båt",
      "faq.eyebrow": "Frågor", "faq.h2": "Vanliga frågor",
      "faq.q1": "Vilka båtar köper ni?",
      "faq.a1": "Segelbåtar, motorbåtar, mindre yachter och daycruisers, ungefär 4–12 meter. Båtar som inte går, saknar motor eller har stått still i flera år går också bra.",
      "faq.q2": "Kostar det något för hamnen?",
      "faq.a2": "Nej. Vi köper båten av ägaren och betalar lyft och transport. Om ägaren går med på det betalas de obetalda avgifterna till hamnen från köpesumman.",
      "faq.q3": "Måste vi lämna ut ägarens kontaktuppgifter?",
      "faq.a3": "Nej. Vill ni inte dela personuppgifter kan ni vidarebefordra vårt erbjudande till ägaren, så kontaktar hen oss.",
      "faq.q4": "Vad händer om ingen når ägaren?",
      "faq.a4": "Då måste hamnen först följa det lagliga förfarandet för övergiven egendom i sitt land. När hamnen har rätt att sälja båten kan vi köpa den direkt av er.",
      "faq.q5": "Var är ni verksamma?",
      "faq.a5": "I Finland och Sverige, Åland inräknat. Fråga oss om Estland och resten av Östersjön.",
      "faq.q6": "Kan jag se båten innan jag köper?",
      "faq.a6": "Ja. Alla båtar kan ses där de står. Be oss om fler bilder, motorns gångtimmar och en lista över vad vi har gjort.",
      "footer.tag": "Lösningen på övergivna båtar för hamnar och båtklubbar."
    },

    et: {
      "meta.description": "Hauled Out ostab hüljatud ja mittevajalikke paate Soome ja Rootsi sadamatest ja jahtklubidest ning müüb need edasi.",
      "skip": "Liigu sisu juurde",
      "aria.nav": "Peamenüü", "aria.lang": "Keel", "aria.filter": "Filtreeri paate",
      "nav.marinas": "Sadamatele", "nav.how": "Kuidas see käib", "nav.boats": "Müügis paadid", "nav.faq": "KKK", "nav.cta": "Teata paadist",
      "hero.eyebrow": "Sadamatele ja jahtklubidele · Soome · Rootsi",
      "hero.h1a": "Hüljatud paat sadamas?",
      "hero.h1b": "Me ostame selle.",
      "hero.lead": "Ostame paadid, mida keegi enam ei kasuta ja mis seisavad aastaid kaikohtadel või platsidel, samal ajal kui tasud jäävad maksmata. Teie saate koha tagasi ja maksmata tasud saab tasuda ostuhinnast. Suhtluse omanikuga, paberid ja transpordi korraldame meie.",
      "hero.cta1": "Teata paadist", "hero.cta2": "Vaata müügis paate",
      "hero.p1": "Sadamale tasuta", "hero.p2": "Võtame omanikuga ise ühendust", "hero.p3": "Tõstame ja veame paadi ära",
      "yard.alt": "Purjekas tugedel paadiplatsil talvehoiul.",
      "yard.stamp": "Ostetud", "yard.berthL": "Koht", "yard.unpaidL": "Maksmata alates", "yard.feesL": "Sadamatasud", "yard.feesV": "Tasutud",
      "who.eyebrow": "Kõik võidavad",
      "who.h2": "Üks tehing, kolm võitjat",
      "who.marinaL": "Sadam", "who.marinaH": "Koht teenib jälle raha",
      "who.marinaP": "Koha saab maksev klient. Maksmata kai- ja hoiutasud saab teile tasuda ostuhinnast. Ei mingit oksjonit, kuudepikkust kirjavahetust ega kulusid.",
      "who.ownerL": "Omanik", "who.ownerH": "Arved lõpevad",
      "who.ownerP": "Maksame õiglase hinna, tasume võla sadamale ja viime paadi ära. Üks telefonikõne järjekordse aasta tasude asemel paadi eest, mida enam ei kasutata.",
      "who.buyerL": "Ostja", "who.buyerH": "Üle vaadatud paat õiglase hinnaga",
      "who.buyerP": "Iga paat puhastatakse ja vaadatakse üle. Ütleme otse, mis on tehtud ja mis mitte, nii et vaatamisel üllatusi ei tule.",
      "how.eyebrow": "Kuidas see käib",
      "how.h2": "Unustatud kaikohalt uuele omanikule",
      "how.s1h": "Saadate paar pilti", "how.s1p": "Vastake meie kirjale või kirjutage meile: paar pilti, kus paat on ja umbes kui kaua tasud on maksmata. Vorme pole vaja täita.",
      "how.s2h": "Leiame omaniku", "how.s2p": "Edastate meie pakkumise omanikule või leiame omaniku avalikest registritest. Siis teeme rahalise pakkumise.",
      "how.s3h": "Ostame paadi ja viime ära", "how.s3p": "Kirjalik ostu-müügileping, sadama tasud ostuhinnast, tõstmine ja transport meie kulul.",
      "how.s4h": "Paat saab uue elu", "how.s4p": "Puhastame ja parandame, mis tasub parandada, ja müüme paadi edasi, siin või sellisena nagu ta on.",
      "boats.eyebrow": "Müügis",
      "boats.h2": "Paadid sadamate tühjendustest",
      "boats.lead": "Puhastatud, üle vaadatud ja ausa hinnaga. Ava paat, et näha pilte ja andmeid.",
      "boats.all": "Kõik", "boats.sail": "Purjekad", "boats.motor": "Mootorpaadid",
      "boats.example": "Näidis", "boats.view": "Vaata paati →", "boats.origin": "Sadama tühjendus · {place}",
      "boats.noEngine": "Mootorita", "boats.empty": "Selles kategoorias praegu paate pole. Küsi, mis on tulekul.",
      "boats.loading": "Laen paate…", "boats.loadError": "Paate ei õnnestunud laadida. Värskenda lehte.",
      "cond.ready": "Kasutusvalmis", "cond.refurbished": "Korrastatud", "cond.project": "Projektpaat",
      "status.reserved": "Broneeritud", "status.sold": "Müüdud",
      "t.sail": "Purjekas", "t.motor": "Mootorpaat",
      "spec.type": "Tüüp", "spec.year": "Aasta", "spec.length": "Pikkus", "spec.beam": "Laius", "spec.draft": "Süvis",
      "spec.weight": "Kaal", "spec.hull": "Kere materjal", "spec.engine": "Mootor", "spec.power": "Mootori võimsus",
      "spec.hours": "Mootoritunnid", "spec.fuel": "Kütus", "spec.berths": "Magamiskohti", "spec.trailer": "Haagis kaasas",
      "spec.place": "Asukoht", "spec.condition": "Seisukord",
      "hull.grp": "Klaasplast", "hull.aluminium": "Alumiinium", "hull.wood": "Puit", "hull.steel": "Teras", "hull.other": "Muu",
      "fuel.diesel": "Diisel", "fuel.petrol": "Bensiin", "fuel.electric": "Elekter", "fuel.none": "Mootorita",
      "unit.hp": "hj", "yes": "Jah", "no": "Ei",
      "detail.back": "Kõik paadid", "detail.ask": "Küsi selle paadi kohta",
      "detail.description": "Kirjeldus", "detail.equipment": "Varustus", "detail.specs": "Tehnilised andmed",
      "detail.viewing": "Paati saab vaadata kohapeal: {place}.", "detail.noPhotos": "Pildid tulekul",
      "detail.notFound": "Seda paati enam pole.",
      "detail.prev": "Eelmine pilt", "detail.next": "Järgmine pilt", "detail.close": "Sulge",
      "detail.photos": "Pildid", "detail.photo": "Pilt {n}/{total}",
      "mb.eyebrow": "Sadamatele",
      "mb.h2": "Kas teil on selline paat?",
      "mb.lead": "Midagi pole vaja täita. Saatke paar pilti ja paar sõna paadi kohta, edasi tegeleme meie.",
      "mb.listH": "Meid aitab",
      "mb.l1": "2–3 pilti paadist",
      "mb.l2": "Kus paat on: vees, platsil või hallis",
      "mb.l3": "Umbes kui kaua on tasud maksmata",
      "mb.send": "Saada aadressile", "mb.call": "Või helista",
      "ask.h": "Küsi paadi kohta",
      "ask.p": "Küsimused paadi, vaatamise või otsitava paadi kohta.",
      "form.copy": "Kopeeri", "form.copied": "Kopeeritud",
      "f.name": "Sinu nimi", "f.email": "E-post", "f.phone": "Telefon",
      "f.boat": "Milline paat?", "f.boatAny": "Üldine küsimus", "f.message": "Sõnum", "f.messagePh": "Mida soovid teada?",
      "f.submitBuyer": "Saada küsimus", "f.req": "kohustuslik", "f.privacy": "Kasutame andmeid ainult sulle vastamiseks.",
      "res.readyH": "Sinu sõnum on valmis", "res.readyP": "Kopeeri see ja saada aadressile {email}.",
      "res.copyMsg": "Kopeeri sõnum", "res.edit": "Muuda sõnumit", "res.another": "Kirjuta uus sõnum",
      "res.sentH": "Aitäh, sõnum on saadetud", "res.sentP": "Vastame aadressile {email}.",
      "res.error": "Sõnumit ei õnnestunud saata. Kopeeri see ja saada aadressile {email}.",
      "res.subjectBuyer": "Küsimus paadi kohta",
      "faq.eyebrow": "Küsimused", "faq.h2": "Korduma kippuvad küsimused",
      "faq.q1": "Milliseid paate te ostate?",
      "faq.a1": "Purjekaid, mootorpaate, väiksemaid jahte ja kajutiga paate, umbes 4–12 meetrit. Sobivad ka paadid, mis ei käivitu, millel pole mootorit või mis on aastaid seisnud.",
      "faq.q2": "Kas see maksab sadamale midagi?",
      "faq.a2": "Ei. Ostame paadi omanikult ning maksame tõstmise ja transpordi eest. Kui omanik nõustub, makstakse maksmata tasud sadamale ostuhinnast.",
      "faq.q3": "Kas peame andma teile omaniku kontaktid?",
      "faq.a3": "Ei. Kui te ei soovi isikuandmeid jagada, edastage meie pakkumine omanikule ja tema võtab meiega ühendust.",
      "faq.q4": "Mis siis, kui omanikku ei õnnestu kätte saada?",
      "faq.a4": "Siis peab sadam kõigepealt läbima oma riigi seaduse järgi hüljatud vara menetluse. Kui sadamal on õigus paat müüa, saame selle osta otse teilt.",
      "faq.q5": "Kus te tegutsete?",
      "faq.a5": "Soomes ja Rootsis, kaasa arvatud Ahvenamaal. Eesti ja muu Läänemere piirkonna kohta küsi meilt.",
      "faq.q6": "Kas paati saab enne ostu vaatama tulla?",
      "faq.a6": "Jah. Iga paati saab vaadata seal, kus see seisab. Küsi lisapilte, mootori töötunde ja nimekirja tehtud töödest.",
      "footer.tag": "Hüljatud paatide lahendus sadamatele ja jahtklubidele."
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
  const BASE_TITLE = document.title;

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
    for (const k of [lang, "en", "fi", "sv", "et"]) if (v[k] && String(v[k]).trim()) return String(v[k]);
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
    const h = (location.hash || "").slice(1).toLowerCase();
    if (LANGS.includes(h)) return h;
    try { const s = localStorage.getItem("ho-lang"); if (LANGS.includes(s)) return s; } catch (e) {}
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
      document.title = BASE_TITLE;
      return;
    }
    document.title = b.model + " · " + BASE_TITLE;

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
    document.title = BASE_TITLE;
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
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));
    renderBoats();
    renderBoatOptions();
    if (currentId) renderDetail(currentId);
    if (!$("#lightbox").hidden) showLightbox();
    renderResult();
    if (remember) { try { localStorage.setItem("ho-lang", lang); } catch (e) {} }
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

    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang, true)));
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
