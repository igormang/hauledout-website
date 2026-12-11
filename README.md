# Hauled Out: veebileht ja paatide haldus

Leht on lihtne staatiline veebileht. Andmebaasi ega kuutasu pole vaja.
Paadid ja nende pildid on samas GitHubi hoidlas kui leht ise. Halduspaneelis (`/admin/`) lisad ja muudad paate,
ja iga salvestus avaldab lehe umbes minutiga uuesti.

Keeled: soome, rootsi, prantsuse, inglise. Avaleht suunab soome, rootsi või prantsuse keelega brauseri õigele lehele, ülaservas saab keelt lipuga vahetada.

## Failid

| Fail / kaust | Mis seal on |
|---|---|
| `index.html` (inglise), `fi.html`, `sv.html`, `fr.html`, `site.css`, `site.js`, `media/` | avaleht. Ära muuda neid käsitsi: need tehakse failist `proovid/demo/et.html` skriptiga `proovid/demo/tolgi.py` |
| `boats.html`, `boats.css`, `boats.js` | müügileht (loeb `boats.json`-i) |
| `boats.json` | paatide andmed. **Käsitsi pole vaja muuta, seda teeb halduspaneel** |
| `images/boats/` | paatide pildid (tekib esimese pildi lisamisel) |
| `admin/` | halduspaneel, aadress `sinuleht/admin/` |
| `boats.js` alguses **SEADED** | e-post, telefon, ostjate vormi aadress |

---

## Seadistamine (üks kord, umbes 20 minutit)

### 1. GitHubi konto ja hoidla
1. Tee tasuta konto: https://github.com/signup
2. Paremal üleval **+ → New repository**.
   Nimi: `hauledout-website`, vali **Public**, vajuta **Create repository**.
3. Uues hoidlas vajuta **uploading an existing file**.
   Ava Finderis kaust `hauledout-website` ja lohista **kogu selle sisu** brauseri aknasse
   (kõik selle kausta failid ja kaustad `admin` ning `media`).
   Vajuta **Commit changes**.
4. (Soovitatav) **Add file → Create new file**, nimeks `.nojekyll`, sisu jäta tühjaks, **Commit changes**.
   See fail on kaustas olemas, aga Mac peidab punktiga algavad failid ja need ei pruugi üles minna.

### 2. Lehe avaldamine (GitHub Pages, tasuta)
1. Hoidlas **Settings → Pages**.
2. *Build and deployment* → Source: **Deploy from a branch**, Branch: **main**, kaust **/ (root)** → **Save**.
3. Umbes minuti pärast on leht aadressil `https://KASUTAJANIMI.github.io/hauledout-website/`.

### 3. Ligipääsuvõti halduspaneeli jaoks
Võti lubab halduspaneelil sinu nimel ainult **sellesse ühte hoidlasse** faile salvestada.
1. GitHubis: profiilipilt → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Token name: `Hauled Out haldus`. Expiration: vali nt 1 aasta.
3. Repository access: **Only select repositories** → vali `hauledout-website`.
4. Permissions → Repository permissions → **Contents: Read and write**.
5. **Generate token** ja kopeeri võti. GitHub näitab seda ainult ühe korra.

### 4. Halduspaneeli sisse logimine
1. Ava `https://KASUTAJANIMI.github.io/hauledout-website/admin/` (hiljem `https://hauledout.com/admin/`).
2. Hoidla: `KASUTAJANIMI/hauledout-website`, haru: `main`, võti: see, mille just kopeerisid.
3. "Jäta mind selles seadmes meelde" pane ainult **oma** telefonis või arvutis.

### 5. Oma domeen (hauledout.com)
1. Osta domeen (nt Cloudflare Registrar).
2. GitHubis: **Settings → Pages → Custom domain** → `hauledout.com` → **Save**.
3. Domeeni DNS-i seadetes (Cloudflare → DNS → Records) lisa:
   - neli **A**-kirjet, nimi `@`, väärtused: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - üks **CNAME**-kirje, nimi `www`, väärtus `KASUTAJANIMI.github.io`
   - Cloudflare'is lülita kirjete juures pilv **halliks (DNS only)**.
4. Kui GitHub on domeeni kontrollinud (mõnest minutist kuni päevani), lülita sisse **Enforce HTTPS**.

### 6. (Valikuline) Ostjate küsimused otse postkasti
Ilma selleta koostab vorm valmis sõnumi, mille ostja kopeerib ja saadab sulle meiliga.
1. Tee tasuta konto https://formspree.io ja loo uus vorm.
2. Kopeeri vormi aadress (nt `https://formspree.io/f/abcdwxyz`).
3. GitHubis ava `boats.js`, vajuta pliiatsit ja pane aadress `formEndpoint: ""` jutumärkide vahele. **Commit changes**.

---

## Igapäevane kasutus

- **Paadi lisamine:** halduspaneel → **+ Lisa paat** → täida andmed → **+ Lisa pilte** → **Salvesta ja avalda**.
  Pilte võib lisada otse telefonist, halduspaneel vähendab need ise (umbes 300–500 kB pilt).
- **Esimene pilt on kaanepilt.** Nooltega saad järjekorda muuta.
- **Kui paat müüakse:** muuda staatus "Müüdud". Paat jääb lehele hallina, nii näeb ka uus külastaja, et tehinguid tehakse.
  Kui tahad, et see kaoks, vali "Peidetud" või kustuta paat.
- **Kirjeldus:** kirjuta vähemalt ühes keeles. Soome- ja rootsikeelne tekst toob Soome ja Rootsi ostjaid kõige paremini.
- **Näidispaadid:** nimekirja ülaosas on nupp **Kustuta näidised**. Vajuta seda enne, kui lehe avalikuks teed.

## Hea teada

- Kui avad `index.html` otse arvutist topeltklõpsuga, paate ei paista, sest brauser ei luba faili lugeda.
  Vaata lehte GitHub Pagesi aadressilt.
- Hoidla on avalik nagu leht ise. Ligipääsuvõti **ei ole** hoidlas, see on ainult sinu seadmes.
- Kui telefon kaob või võti lekib: GitHub → Settings → Developer settings → kustuta võti ja tee uus.
- Lase soome- ja rootsikeelsed tekstid enne avaldamist emakeelsel inimesel üle lugeda.
