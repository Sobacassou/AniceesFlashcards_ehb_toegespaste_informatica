/* =====================================================
   1. JE KAARTEN
   v       = vraag (voorkant)
   a       = antwoord (achterkant)
   o       = (optioneel) onderwerp / onderhoofdstuk, staat bovenaan de kaart
   uitleg  = (optioneel) kleine extra uitleg onder het antwoord
   Zonder "o" zie je gewoon de naam van het hoofdstuk.
   ===================================================== */
/* Als een kaartenbestand niet geladen is, crasht de app niet maar toont ze welk bestand ontbreekt */
const ontbrekendeBestanden = [];
function ontbreekt(bestand) {
  ontbrekendeBestanden.push(bestand);
  return [{ v: "Het bestand " + bestand + " is niet gevonden.", a: "Zet " + bestand + " in dezelfde map als index.html (exact deze naam), en controleer of index.html er een <script>-regel voor heeft. Druk daarna op Ctrl+F5.", o: "Ontbrekend bestand" }];
}

const vakken = {
  "Web Essentials": {
    "1 – Introductie & HTML-basis": (typeof kaarten_WEB_les1 !== "undefined" ? kaarten_WEB_les1 : ontbreekt("flashcards_WEBles1_htmlbasis.js")),
    "2 – HTML media, tabellen & formulieren": (typeof kaarten_WEB_les2 !== "undefined" ? kaarten_WEB_les2 : ontbreekt("flashcards_WEBles2_htmlmedia.js")),
    "3 – CSS-basis, kleuren & typografie": (typeof kaarten_WEB_les3 !== "undefined" ? kaarten_WEB_les3 : ontbreekt("flashcards_WEBles3_cssbasis.js")),
    "4 – CSS media, tabellen, formulieren & box model": (typeof kaarten_WEB_les4 !== "undefined" ? kaarten_WEB_les4 : ontbreekt("flashcards_WEBles4_boxmodel.js")),
    "5 – CSS layout: float, flexbox & positioning": (typeof kaarten_WEB_les5 !== "undefined" ? kaarten_WEB_les5 : ontbreekt("flashcards_WEBles5_layout.js")),
  },
  "IT Essentials": {
    // ===== Deel I: Getalrepresentaties en schakelingen =====
    "I.1 – Talstelsels en codesystemen": (typeof kaarten_IT_deel1_les1 !== "undefined" ? kaarten_IT_deel1_les1 : ontbreekt("flashcards_ITdeel1les1_talstelsels.js")),
    "I.2 – Logische poorten en schakelingen": (typeof kaarten_IT_deel1_les2 !== "undefined" ? kaarten_IT_deel1_les2 : ontbreekt("flashcards_ITdeel1les2_logischepoorten.js")),
    "I.3 – Rekenschakelingen": (typeof kaarten_IT_deel1_les3 !== "undefined" ? kaarten_IT_deel1_les3 : ontbreekt("flashcards_ITdeel1les3_rekenschakelingen.js")),
    // ===== Deel II: Hardwarecomponenten =====
    // kaarten staan in flashcards_ITdeel2les1_computerarchitectuur.js
    "II.1 – Computerarchitectuur": (typeof kaarten_IT_deel2_les1 !== "undefined" ? kaarten_IT_deel2_les1 : ontbreekt("flashcards_ITdeel2les1_computerarchitectuur.js")),
    // kaarten staan in flashcards_ITdeel2les2_werkgeheugen.js
    "II.2 – Werkgeheugen": (typeof kaarten_IT_deel2_les2 !== "undefined" ? kaarten_IT_deel2_les2 : ontbreekt("flashcards_ITdeel2les2_werkgeheugen.js")),
    // kaarten staan in flashcards_ITdeel2les3_processoren.js
    "II.3 – Processoren": (typeof kaarten_IT_deel2_les3 !== "undefined" ? kaarten_IT_deel2_les3 : ontbreekt("flashcards_ITdeel2les3_processoren.js")),
    // kaarten staan in flashcards_ITdeel2les4_chipsets.js
    "II.4 – Chipsets en bussen": (typeof kaarten_IT_deel2_les4 !== "undefined" ? kaarten_IT_deel2_les4 : ontbreekt("flashcards_ITdeel2les4_chipsets.js")),
    // kaarten staan in flashcards_ITdeel2les5_magnetisch.js
    "II.5 – Magnetische opslag": (typeof kaarten_IT_deel2_les5 !== "undefined" ? kaarten_IT_deel2_les5 : ontbreekt("flashcards_ITdeel2les5_magnetisch.js")),
    // kaarten staan in flashcards_ITdeel2les6_optisch.js
    "II.6 – Optische geheugens en leesgeheugens": (typeof kaarten_IT_deel2_les6 !== "undefined" ? kaarten_IT_deel2_les6 : ontbreekt("flashcards_ITdeel2les6_optisch.js")),
    // kaarten staan in flashcards_ITdeel2les7_poorten.js
    "II.7 – Poorten": (typeof kaarten_IT_deel2_les7 !== "undefined" ? kaarten_IT_deel2_les7 : ontbreekt("flashcards_ITdeel2les7_poorten.js")),
    "II.8 – Randapparatuur": (typeof kaarten_IT_deel2_les8 !== "undefined" ? kaarten_IT_deel2_les8 : ontbreekt("flashcards_ITdeel2les8_randapparatuur.js")),
    // kaarten staan in flashcards_ITdeel3les1_software.js
    "III.1 – Software": (typeof kaarten_IT_deel3_les1 !== "undefined" ? kaarten_IT_deel3_les1 : ontbreekt("flashcards_ITdeel3les1_software.js")),
    // kaarten staan in flashcards_ITdeel5les1_introductie.js
    "V.1 – Introductie OS": (typeof kaarten_IT_deel5_les1 !== "undefined" ? kaarten_IT_deel5_les1 : ontbreekt("flashcards_ITdeel5les1_introductie.js")),
    // kaarten staan in flashcards_ITdeel5les2_processen.js
    "V.2 – Processen en threads": (typeof kaarten_IT_deel5_les2 !== "undefined" ? kaarten_IT_deel5_les2 : ontbreekt("flashcards_ITdeel5les2_processen.js")),
    // kaarten staan in flashcards_ITdeel5les3_geheugen.js
    "V.3 – Geheugenbeheer": (typeof kaarten_IT_deel5_les3 !== "undefined" ? kaarten_IT_deel5_les3 : ontbreekt("flashcards_ITdeel5les3_geheugen.js")),
  },
  "Data Essentials": {
    // voorlopig 5 dummykaarten, worden later vervangen door echte kaarten uit de cursus
    "H1 – Dummykaarten": [
      { v: "Dummykaart 1: wat is een primaire sleutel?", a: "Een veld dat elke rij in een tabel uniek identificeert.", o: "Dummy" },
      { v: "Dummykaart 2: met welk SQL-commando haal je gegevens op?", a: "SELECT", o: "Dummy" },
      { v: "Dummykaart 3: hoe heet een rij in een tabel ook wel?", a: "Een record.", o: "Dummy" },
      { v: "Dummykaart 4: hoe heet een kolom in een tabel ook wel?", a: "Een veld (attribuut).", o: "Dummy" },
      { v: "Dummykaart 5: wat is een vreemde sleutel?", a: "Een veld dat verwijst naar de primaire sleutel van een andere tabel.", o: "Dummy" },
    ],
    // 11 testkaarten: beantwoord ze allemaal fout om het grote duiveltje (10 fout op rij) te testen
    "H2 – Testkaarten duiveltjes": [
      { v: "Testkaart 1: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 1.", o: "Test duiveltjes" },
      { v: "Testkaart 2: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 2.", o: "Test duiveltjes" },
      { v: "Testkaart 3: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 3.", o: "Test duiveltjes" },
      { v: "Testkaart 4: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 4.", o: "Test duiveltjes" },
      { v: "Testkaart 5: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 5.", o: "Test duiveltjes" },
      { v: "Testkaart 6: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 6.", o: "Test duiveltjes" },
      { v: "Testkaart 7: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 7.", o: "Test duiveltjes" },
      { v: "Testkaart 8: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 8.", o: "Test duiveltjes" },
      { v: "Testkaart 9: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 9.", o: "Test duiveltjes" },
      { v: "Testkaart 10: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 10.", o: "Test duiveltjes" },
      { v: "Testkaart 11: beantwoord met \u201cWist ik niet\u201d", a: "Testantwoord 11.", o: "Test duiveltjes" },
    ],
  },
  "Desktop OS": {
    // ===== Deel I: Linux =====
    "I.0 – Linux: introductie": (typeof kaarten_DOS_linux_intro !== "undefined" ? kaarten_DOS_linux_intro : ontbreekt("flashcards_DesktopOS_linux_intro.js")),
    "I.1 – Linux: werkcollege 1": (typeof kaarten_DOS_linux_wc1 !== "undefined" ? kaarten_DOS_linux_wc1 : ontbreekt("flashcards_DesktopOS_linux_wc1.js")),
    "I.2 – Linux: werkcollege 2": (typeof kaarten_DOS_linux_wc2 !== "undefined" ? kaarten_DOS_linux_wc2 : ontbreekt("flashcards_DesktopOS_linux_wc2.js")),
    "I.3 – Linux: werkcollege 3": (typeof kaarten_DOS_linux_wc3 !== "undefined" ? kaarten_DOS_linux_wc3 : ontbreekt("flashcards_DesktopOS_linux_wc3.js")),
    // ===== Deel II: Windows =====
    "II.1 – Windows: werkcollege 1": (typeof kaarten_DOS_windows_wc1 !== "undefined" ? kaarten_DOS_windows_wc1 : ontbreekt("flashcards_DesktopOS_windows_wc1.js")),
    "II.2 – Windows: werkcollege 2": (typeof kaarten_DOS_windows_wc2 !== "undefined" ? kaarten_DOS_windows_wc2 : ontbreekt("flashcards_DesktopOS_windows_wc2.js")),
    "II.3 – Windows: werkcollege 3": (typeof kaarten_DOS_windows_wc3 !== "undefined" ? kaarten_DOS_windows_wc3 : ontbreekt("flashcards_DesktopOS_windows_wc3.js")),
  },
  "Network Essentials": {
    "1 – Networking Today": (typeof kaarten_NET_h1 !== "undefined" ? kaarten_NET_h1 : ontbreekt("flashcards_NET_h1_networkingtoday.js")),
  },
};

/* ===== Vanaf hier hoef je niets aan te passen ===== */
let huidigVak = null;
let gekozenHoofdstukken = [];
let stapel = [];
let index = 0;
let fouten = [];

/* Alles wat onthouden wordt, staat in de browser (localStorage) */
function laad(sleutel, standaard) {
  try { return JSON.parse(localStorage.getItem(sleutel)) || standaard; } catch (e) { return standaard; }
}
function bewaar(sleutel, waarde) {
  try { localStorage.setItem(sleutel, JSON.stringify(waarde)); } catch (e) {}
}

let verborgen = new Set(laad("verborgen", []));   // weggegooide kaarten
let stats = laad("stats", {});                      // per kaart: hoe vaak goed/fout + laatste antwoord
let scores = laad("scores", {});                    // per vak: je laatste scores
let favorieten = new Set(laad("favorieten", []));   // kaarten met een ster
// de rode ster bestaat niet meer (een kaart die niet meer terugkomt, gaat nu in vlammen op): oude gegevens opruimen
try { localStorage.removeItem("rodeSterren"); } catch (e) {}

/* ===== Leitnerbak =====
   Een kaart komt in bak 1 zodra ze moeilijk wordt of een ster krijgt, en blijft erin
   (ook als ze niet meer moeilijk is of de ster weg is). Per kaart: de bak (1 tot 5) en de dag
   van het laatste antwoord in de Leitnerbak. Een kaart is aan de beurt na 1, 2, 4, 8 of 16 dagen.
   Enkel antwoorden in de Leitner-modus verplaatsen een kaart:
   - aan de beurt: juist = één bak hoger (max. 5), fout = terug naar bak 1;
   - vooruit geoefend (nog niet aan de beurt): fout = terug naar bak 1, juist = niets verandert. */
const LB_DAGEN = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 };
let leitner = laad("leitner", null);
let lbSessie = false;   // true = deze ronde is een ronde van de Leitnerbak
// foute kaarten herhalen? Nooit in een ronde van de Leitnerbak, ook niet als het vinkje na herladen weer aan staat
function herhalenAan() {
  return !lbSessie && !gekozenAantal() && document.getElementById("herhalen").checked;
}
// "Oefen 20 kaarten" / "Oefen 50 kaarten": 0 = niets gekozen (alle kaarten)
function gekozenAantal() {
  const c = document.querySelector('input[name="aantalKeuze"]:checked');
  return c ? Number(c.value) : 0;
}
function vandaagStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dagenTussen(a, b) {
  const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}
// te herhalen binnen "extra" dagen (0 = vandaag, 1 = t.e.m. morgen …)? Nog nooit in de Leitnerbak beantwoord = meteen aan de beurt.
function lbTeHerhalen(e, extra = 0) {
  if (!e.dag) return true;
  return dagenTussen(e.dag, vandaagStr()) + extra >= LB_DAGEN[e.bak];
}
function lbVoegToe(id, dag) {
  if (leitner[id]) return;
  leitner[id] = { bak: 1, dag: dag || null };
  bewaar("leitner", leitner);
}
// de eerste keer: alle kaarten die al moeilijk zijn of een ster hebben, gaan in bak 1
if (leitner === null) {
  leitner = {};
  for (const id in stats) if (stats[id] && stats[id].moeilijk === true) leitner[id] = { bak: 1, dag: null };
  for (const id of favorieten) if (!leitner[id]) leitner[id] = { bak: 1, dag: null };
  bewaar("leitner", leitner);
}
let posities = laad("posities", {});
/* Gelezen / ongelezen wissen (menu): per "vak|hoofdstuk" het tijdstip waarop Anicée het hoofdstuk weer op ongelezen zette.
   Een kaart is gelezen als je ze na dat tijdstip beantwoordde (stats[id].t). Juist/fout (laatst), moeilijk,
   favorieten en de Leitnerbak blijven gewoon staan. */
let gelezenVanaf = laad("gelezenVanaf", {});
function isGelezen(id, hfst) {
  const s = stats[id];
  if (!s || s.laatst === undefined) return false;
  const vanaf = gelezenVanaf[huidigVak + "|" + hfst];
  return !vanaf || (s.t || 0) > vanaf;
}                // waar je gebleven was (enkel zonder schudden)
let hervatbaar = false;                             // huidige ronde onthoudt zijn plaats?

/* Eenmalig: de vaknamen hadden vroeger een icoontje vooraan ("💻 IT Essentials", "🖥️ Desktop OS" …).
   Je voortgang staat nog onder die oude namen; hier wordt ze overgezet naar de namen zonder icoontje.
   Heb je een kaart intussen opnieuw beantwoord, dan blijft dat nieuwe antwoord staan. */
(function migreerVaknamenZonderIcoontje() {
  const ICOON = /^[^\p{L}\p{N}|]+\s/u;                   // icoontje + spatie vooraan de vaknaam
  const zonder = s => s.replace(ICOON, "");
  let gewijzigd = false;
  for (const id of Object.keys(stats)) {
    const n = zonder(id);
    if (n !== id) { if (!stats[n]) stats[n] = stats[id]; delete stats[id]; gewijzigd = true; }
  }
  for (const id of [...verborgen]) {
    const n = zonder(id);
    if (n !== id) { verborgen.delete(id); verborgen.add(n); gewijzigd = true; }
  }
  for (const p of Object.keys(posities)) {
    const n = zonder(p);
    if (n !== p) { if (!posities[n]) posities[n] = zonder(posities[p]); delete posities[p]; gewijzigd = true; }
  }
  for (const v of Object.keys(scores)) {
    const n = zonder(v);
    if (n !== v) { scores[n] = [...scores[v], ...(scores[n] || [])].slice(-20); delete scores[v]; gewijzigd = true; }
  }
  if (gewijzigd) { bewaar("stats", stats); bewaar("verborgen", [...verborgen]); bewaar("posities", posities); bewaar("scores", scores); }
  try {
    const s = sessionStorage.getItem("sessie");
    if (s) { const o = JSON.parse(s); if (o && typeof o.vak === "string" && ICOON.test(o.vak)) { o.vak = zonder(o.vak); sessionStorage.setItem("sessie", JSON.stringify(o)); } }
  } catch (e) {}
})();

/* Eenmalig: voortgang van het oude hoofdstuk "introductie en werkcollege 1" overzetten naar de 2 nieuwe hoofdstukken */
(function migreerLinuxSplitsing() {
  const vak = "Desktop OS|";
  const oud = vak + "I.1 – Linux: introductie en werkcollege 1|";
  if (typeof kaarten_DOS_linux_intro === "undefined") return;
  const introVragen = new Set(kaarten_DOS_linux_intro.map(k => k.v));
  const nieuweSleutel = id => {
    const v = id.slice(oud.length);
    return vak + (introVragen.has(v) ? "I.0 – Linux: introductie" : "I.1 – Linux: werkcollege 1") + "|" + v;
  };
  let gewijzigd = false;
  for (const id of Object.keys(stats)) {
    if (id.startsWith(oud)) { stats[nieuweSleutel(id)] = stats[id]; delete stats[id]; gewijzigd = true; }
  }
  for (const id of [...verborgen]) {
    if (id.startsWith(oud)) { verborgen.delete(id); verborgen.add(nieuweSleutel(id)); gewijzigd = true; }
  }
  for (const p of Object.keys(posities)) {
    if (p.includes("introductie en werkcollege 1")) { delete posities[p]; gewijzigd = true; }
  }
  if (gewijzigd) { bewaar("stats", stats); bewaar("verborgen", [...verborgen]); bewaar("posities", posities); }
})();

/* Eenmalig: de icoontjes (🖼️ ⚠️ …) zijn uit de vragen gehaald. De app herkent een kaart aan de tekst
   van de vraag, dus je voortgang wordt hier overgezet naar de vraag zonder icoontje. */
(function migreerZonderIcoontjes() {
  const ICOON = /\s?(?:\u{1F5BC}|\u26A0|\u{1F4C4}|\u267B|\u{1F4CB}|\u{1F389}|\u{1F5D1}|\u2B50)\uFE0F?\s?/gu;
  const zonder = s => s.replace(ICOON, m => (m.length > 2 && /^\s/.test(m) && /\s$/.test(m)) ? " " : "");
  let gewijzigd = false;
  for (const id of Object.keys(stats)) {
    const n = zonder(id);
    if (n !== id) { if (!stats[n]) stats[n] = stats[id]; delete stats[id]; gewijzigd = true; }
  }
  for (const id of [...verborgen]) {
    const n = zonder(id);
    if (n !== id) { verborgen.delete(id); verborgen.add(n); gewijzigd = true; }
  }
  for (const p of Object.keys(posities)) {
    const n = zonder(posities[p]);
    if (n !== posities[p]) { posities[p] = n; gewijzigd = true; }
  }
  if (gewijzigd) { bewaar("stats", stats); bewaar("verborgen", [...verborgen]); bewaar("posities", posities); }
  try {
    const s = sessionStorage.getItem("sessie");
    if (s && zonder(s) !== s) sessionStorage.setItem("sessie", zonder(s));
  } catch (e) {}
})();

function bewaarVerborgen() { bewaar("verborgen", [...verborgen]); }

function wasFout(id) { return stats[id] && stats[id].laatst === false; }

function kaartId(vak, hfst, kaart) {
  return vak + "|" + hfst + "|" + kaart.v;
}

function toonScherm(id) {
  document.querySelectorAll(".scherm").forEach(s => s.classList.remove("actief"));
  document.getElementById(id).classList.add("actief");
  if (id !== "schermOefenen") document.documentElement.classList.remove("ov-vast");   // pagina weer gewoon scrollbaar
  bewaarSessie();
}

/* ===== Bij vernieuwen (refresh) blijf je op hetzelfde scherm =====
   Bewaard in sessionStorage: blijft bestaan zolang dit tabblad open is. */
function bewaarSessie() {
  try {
    const actief = document.querySelector(".scherm.actief");
    const s = { scherm: actief ? actief.id : "schermVak", vak: huidigVak, hfst: gekozenHoofdstukken };
    if (s.scherm === "schermHoofdstuk") s.aangevinkt = aangevinkteHoofdstukken();
    if (s.scherm === "schermOefenen") {
      s.stapel = stapel.map(k => [k.hfst, k.v, k.herhaling || 0]);
      s.fouten = fouten.map(k => [k.hfst, k.v, k.herhaling || 0]);
      s.index = index;
      s.hervatbaar = hervatbaar;
      s.kans = [...kansMoeilijk];      // ook na herladen blijft het dezelfde sessie
      s.gezien = [...sessieGezien];
      s.tel = [...herhaalTeller];
      s.lb = lbSessie;
    }
    sessionStorage.setItem("sessie", JSON.stringify(s));
  } catch (e) {}
}

function herstelSessie() {
  let s = null;
  try { s = JSON.parse(sessionStorage.getItem("sessie")); } catch (e) {}
  if (!s || !s.vak || !vakken[s.vak] || s.scherm === "schermVak") return;
  gekozenHoofdstukken = (s.aangevinkt || s.hfst || []).filter(h => vakken[s.vak][h]);
  kiesVak(s.vak);
  if (s.scherm === "schermWeggegooid") { toonWeggegooid(); return; }
  if (s.scherm !== "schermOefenen" || !s.stapel) return;
  // de ronde opnieuw opbouwen, kaart per kaart, in dezelfde volgorde
  const zoek = ([hfst, v, herhaling]) => {
    const k = (vakken[s.vak][hfst] || []).find(x => x.v === v);
    if (!k || verborgen.has(kaartId(s.vak, hfst, k))) return null;
    return herhaling ? { ...k, hfst, herhaling } : { ...k, hfst };
  };
  const kaarten = s.stapel.map(zoek).filter(Boolean);
  if (kaarten.length === 0) return;
  gekozenHoofdstukken = (s.hfst || []).filter(h => vakken[s.vak][h]);
  stapel = kaarten;
  fouten = (s.fouten || []).map(zoek).filter(Boolean);
  index = Math.min(Math.max(s.index || 0, 0), stapel.length - 1);
  acties = [];
  hervatbaar = !!s.hervatbaar;
  kansMoeilijk = new Set(s.kans || []);
  sessieGezien = new Set(s.gezien || []);
  herhaalTeller = new Map(s.tel || []);
  lbSessie = !!s.lb;
  reeks = 0;
  foutReeks = 0;
  toonScherm("schermOefenen");
  toonKaart();
}

/* ===== Eigen pop-ups (in plaats van alert/confirm van de browser) =====
   In Consolas en de zwart-witte kleuren van VS Code. melding() toont een boodschap met OK;
   bevestig() vraagt "zeker?" en geeft true (bevestigd) of false (annuleren). Enter = OK, Esc = annuleren. */
function popup(tekst, knoppen) {
  return new Promise(klaar => {
    document.getElementById("popup")?.remove();
    const laag = document.createElement("div");
    laag.id = "popup";
    laag.innerHTML = `<div class="popup-venster" role="dialog" aria-modal="true">
        <div class="popup-titel">Anicée's Flashcards</div>
        <div class="popup-tekst"></div>
        <div class="popup-knoppen"></div>
      </div>`;
    laag.querySelector(".popup-tekst").textContent = tekst;
    const rij = laag.querySelector(".popup-knoppen");
    const sluit = waarde => { document.removeEventListener("keydown", toets, true); laag.remove(); klaar(waarde); };
    for (const k of knoppen) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = k.tekst; b.className = k.hoofd ? "popup-hoofd" : "popup-gewoon";
      b.onclick = () => sluit(k.waarde);
      rij.appendChild(b);
    }
    const toets = e => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); sluit(knoppen.length > 1 ? false : true); }
      else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); sluit(true); }
      else e.stopPropagation();   // sneltoetsen van de kaarten (spatie, pijlen, Z, W) niet laten doorgaan
    };
    document.addEventListener("keydown", toets, true);
    laag.addEventListener("click", e => { if (e.target === laag) sluit(knoppen.length > 1 ? false : true); });
    document.body.appendChild(laag);
    rij.querySelector(".popup-hoofd")?.focus();
  });
}
function melding(tekst) { return popup(tekst, [{ tekst: "OK", waarde: true, hoofd: true }]); }
function bevestig(tekst, ja = "OK") {
  return popup(tekst, [{ tekst: "Annuleren", waarde: false }, { tekst: ja, waarde: true, hoofd: true }]);
}

/* ===== Vaknamen op het scherm =====
   De vaknamen in de code hebben geen icoontje meer (oude voortgang wordt bovenaan overgezet).
   Op het scherm tonen we de naam met het academiejaar. */
const ACADEMIEJAAR = "2026-27";   // getoond achter elke vaknaam
// vaknaam om te tonen: een eventueel icoontje vooraan weg (enkel als het geen letter of cijfer is), plus het academiejaar
function vakZonderEmoji(vak) { return vak.replace(/^[^\p{L}\p{N}]+\s/u, "") + ` (${ACADEMIEJAAR})`; }

// knop- of titeltekst: enkel de naam, zonder emoji
function vakLabelHTML(vak) {
  return maakVeilig(vakZonderEmoji(vak));
}

function toonVakken() {
  const lijst = document.getElementById("vakLijst");
  lijst.innerHTML = "";
  for (const vak in vakken) {
    const knop = document.createElement("button");
    knop.className = "licht vak-knop";
    knop.innerHTML = vakLabelHTML(vak);
    // vanuit de lijst met vakken (ook na het opstarten): alle hoofdstukken aangevinkt (dan zie je meteen
    // hoeveel er in de Leitnerbak zit) en "Foute kaarten herhalen" aan. Een Leitner-ronde herhaalt nooit.
    knop.onclick = () => {
      gekozenHoofdstukken = Object.keys(vakken[vak]);
      document.getElementById("herhalen").checked = true;
      try { sessionStorage.setItem("herhalen", "ja"); } catch (e) {}
      kiesVak(vak);
    };
    lijst.appendChild(knop);
  }
  if (ontbrekendeBestanden.length) {
    const p = document.createElement("p");
    p.style.cssText = "color:#f5a623;text-align:left;font-size:.9em";
    p.textContent = "Niet gevonden: " + ontbrekendeBestanden.join(", ") + " — zet deze bestanden in dezelfde map als index.html en druk Ctrl+F5.";
    lijst.appendChild(p);
  }
}

function kiesVak(vak) {
  huidigVak = vak;
  document.getElementById("vakTitel").innerHTML = vakLabelHTML(vak);
  document.getElementById("alles").checked = false;
  const lijst = document.getElementById("hoofdstukLijst");
  lijst.innerHTML = "";
  let aantalWeg = 0;

  for (const hfst in vakken[vak]) {
    const kaarten = vakken[vak][hfst];
    const weg = kaarten.filter(k => verborgen.has(kaartId(vak, hfst, k))).length;
    // % juist/fout van het totaal aantal kaarten, op basis van je laatste antwoord per kaart
    // (weggegooide kaarten tellen niet mee)
    const actief = kaarten.filter(k => !verborgen.has(kaartId(vak, hfst, k)));
    const goedAantal = actief.filter(k => { const st = stats[kaartId(vak, hfst, k)]; return st && st.laatst === true; }).length;
    const foutAantal = actief.filter(k => wasFout(kaartId(vak, hfst, k))).length;
    const beantwoord = actief.filter(k => isGelezen(kaartId(vak, hfst, k), hfst)).length;   // gelezen (na "gelezen wissen" weer 0)
    const pct = n => actief.length ? Math.round(n / actief.length * 100) : 0;
    aantalWeg += weg;
    const aangevinkt = gekozenHoofdstukken.includes(hfst) ? "checked" : "";
    lijst.innerHTML += `
      <label class="hoofdstuk">
        <input type="checkbox" value="${hfst}" ${aangevinkt}>
        <span class="hfst-naam">${hfst}</span>
        <small>
          <span class="hfst-teller" title="beantwoord / totaal (leeg = nog niet beantwoord, rood = fout, groen = juist)">
            <span class="ht-getal">${beantwoord} / ${actief.length}</span>
            <span class="hfst-balk"><span class="hb-fout" style="width:${pct(foutAantal)}%"></span><span class="hb-juist" style="width:${pct(goedAantal)}%"></span></span>
          </span>
        </small>
      </label>`;
  }

  // "Alle hoofdstukken selecteren" aangevinkt als alle hoofdstukken aangevinkt zijn
  const vakjes = [...lijst.querySelectorAll("input")];
  document.getElementById("alles").checked = vakjes.length > 0 && vakjes.every(c => c.checked);

  const terug = document.getElementById("terugzetten");
  terug.style.display = aantalWeg ? "block" : "none";
  if (terug.parentElement.classList.contains("knop-rij")) terug.parentElement.style.display = aantalWeg ? "" : "none";   // ook het vraagteken ernaast
  terug.textContent = `${aantalWeg} weggegooide kaart${aantalWeg === 1 ? "" : "en"} bekijken`;
  telFavorieten();
  telLeitner();
  pasAantalToe();

  toonScherm("schermHoofdstuk");
}

/* ---------- Verderzetten waar je gebleven was ---------- */
// sleutel = vak + de aangevinkte hoofdstukken (elke combinatie onthoudt zijn eigen plaats)
function wisGelezen(knop) {
  const hfst = aangevinkteHoofdstukken();
  if (!hfst.length) { melding("Vink eerst de hoofdstukken aan die je opnieuw wil lezen."); return; }
  if (knop.classList.contains("wacht")) return;        // tijdens het aftellen telt een tik niet
  if (!knop.classList.contains("zeker")) {            // 1ste tik: 2 seconden aftellen, dan pas bevestigen
    knop.classList.add("wacht");
    let n = 2; knop.textContent = `Zeker? (${n})`;
    clearInterval(knop._tel); clearTimeout(knop._terug);
    knop._tel = setInterval(() => {
      n--;
      if (n > 0) { knop.textContent = `Zeker? (${n})`; return; }
      clearInterval(knop._tel);
      knop.classList.remove("wacht"); knop.classList.add("zeker");
      knop.textContent = "Ja, wis gelezen / ongelezen";
      knop._terug = setTimeout(() => wisKnopTerug(knop), 5000);
    }, 1000);
    return;
  }
  const nu = Date.now();                                // 2de tik: wissen
  for (const h of hfst) gelezenVanaf[huidigVak + "|" + h] = nu;
  bewaar("gelezenVanaf", gelezenVanaf);
  // verderzetten waar je was: voor deze hoofdstukken weer bij de eerste kaart beginnen
  for (const sl of Object.keys(posities))
    if (sl.startsWith(huidigVak + "|") && hfst.some(h => sl.slice(huidigVak.length + 1).split("+").includes(h))) delete posities[sl];
  bewaar("posities", posities);
  wisKnopTerug(knop);
  kiesVak(huidigVak);                                   // tellers in het menu opnieuw tekenen
  document.querySelectorAll("#hoofdstukLijst input").forEach(c => { c.checked = hfst.includes(c.value); });
  const vakjes = [...document.querySelectorAll("#hoofdstukLijst input")];
  document.getElementById("alles").checked = vakjes.length > 0 && vakjes.every(c => c.checked);
  telLeitner();
}
function wisKnopTerug(knop) {
  clearTimeout(knop._terug); clearInterval(knop._tel);
  knop.classList.remove("zeker", "wacht"); knop.textContent = "Gelezen / ongelezen wissen";
}
document.addEventListener("click", e => {             // ergens anders tikken: niets wissen
  const k = document.getElementById("gelezenWissen");
  if (k && (k.classList.contains("zeker") || k.classList.contains("wacht")) && !k.contains(e.target)) wisKnopTerug(k);
});

/* Rest van één hoofdstuk naar de Leitnerbak: nog niet gelezen, fout of moeilijk (en nog niet in de Leitnerbak).
   Juiste en weggegooide kaarten niet. Bevestigen: 1ste tik, 2 s wachten (aftellen), dan pas telt de 2de tik. */
const REST_TEKST = "Gooi de rest in de Leitnerbak";
function restKaarten() {
  const hfst = aangevinkteHoofdstukken();
  if (hfst.length !== 1 || !huidigVak) return null;
  const h = hfst[0], ids = [];
  for (const k of vakken[huidigVak][h] || []) {
    const id = kaartId(huidigVak, h, k), s = stats[id];
    if (verborgen.has(id) || leitner[id]) continue;
    if (!isGelezen(id, h) || (s && (s.laatst === false || s.moeilijk === true))) ids.push(id);
  }
  return ids;
}
function zetRestKnop() {
  const knop = document.getElementById("restNaarLb");
  if (!knop || knop.classList.contains("wacht") || knop.classList.contains("zeker")) return;
  const ids = restKaarten();
  knop.classList.toggle("uit", ids === null || ids.length === 0);
  knop.textContent = REST_TEKST + (ids && ids.length ? ` (${ids.length})` : "");
}
function restNaarLeitner(knop) {
  const ids = restKaarten();
  if (ids === null) { melding("Vink precies één hoofdstuk aan om de rest ervan naar de Leitnerbak te zetten."); return; }
  if (!ids.length) { melding("Er zijn geen kaarten meer om naar de Leitnerbak te zetten in dit hoofdstuk."); return; }
  if (knop.classList.contains("wacht")) return;             // tijdens het aftellen telt een tik niet
  if (!knop.classList.contains("zeker")) {                  // 1ste tik: 2 seconden aftellen
    knop.classList.add("wacht");
    let n = 2; knop.textContent = `Zeker? (${n})`;
    clearInterval(knop._tel); clearTimeout(knop._terug);
    knop._tel = setInterval(() => {
      n--;
      if (n > 0) { knop.textContent = `Zeker? (${n})`; return; }
      clearInterval(knop._tel);
      knop.classList.remove("wacht"); knop.classList.add("zeker");
      knop.textContent = `Ja, zet ${ids.length} ${ids.length === 1 ? "kaart" : "kaarten"} erin`;
      knop._terug = setTimeout(() => restKnopTerug(knop), 5000);
    }, 1000);
    return;
  }
  for (const id of ids) leitner[id] = { bak: 1, dag: null };   // 2de tik: in bak 1, meteen aan de beurt
  bewaar("leitner", leitner);
  restKnopTerug(knop);
  telLeitner();
  melding(`${ids.length} ${ids.length === 1 ? "kaart staat" : "kaarten staan"} nu in bak 1 van de Leitnerbak.`);
}
function restKnopTerug(knop) {
  clearInterval(knop._tel); clearTimeout(knop._terug);
  knop.classList.remove("wacht", "zeker");
  zetRestKnop();
}
document.addEventListener("click", e => {             // ergens anders tikken: niets doen
  const k = document.getElementById("restNaarLb");
  if (k && (k.classList.contains("wacht") || k.classList.contains("zeker")) && !k.contains(e.target)) restKnopTerug(k);
});

function aangevinkteHoofdstukken() {
  return [...document.querySelectorAll("#hoofdstukLijst input:checked")].map(c => c.value);
}
function positieSleutel(hoofdstukken = gekozenHoofdstukken) {
  return huidigVak + "|" + hoofdstukken.join("+");
}
// alle kaarten van de hoofdstukken in volgorde van je js-bestanden (zonder filters)
function volledigeVolgorde(hoofdstukken) {
  return hoofdstukken.flatMap(h => vakken[huidigVak][h].map(k => kaartId(huidigVak, h, k)));
}
// zoekt in de stapel de kaart waar je was; is die er niet meer (weggegooid, gefilterd),
// dan de eerstvolgende kaart die er wel nog is
function hervatIndex() {
  const id = posities[positieSleutel()];
  if (!id) return 0;
  const volgorde = volledigeVolgorde(gekozenHoofdstukken);
  const plaats = volgorde.indexOf(id);
  if (plaats < 0) return 0;
  const i = stapel.findIndex(k => volgorde.indexOf(kaartId(huidigVak, k.hfst, k)) >= plaats);
  return i < 0 ? 0 : i;
}

function toonGeschiedenis() {
  const vak = document.getElementById("geschiedenis");
  if (!vak) return;   // het blok "Je laatste scores" staat niet meer op de pagina
  const lijst = (scores[huidigVak] || []).slice(-5).reverse();
  if (lijst.length === 0) { vak.style.display = "none"; return; }
  vak.style.display = "block";
  vak.innerHTML = "<h3>Je laatste scores</h3>" +
    lijst.map(s => `<div><span>${s.datum}</span><b>${s.goed} / ${s.totaal}</b></div>`).join("") +
    `<button class="terug" onclick="wisVoortgang()">Voortgang van dit vak wissen</button>`;
}

async function wisVoortgang() {
  if (!(await bevestig("Alle scores en foute kaarten van dit vak wissen?", "Wissen"))) return;
  delete scores[huidigVak];
  for (const id in stats) if (id.startsWith(huidigVak + "|")) delete stats[id];
  bewaar("scores", scores);
  bewaar("stats", stats);
  kiesVak(huidigVak);
}

function vinkAlles(aan) {
  document.querySelectorAll("#hoofdstukLijst input").forEach(c => c.checked = aan);
  telFavorieten();
  telLeitner();
}

/* ===== Favorieten: een ster rechtsboven op de kaart ===== */
// hoeveel favorieten er zijn in de aangevinkte hoofdstukken (weggegooide kaarten niet meegeteld)
function telFavorieten() {
  telExamen();
  const el = document.getElementById("favAantal");
  if (!el || !huidigVak) return;
  let n = 0;
  for (const h of aangevinkteHoofdstukken())
    for (const k of vakken[huidigVak][h] || []) {
      const id = kaartId(huidigVak, h, k);
      if (favorieten.has(id) && !verborgen.has(id)) n++;
    }
  el.textContent = `(${n})`;
}
// hoeveel examenvragen (roze kaarten) er in de aangevinkte hoofdstukken zitten; de keuze enkel tonen bij een vak met examenvragen (Anicée)
function telExamen() {
  const el = document.getElementById("exAantal"), optie = document.getElementById("examenOptie");
  if (!el || !optie || !huidigVak) return;
  const heeft = Object.values(vakken[huidigVak]).some(lijst => (lijst || []).some(k => k.examen === true));
  optie.style.display = heeft ? "" : "none";
  if (!heeft && optie.querySelector("input").checked)   // ander vak zonder examenvragen: terug naar "Alle kaarten"
    document.querySelectorAll('input[name="oefKeuze"]').forEach(x => { x.checked = (x.value === "alles"); });
  let n = 0;
  for (const h of aangevinkteHoofdstukken())
    for (const k of vakken[huidigVak][h] || []) {
      if (k.examen === true && !verborgen.has(kaartId(huidigVak, h, k))) n++;
    }
  el.textContent = `(${n})`;
}
// de ster op beide kanten van de kaart: leeg = geen favoriet, vol = favoriet
function zetSter() {
  const kaart = stapel[index];
  if (!kaart) return;
  const id = kaartId(huidigVak, kaart.hfst, kaart);
  const aan = favorieten.has(id);
  document.querySelectorAll("#kaart .ster").forEach(s => {
    s.classList.toggle("aan", aan);
    s.setAttribute("aria-pressed", aan ? "true" : "false");
    s.title = "Favoriet aan of uit (S)";
  });
}
function wisselFavoriet(e) {
  if (e) { e.stopPropagation(); if (e.currentTarget && e.currentTarget.blur) e.currentTarget.blur(); }   // de kaart niet omdraaien
  const kaart = stapel[index];
  if (!kaart) return;
  const id = kaartId(huidigVak, kaart.hfst, kaart);
  if (favorieten.has(id)) favorieten.delete(id); else { favorieten.add(id); lbVoegToe(id, vandaagStr()); }   // ster: in bak 1, aan de beurt vanaf morgen
  bewaar("favorieten", [...favorieten]);
  zetSter();
}

/* ===== Leitnerbak in het menu: per bak hoeveel te herhalen en hoeveel in totaal,
   voor de aangevinkte hoofdstukken (weggegooide kaarten niet meegeteld) ===== */
// roze knop: meteen de Leitnerbak oefenen voor de aangevinkte hoofdstukken.
// Daarna staat het menu terug zoals het was (de andere keuzes tellen bij de Leitnerbak niet mee).
function startLeitner() {
  const lb = document.getElementById("leitnerAan");
  lb.checked = true; zetLeitnerModus(true);
  try { startOefenen(); }
  finally { lb.checked = false; zetLeitnerModus(false); pasAantalToe(); }
}
function telLeitner() {
  const el = document.getElementById("lbInfo");
  if (!huidigVak || !el) return;
  const hfst = aangevinkteHoofdstukken();
  zetRestKnop();
  if (hfst.length === 0) { el.textContent = ""; return; }   // geen hoofdstuk aangevinkt: geen tekst naast de knop
  let nu = 0, totaal = 0;
  for (const h of hfst)
    for (const k of vakken[huidigVak][h] || []) {
      const id = kaartId(huidigVak, h, k);
      const e = leitner[id];
      if (!e || verborgen.has(id)) continue;
      totaal++;
      if (lbTeHerhalen(e)) nu++;
    }
  el.textContent = totaal === 0 ? "(leeg)" : `(vandaag ${nu} ${nu === 1 ? "kaart" : "kaarten"})`;
  zetRestKnop();
}
// Leitnerbak aan: de andere keuzes worden grijs (ze tellen niet mee) en schudden / herhalen gaan uit.
// Leitnerbak weer uit: alles terug zoals het stond.
const lbVinkjes = ["fNieuw", "fFout", "fJuist", "schudden", "herhalen"];
let vinkjesVoorLb = null;
function zetLeitnerModus(aan) {
  const grijs = [...lbVinkjes.map(id => document.getElementById(id)), ...document.querySelectorAll('input[name="oefKeuze"]')];
  if (aan && vinkjesVoorLb === null) {
    vinkjesVoorLb = {};
    lbVinkjes.forEach(id => { vinkjesVoorLb[id] = document.getElementById(id).checked; });
    document.getElementById("schudden").checked = false;
    document.getElementById("herhalen").checked = false;
  } else if (!aan && vinkjesVoorLb !== null) {
    lbVinkjes.forEach(id => { document.getElementById(id).checked = vinkjesVoorLb[id]; });
    vinkjesVoorLb = null;
  }
  grijs.forEach(el => { el.disabled = aan; el.closest("label").classList.toggle("grijs", aan); });
}
document.getElementById("leitnerAan").addEventListener("change", e => zetLeitnerModus(e.target.checked));
// bij het openen staat de Leitnerbak uit (ook als de browser bij herladen oude vinkjes terugzet)
const lbStart = () => {
  vinkjesVoorLb = null;
  document.getElementById("leitnerAan").checked = false;
  zetLeitnerModus(false);
};
lbStart();
window.addEventListener("pageshow", lbStart);

/* ===== Filter: nog niet beantwoord / fout / juist ===== */
function statusVan(id) {
  const st = stats[id];
  if (!st || st.laatst === undefined) return "nieuw";
  return st.laatst ? "juist" : "fout";
}

function gekozenFilters() {
  return {
    nieuw: document.getElementById("fNieuw").checked,
    fout:  document.getElementById("fFout").checked,
    juist: document.getElementById("fJuist").checked,
  };
}

/* ===== Weggegooide kaarten bekijken en kiezen wat terug mag ===== */
function toonWeggegooid() {
  const lijst = document.getElementById("wegLijst");
  let html = "";

  for (const hfst in vakken[huidigVak]) {
    const weg = vakken[huidigVak][hfst].filter(k => verborgen.has(kaartId(huidigVak, hfst, k)));
    if (weg.length === 0) continue;
    html += `<h3 class="weg-hoofdstuk">${hfst} <small>(${weg.length})</small></h3><div class="weg-raster">`;
    for (const k of weg) {
      const id = kaartId(huidigVak, hfst, k);
      html += `
        <label class="weg-kaart">
          <input type="checkbox" data-id="${encodeURIComponent(id)}" onchange="telGeselecteerd()">
          <span>
            <span class="weg-vraag">${k.img ? " " : ""}${maakVeilig(k.v)}</span>
            <span class="weg-antwoord">${maakVeilig(k.a)}</span>
            <span class="weg-bron" data-vraag="${encodeURIComponent(k.v)}">bestand zoeken…</span>
          </span>
        </label>`;
    }
    html += `</div>`;
  }
  lijst.innerHTML = html || `<p class="hint">Je hebt geen weggegooide kaarten in dit vak.</p>`;
  telGeselecteerd();
  toonScherm("schermWeggegooid");
  vulBronnenIn();
}

/* Bij elke weggegooide kaart tonen in welk .js-bestand en op welke regel ze staat,
   zodat je ze daar manueel kan aanpassen of verwijderen.
   De app leest daarvoor zelf de geladen scriptbestanden in. Dat lukt alleen via
   een webadres (bv. Live Server), niet als je index.html rechtstreeks opent (file://). */
const bestandTekst = {};   // cache: bestandsnaam -> inhoud

async function laadScripts() {
  const namen = [...document.scripts].map(sc => sc.getAttribute("src")).filter(Boolean);
  await Promise.all(namen.map(async naam => {
    if (naam.split("?")[0] in bestandTekst) return;
    try {
      const r = await fetch(naam);
      bestandTekst[naam.split("?")[0]] = r.ok ? await r.text() : null;   // zonder ?v=… in de lijst
    } catch (e) { bestandTekst[naam.split("?")[0]] = null; }
  }));
}

// zoekt in welk bestand en op welke regel een vraag staat (null als niet gevonden)
function bronVan(vraag) {
  const zoek = "v: " + JSON.stringify(vraag);
  for (const naam in bestandTekst) {
    const tekst = bestandTekst[naam];
    if (!tekst) continue;
    let pos = tekst.indexOf(zoek);
    if (pos === -1) pos = tekst.indexOf(vraag);
    if (pos === -1) continue;
    return { naam, regel: tekst.slice(0, pos).split("\n").length };
  }
  return null;
}

async function vulBronnenIn() {
  await laadScripts();
  const gelukt = Object.values(bestandTekst).some(t => t);
  document.querySelectorAll(".weg-bron").forEach(el => {
    const vraag = decodeURIComponent(el.dataset.vraag);
    if (!gelukt) {
      el.textContent = "open de app via Live Server om het bestand en de regel te zien";
      return;
    }
    const bron = bronVan(vraag);
    if (bron) {
      el.textContent = ` ${bron.naam} · regel ${bron.regel}`;
      el.title = "Open dit bestand in VS Code en druk Ctrl+G om naar de regel te springen";
    } else {
      el.textContent = "niet gevonden in de bestanden";
    }
  });
}

/* Lijst van alle weggegooide kaarten van dit vak als tekst, per bestand gegroepeerd.
   Die kan je kopiëren en in de chat plakken, zodat ze uit de js-bestanden verwijderd kunnen worden. */
async function maakWegLijstTekst() {
  await laadScripts();
  const perBestand = {};
  let aantal = 0;
  for (const hfst in vakken[huidigVak]) {
    for (const k of vakken[huidigVak][hfst]) {
      if (!verborgen.has(kaartId(huidigVak, hfst, k))) continue;
      const bron = bronVan(k.v);
      const sleutel = bron ? bron.naam : `(bestand onbekend – ${hfst})`;
      (perBestand[sleutel] = perBestand[sleutel] || []).push({ regel: bron ? bron.regel : null, v: k.v });
      aantal++;
    }
  }
  let tekst = `Weggegooide kaarten – ${huidigVak} (${aantal})\n` +
              `Verwijder deze kaarten uit de js-bestanden:\n`;
  for (const naam in perBestand) {
    tekst += `\n${naam}\n`;
    for (const k of perBestand[naam].sort((x, y) => (x.regel || 0) - (y.regel || 0)))
      tekst += `- ${k.regel ? "regel " + k.regel + ": " : ""}${k.v}\n`;
  }
  return tekst;
}

async function kopieerWegLijst() {
  const knop = document.getElementById("kopieerKnop");
  const tekst = await maakWegLijstTekst();
  try {
    await navigator.clipboard.writeText(tekst);
    knop.textContent = "✓ Gekopieerd";
  } catch (e) {
    // kopiëren niet toegelaten? dan als tekstbestand downloaden
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([tekst], { type: "text/plain" }));
    a.download = "weggegooide-kaarten.txt";
    a.click();
    knop.textContent = "✓ Gedownload als weggegooide-kaarten.txt";
  }
  setTimeout(() => { knop.textContent = "Lijst kopiëren"; }, 3000);
}

/* tekens als < en > in vragen (bv. "<h1>") tonen in plaats van uitvoeren */
function maakVeilig(tekst) {
  const d = document.createElement("div");
  d.textContent = tekst;
  return d.innerHTML;
}

function telGeselecteerd() {
  const n = document.querySelectorAll("#wegLijst input:checked").length;
  const knop = document.getElementById("wegKnop");
  knop.disabled = n === 0;
  knop.textContent = n ? `${n} kaart${n === 1 ? "" : "en"} terugzetten` : "Vink kaarten aan om terug te zetten";
}

function zetGeselecteerdTerug() {
  document.querySelectorAll("#wegLijst input:checked")
    .forEach(c => verborgen.delete(decodeURIComponent(c.dataset.id)));
  bewaarVerborgen();
  // nog kaarten over? dan blijf je in de lijst, anders terug naar de hoofdstukken
  const nogOver = [...verborgen].some(id => id.startsWith(huidigVak + "|"));
  if (nogOver) toonWeggegooid(); else kiesVak(huidigVak);
}

function schud(lijst) {
  for (let i = lijst.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lijst[i], lijst[j]] = [lijst[j], lijst[i]];
  }
  return lijst;
}

/* Oefenkaarten (oefening: true) staan in een apart bestand, maar horen bij een hoofdstuk:
   ze komen achter de laatste kaart van hetzelfde onderwerp, zodat je weet waar in de cursus je zit. */
function voegOefeningenToe(lijst, oef) {
  if (!Array.isArray(lijst) || !Array.isArray(oef)) return;
  for (const k of oef) {
    let i = -1;
    lijst.forEach((x, j) => { if (x.o === k.o) i = j; });
    if (i === -1) lijst.push(k); else lijst.splice(i + 1, 0, k);
  }
}
// keuze oefenkaarten: vierkantjes, maar er staat er altijd precies één aan
// Kies je "Enkel favorieten", dan springen de andere vinkjes naar een standaard om favorieten te bekijken
// (je kan ze daarna nog zelf veranderen). Kies je daarna iets anders, dan springen ze terug zoals ze stonden.
// "Foute kaarten herhalen" blijft zoals het staat: ook favorieten kan je met herhaling oefenen.
const favVinkjes = ["fNieuw", "fFout", "fJuist", "schudden"];
const favStandaard = { fNieuw: true, fFout: true, fJuist: true, schudden: false };
let vinkjesVoorFav = null;   // niet null = "Enkel favorieten" is gekozen
document.querySelectorAll('input[name="oefKeuze"]').forEach(c => c.addEventListener("change", () => {
  const wasFav = vinkjesVoorFav !== null;
  document.querySelectorAll('input[name="oefKeuze"]').forEach(x => { x.checked = (x === c); });
  const isFav = c.value === "fav";
  if (isFav && !wasFav) {
    vinkjesVoorFav = {};
    favVinkjes.forEach(id => { const el = document.getElementById(id); vinkjesVoorFav[id] = el.checked; el.checked = favStandaard[id]; });
  } else if (!isFav && wasFav) {
    favVinkjes.forEach(id => { document.getElementById(id).checked = vinkjesVoorFav[id]; });   // terug zoals het stond
    vinkjesVoorFav = null;
  }
}));
// bij het openen staat "Alle kaarten" altijd aan (ook als de browser bij herladen oude vinkjes terugzet)
const zetOefAlles = () => document.querySelectorAll('input[name="oefKeuze"]').forEach(x => { x.checked = (x.value === "alles"); });
zetOefAlles();
window.addEventListener("pageshow", () => { zetOefAlles(); vinkjesVoorFav = null; });
if (typeof kaarten_WEB_les2_oef !== "undefined") voegOefeningenToe(vakken["Web Essentials"]["2 – HTML media, tabellen & formulieren"], kaarten_WEB_les2_oef);
if (typeof kaarten_WEB_les3_oef !== "undefined") voegOefeningenToe(vakken["Web Essentials"]["3 – CSS-basis, kleuren & typografie"], kaarten_WEB_les3_oef);
if (typeof kaarten_WEB_les5_oef !== "undefined") voegOefeningenToe(vakken["Web Essentials"]["5 – CSS layout: float, flexbox & positioning"], kaarten_WEB_les5_oef);
// zelftesten van Canvas (meerkeuze): ook achter de laatste kaart van hetzelfde onderwerp
if (typeof kaarten_WEB_zelftest !== "undefined") for (const h in kaarten_WEB_zelftest) voegOefeningenToe(vakken["Web Essentials"][h], kaarten_WEB_zelftest[h]);

function startOefenen(kaarten) {
  ovZelfGescrold = false;        // nieuwe ronde: het overzicht volgt weer waar je bent
  herhaalTeller = new Map();   // nieuwe ronde: elke kaart opnieuw tot 3 keer
  const gewoneStart = !kaarten;
  if (!kaarten) {
    gekozenHoofdstukken = [...document.querySelectorAll("#hoofdstukLijst input:checked")].map(c => c.value);
    if (gekozenHoofdstukken.length === 0) { melding("Kies minstens één hoofdstuk."); return; }
    kaarten = gekozenHoofdstukken
      .flatMap(h => vakken[huidigVak][h].map(k => ({ ...k, hfst: h })))
      .filter(k => !verborgen.has(kaartId(huidigVak, k.hfst, k)));
    if (kaarten.length === 0) { melding("Er zijn geen kaarten meer over in deze hoofdstukken."); return; }
    lbSessie = document.getElementById("leitnerAan").checked;
  }
  if (gewoneStart && lbSessie) {
    // Leitnerbak: alle kaarten die vandaag aan de beurt zijn, in de volgorde van de cursus
    // (de andere keuzes tellen dan niet mee)
    kaarten = kaarten.filter(k => leitner[kaartId(huidigVak, k.hfst, k)]);
    if (kaarten.length === 0) { melding("Er zitten nog geen kaarten van deze hoofdstukken in de Leitnerbak. Een kaart komt erin zodra ze moeilijk wordt of je ze een ster geeft."); return; }
    const later = kaarten.map(k => leitner[kaartId(huidigVak, k.hfst, k)]);
    kaarten = kaarten.filter(k => lbTeHerhalen(leitner[kaartId(huidigVak, k.hfst, k)]));
    if (kaarten.length === 0) {
      // wanneer is de volgende kaart aan de beurt?
      const dagen = Math.min(...later.map(e => LB_DAGEN[e.bak] - dagenTussen(e.dag, vandaagStr())));
      melding(`Vandaag zijn er geen kaarten van de Leitnerbak aan de beurt. De volgende kaart ${dagen <= 1 ? "is morgen" : dagen === 2 ? "is overmorgen" : "is over " + dagen + " dagen"} aan de beurt.`);
      return;
    }
  } else if (gewoneStart) {
    // enkel favorieten: de kaarten met een ster (de vinkjes nog niet beantwoord / fout / juist tellen ook mee)
    const enkelFav = ((document.querySelector('input[name="oefKeuze"]:checked') || {}).value) === "fav";
    if (enkelFav) {
      kaarten = kaarten.filter(k => favorieten.has(kaartId(huidigVak, k.hfst, k)));
      if (kaarten.length === 0) { melding("Je hebt nog geen favorieten in deze hoofdstukken. Tik op de ster rechtsboven op een kaart."); return; }
    }
    // filter: nog niet beantwoord / fout / juist
    const wil = gekozenFilters();
    if (!wil.nieuw && !wil.fout && !wil.juist) { melding("Vink minstens één soort kaarten aan."); return; }
    kaarten = kaarten.filter(k => {
      const id = kaartId(huidigVak, k.hfst, k);
      // moeilijke kaarten die nog niet van de stapel zijn, horen bij "Had ik eerder fout" (ook als je ze laatst juist had)
      if (wil.nieuw && !isGelezen(id, k.hfst)) return true;   // nog niet beantwoord, of weer ongelezen na "gelezen wissen"
      if (stats[id] && stats[id].moeilijk === true) return wil.fout;
      return wil[statusVan(id)];
    });
    if (kaarten.length === 0) { melding("Er zijn geen kaarten van die soort in deze hoofdstukken."); return; }
    // oefenkaarten: alles, enkel oefenkaarten of zonder oefenkaarten
    const oefKeuze = (document.querySelector('input[name="oefKeuze"]:checked') || {}).value || "alles";
    if (oefKeuze === "enkel") kaarten = kaarten.filter(k => k.oefening === true);
    if (oefKeuze === "examen") kaarten = kaarten.filter(k => k.examen === true);
    if (kaarten.length === 0) { melding(oefKeuze === "enkel" ? "Er zijn geen oefeningen in deze hoofdstukken." : oefKeuze === "examen" ? "Er zijn geen examenvragen in deze hoofdstukken." : "Er zijn geen kaarten van die soort in deze hoofdstukken."); return; }
  }
  // "Oefen 20/50 kaarten": willekeurig 20 of 50 kaarten uit wat overblijft, maar in de volgorde van de cursus
  const aantal = gewoneStart ? gekozenAantal() : 0;
  const minder = aantal && kaarten.length < aantal ? kaarten.length : 0;
  if (aantal && kaarten.length > aantal) {
    const kies = new Set(schud(kaarten.map((_, i) => i)).slice(0, aantal));
    kaarten = kaarten.filter((_, i) => kies.has(i));
  }
  stapel = [...kaarten];
  const geschud = !aantal && document.getElementById("schudden").checked;
  document.getElementById("schudden").checked = false;   // schudden geldt enkel voor deze ronde
  if (geschud) schud(stapel);
  index = 0;
  fouten = [];
  acties = [];
  reeks = 0;
  foutReeks = 0;
  kansMoeilijk = new Set();
  sessieGezien = new Set();   // nieuwe sessie: nog geen enkele kaart beantwoord
  aantalBeantwoord = 0;
  konijnTegoed = false;
  // niet geschud? dan ga je verder waar je de vorige keer gebleven was
  hervatbaar = gewoneStart && !geschud && !lbSessie && !aantal && ((document.querySelector('input[name="oefKeuze"]:checked') || {}).value) !== "fav";   // favorieten en Leitnerbak: altijd van het begin
  if (hervatbaar) index = hervatIndex();
  toonScherm("schermOefenen");
  toonKaart();
  if (minder) melding(`Er ${minder === 1 ? "is maar 1 kaart: je oefent ze" : "zijn maar " + minder + " kaarten: je oefent ze alle " + minder}.`);
}

/* Telt je laatste antwoord per kaart (over al je sessies), voor de gekozen hoofdstukken.
   Weggegooide kaarten tellen niet mee. Dezelfde telling als op de hoofdstukkenpagina. */
function telJuistFout(hoofdstukken) {
  let juist = 0, fout = 0, totaal = 0;
  for (const hfst of hoofdstukken) {
    for (const k of vakken[huidigVak][hfst] || []) {
      const id = kaartId(huidigVak, hfst, k);
      if (verborgen.has(id)) continue;
      totaal++;
      if (!stats[id]) continue;
      if (stats[id].laatst === true) juist++;
      else if (stats[id].laatst === false) fout++;
    }
  }
  return { juist, fout, totaal, nieuw: totaal - juist - fout };
}

/* Teller bovenaan: je laatste antwoord (over al je sessies) op de kaarten van deze stapel.
   Herhalingen en controles tellen niet apart; weggegooide kaarten tellen niet mee. */
function telStapel() {
  let juist = 0, fout = 0, totaal = 0;
  const gezien = new Set();
  for (const k of stapel) {
    if (k.herhaling) continue;
    const id = kaartId(huidigVak, k.hfst, k);
    if (gezien.has(id) || verborgen.has(id)) continue;
    gezien.add(id);
    totaal++;
    if (!stats[id]) continue;
    if (stats[id].laatst === true) juist++;
    else if (stats[id].laatst === false) fout++;
  }
  return { juist, fout, totaal };
}

/* Links naast de kaart: de stand van de gekozen hoofdstukken (over al je sessies) */
/* Leitnerbak (pc): links waar je zit in de stapel van vandaag, en discreet hoeveel kaarten
   van de gekozen hoofdstukken in de Leitnerbak zitten (alle bakken samen) */
function toonLeitnerStand(el) {
  const gewoon = stapel.filter(k => !k.herhaling).length;
  const hier = Math.max(stapel.slice(0, index + 1).filter(k => !k.herhaling).length, 1);
  let inBak = 0;
  for (const h of gekozenHoofdstukken)
    for (const k of vakken[huidigVak][h] || []) {
      const id = kaartId(huidigVak, h, k);
      if (leitner[id] && !verborgen.has(id)) inBak++;
    }
  el.innerHTML = `
    <div class="stand-titel lb-woord">Leitnerbak</div>
    <div class="stand-rij lb-rij-kaart"><span>Kaart</span><b>${hier} van ${gewoon}</b></div>
    <div class="stand-rij lb-rij-totaal"><span>Totaal in de Leitnerbak</span><b>${inBak}</b></div>`;
}

function toonStand(t) {
  const el = document.getElementById("stand");
  if (!el) return;
  if (lbSessie) { toonLeitnerStand(el); return; }
  const titel = gekozenHoofdstukken.length === 1 ? gekozenHoofdstukken[0] : `${gekozenHoofdstukken.length} hoofdstukken`;
  const pct = n => t.totaal ? (n / t.totaal * 100) : 0;
  el.innerHTML = `
    <div class="stand-titel">${maakVeilig(titel)}</div>
    <div class="stand-rij"><span>Totaal kaarten</span><b>${t.totaal}</b></div>
    <div class="stand-rij"><span>Onbeantwoord</span><b>${t.nieuw}</b></div>
    <div class="stand-rij groen"><span>Juist</span><b>${t.juist}</b></div>
    <div class="stand-rij rood"><span>Fout</span><b>${t.fout}</b></div>
    <div class="stand-balk" title="groen = juist, rood = fout, grijs = nog niet beantwoord">
      <span class="b-juist" style="width:${pct(t.juist)}%"></span><span class="b-fout" style="width:${pct(t.fout)}%"></span>
    </div>`;
}

/* ===== Web Essentials: code in het antwoord tonen zoals in VS Code =====
   Regels met HTML of CSS komen in een donker codeblok met de kleuren van VS Code;
   tags in een gewone zin (bv. "Het <img>-element") krijgen dezelfde kleuren. */
function kleurHTML(s) {   // s is al veilig gemaakt (&lt; en &gt;)
  const st = s.split(/(&lt;!--.*?--&gt;)/);   // commentaar apart (groen)
  if (st.length > 1) return st.map((d, i) => i % 2 ? `<span class="c-com">${d}</span>` : kleurHTML(d)).join("");
  return s.replace(/&lt;(\/?)([a-zA-Z][\w-]*)((?:(?!&gt;).)*?)(\/?)&gt;/g, (m, sl, naam, attrs, zelf) => {
    const a = attrs.replace(/([\w:-]+)(=)("[^"]*"|[^\s"]+)?/g,
      (x, n, is, w) => `<span class="c-attr">${n}</span>${is}${w ? `<span class="c-str">${w}</span>` : ""}`);
    return `<span class="c-punt">&lt;${sl}</span><span class="c-tag">${naam}</span>${a}<span class="c-punt">${zelf}&gt;</span>`;
  });
}
function kleurCSS(s) {
  const c = s.match(/^(.*?)(\s*\/\*.*\*\/\s*)$/);   // commentaar achteraan (groen)
  if (c) return kleurCSS(c[1]) + `<span class="c-com">${c[2]}</span>`;
  let e = s.match(/^(\s*)([^{]+?)(\s*\{\s*)(.+?)(\s*\}\s*)$/);   // regel op één lijn: h1 { color: red; }
  if (e) return `${e[1]}<span class="c-sel">${e[2]}</span><span class="c-punt">${e[3]}</span>${e[4].split(/(?<=;)\s*/).map(d => kleurCSS(d)).join(" ")}<span class="c-punt">${e[5]}</span>`;
  if (/^\s*\}\s*$/.test(s)) return `<span class="c-punt">${s}</span>`;
  if (/^\s*[^\s{}<>:;]+(?:::?[\w-]+)?,\s*$/.test(s) || /^\s*[.#*]?[\w-]*(?:::?[\w-]+)?\s*$/.test(s)) return `<span class="c-sel">${s}</span>`;   // selector op een eigen regel
  let m = s.match(/^(\s*)([^{]+?)(\s*\{\s*)$/);
  if (m) return `${m[1]}<span class="c-sel">${m[2]}</span><span class="c-punt">${m[3]}</span>`;
  m = s.match(/^(\s*)([\w-]+)(\s*:\s*)(.+?)(;)(\s*)$/) || s.match(/^(\s+)([\w-]+)(\s*:\s*)(.+?)()(\s*)$/);
  if (m) return `${m[1]}<span class="c-attr">${m[2]}</span>${m[3]}<span class="c-str">${m[4].replace(/(?<![#\w.-])(-?\d*\.?\d+)(px|rem|em|%|vh|vw|s)?(?![\w])/g, '<span class="c-num">$1$2</span>')}</span>${m[5]}${m[6]}`;
  return s;
}
// ook CSS-regels met een child-combinator (ul > li) of een attribuut met quotes (input[type="text"]) zijn code
function isCodeRegel(r) {
  return /^\s*&lt;/.test(r) || /^\s*[^{}]+\{\s*$/.test(r) || /^\s*[^{}&]+\{[^}]*\}/.test(r) || /^(?![^{]*:\s)\s*(?:[\w.#*:()\[\]=-]|&quot;)+(?:\s*(?:&gt;|[+~,]|\s)\s*(?:[\w.#*:()\[\]=-]|&quot;)+)*\s*\{[^}]*:[^}]*\}/.test(r) || /^\s*\.\.\.\s*$/.test(r) || /^[\w-]+\.html\b/.test(r) || /\/\*.*\*\/\s*$/.test(r) || /^\s*\/[*/]/.test(r) || /^\s*[\w-]+\s*:\s*[^;]+;\s*$/.test(r) || /^\s*@[\w-]+/.test(r) || /^\s*[^\s{}<>]+,\s*$/.test(r) || /^\s*\}\s*$/.test(r) || /^\s+[\w-]+\s*:\s*[^;]+;\s*$/.test(r) || /^\s{2,}\S/.test(r);
}
/* Linux- en Windows-oefenkaarten: regels met "$ " of "C:\\> " zijn commando's, regels die met 2 spaties beginnen zijn toetsen of uitvoer.
   Beide komen in een donker terminalvak; de andere regels zijn gewone tekst. */
function terminalVisueel(tekst) {
  const regels = maakVeilig(tekst).split("\n");
  let html = "", blok = [];
  const sluit = () => { if (blok.length) { html += `<pre class="codeblok term">${blok.join("\n")}</pre>`; blok = []; } };
  for (const r of regels) {
    const m = r.match(/^(\$|[A-Za-z]:\\[^&]*&gt;|DISKPART&gt;) (.*)$/);   // Linux: "$ ", Windows CMD: "C:\> " of "C:\map> ", diskpart: "DISKPART> "
    if (m) blok.push(`<span class="t-prompt">${m[1]}</span> ${m[2]}`);
    else if (/^\s{2,}\S/.test(r)) blok.push(`<span class="t-toets">${r.trim()}</span>`);
    else { sluit(); html += `<div>${r}</div>`; }
  }
  sluit();
  return html;
}
function codeVisueel(tekst) {
  const regels = maakVeilig(tekst).split("\n");
  let html = "", blok = [];
  const sluit = () => { if (blok.length) { html += `<pre class="codeblok">${blok.join("\n")}</pre>`; blok = []; } };
  for (const r of regels) {
    if (isCodeRegel(r)) blok.push(/&lt;/.test(r) ? kleurHTML(r) : kleurCSS(r));
    else { sluit(); html += `<div>${r.replace(/&lt;\/?[a-zA-Z](?:(?!&gt;).)*&gt;/g, m => `<code class="code-in">${kleurHTML(m)}</code>`)}</div>`; }
  }
  sluit();
  return html;
}

function toonKaart() {
  const kaart = stapel[index];
  zetOngedaanKnoppen();
  bewaarSessie();
  if (hervatbaar && !kaart.herhaling) {
    posities[positieSleutel()] = kaartId(huidigVak, kaart.hfst, kaart);
    bewaar("posities", posities);
  }
  document.getElementById("kaart").classList.remove("omgedraaid");
  document.getElementById("kaart").classList.toggle("wit", kaart.wit === true);   // witte kaart = cursus voorstellen
  document.getElementById("kaart").classList.toggle("extra", kaart.extra === true);   // lichtgroene kaart = extra info, niet uit de cursus
  document.getElementById("kaart").classList.toggle("oefening", kaart.oefening === true);
  document.getElementById("kaart").classList.toggle("examen", kaart.examen === true);   // oefening (zoals een zwarte kaart, met blauw label "Oefening")
  document.getElementById("antwoordKnoppen").style.display = "none";
  document.getElementById("hint").style.display = "block";
  // teller + aantal juist (groen) en fout (rood): zelfde telling als op de hoofdstukkenpagina
  const t = telJuistFout(gekozenHoofdstukken);   // voor het vak links (hele hoofdstukken)
  const ts = telStapel();                         // voor de teller bovenaan (enkel deze stapel)
  // herhalingen tellen niet mee in "Kaart x van y"
  const gewoon = stapel.filter(k => !k.herhaling).length;
  const hierGewoon = stapel.slice(0, index + 1).filter(k => !k.herhaling).length;
  document.getElementById("teller").innerHTML =
    // "Kaart x van y": y = de kaarten van deze ronde (gekozen hoofdstukken + filters). Het balkje erachter telt wel
    // alle kaarten van de gekozen hoofdstukken, zonder filters (keuze Anicée). Leitnerbak: roze, geen balkje.
    `<span${lbSessie ? ' class="lb-teller"' : ""} title="Waar je zit in deze ronde (de gekozen hoofdstukken, met je filters)">Kaart ${Math.max(hierGewoon, 1)} van ${gewoon}</span>` +
    // op smallere schermen blijven ✓ en ✗ bovenaan; op brede schermen staan ze links (toonStand)
    (lbSessie ? "" :                                      // Leitnerbak: enkel "Kaart x van y"
    // hetzelfde balkje als in de hoofdstukkenlijst: alle kaarten van de gekozen hoofdstukken samen
    // (leeg = nog niet beantwoord, rood = fout, groen = juist), los van de filters van deze ronde
    `<span class="hfst-teller kort" title="Gekozen hoofdstukken: ${t.juist} juist, ${t.fout} fout, ${t.nieuw} nog niet beantwoord (van ${t.totaal})">` +
      `<span class="hfst-balk"><span class="hb-fout" style="width:${t.totaal ? t.fout / t.totaal * 100 : 0}%"></span>` +
      `<span class="hb-juist" style="width:${t.totaal ? t.juist / t.totaal * 100 : 0}%"></span></span></span>`);
  toonStand(t);
  const vraagEl = document.getElementById("vraag");
  vraagEl.textContent = kaart.v;
  // Web: een vraag met ingesprongen code toont die code in een codevak (zoals op de achterkant)
  const webCode = huidigVak === "Web Essentials" && /\n {2,}/.test(kaart.v);
  if (kaart.oefening || webCode) vraagEl.innerHTML = huidigVak === "Web Essentials" ? codeVisueel(kaart.v) : terminalVisueel(kaart.v);
  // meerkeuze/juist-fout (vraag over meerdere regels): links uitlijnen, leest makkelijker
  vraagEl.classList.toggle("meerkeuze", kaart.v.includes("\n"));
  vraagEl.classList.toggle("code", !webCode && /\n {2,}/.test(kaart.v));
  // IT Essentials: bij een opsomming staat het aantal verwachte punten grijs achter de vraag, bv. (4)
  if (kaart.n) { const nEl = document.createElement("span"); nEl.className = "aantal"; nEl.textContent = " (" + kaart.n + ")"; vraagEl.appendChild(nEl); }
  // tekening op de voorkant (bv. met nummers i.p.v. de namen)
  zetFiguur("figVoor", kaart.img);
  document.getElementById("figAchter").innerHTML = "";

  // titel bovenaan: hoofdstuk › onderwerp
  const titel = kaart.o ? `${kaart.hfst} › ${kaart.o}` : kaart.hfst;
  document.getElementById("onderwerpVoor").textContent = titel;
  zetHerhaalLabel(kaart);
  zetSter();

  // achterkant pas invullen na de draai, zodat je het antwoord niet ziet flitsen
  setTimeout(() => {
    document.getElementById("onderwerpAchter").textContent = titel;
    zetHerhaalLabel(kaart);
    const antwoordEl = document.getElementById("antwoord");
    if (huidigVak === "Web Essentials") { antwoordEl.innerHTML = codeVisueel(kaart.a); antwoordEl.classList.remove("code"); }
    else if (kaart.oefening) { antwoordEl.innerHTML = terminalVisueel(kaart.a); antwoordEl.classList.remove("code"); }   // Linux-oefenkaart: terminalvak
    else {
      antwoordEl.textContent = kaart.a;
      // ingesprongen regels (bv. een .yaml-bestand): in een vaste letterbreedte, spaties blijven staan
      antwoordEl.classList.toggle("code", /\n {2,}/.test(kaart.a));
    }
    if (kaart.tabel) antwoordEl.insertAdjacentHTML("beforeend", miniTabel(kaart.tabel));
    document.getElementById("uitleg").textContent = kaart.uitleg || "";
    // achterkant: de volledige tekening (met namen), anders dezelfde als voorkant
    zetFiguur("figAchter", kaart.imgAntwoord || kaart.img);
    pasHoogteAan();
  }, 250);

  // overzicht als laatste: als daar iets misloopt, werkt de kaart toch
  try { toonOverzicht(kaart); } catch (e) { console.error("Overzicht:", e); }
}

/* Overzicht rechts van de kaart: enkel het huidige hoofdstuk
   met zijn onderwerpen, en een aanduiding waar je je bevindt. */
function onderwerpenVan(hfst) {
  const lijst = [];
  for (const k of vakken[huidigVak][hfst]) {
    const o = k.o || hfst;
    if (!lijst.includes(o)) lijst.push(o);
  }
  return lijst;
}

function toonOverzicht(kaart) {
  const vak = document.getElementById("overzicht");
  if (!vak) return;
  const huidig = kaart.o || kaart.hfst;
  // volgorde van de slides als die bestaat, anders de volgorde van de kaarten
  const structuur = vakken[huidigVak][kaart.hfst].structuur ||
                    onderwerpenVan(kaart.hfst).map(o => ({ o }));

  // nummers (slide of sectie) vooraan in een eigen kolom; die kolom alleen tonen als de meeste regels
  // een nummer hebben dat niet al in de titel staat (in Web Essentials staat het nummer al in de titel)
  const nrVan = r => nrInTitel(r.o || r.kop, r.slide) ? "" : (r.slide || "");
  const metNrs = structuur.filter(r => nrVan(r)).length > structuur.length / 2;

  const vorigeScroll = vak.scrollTop;   // waar je zelf naartoe gescrold had in het overzicht
  vak.innerHTML =
    `<h3><span>${kaart.hfst}</span><button type="button" class="licht ov-inklap">⌃ Inklappen</button></h3>` +
    `<ol class="ov-onderwerpen${metNrs ? " met-nrs" : ""}">` +
    structuur.map((r, ri) => {
      // een moduletitel (kop): de onderwerpen eronder, tot aan de volgende kop
      let modOnderwerpen = [];
      if (r.kop && !r.o) {
        for (let j = ri + 1; j < structuur.length && !(structuur[j].kop && !structuur[j].o); j++)
          if (structuur[j].o && structuur[j].o !== huidig) modOnderwerpen.push(structuur[j].o);
        modOnderwerpen = modOnderwerpen.filter(o => eersteKaartVan(kaart.hfst, o) >= 0);
      }
      const springMod = modOnderwerpen.length > 0;
      // kan je naar dit onderwerp springen? enkel als er in deze ronde nog kaarten van zijn
      const spring = r.o && r.o !== huidig && eersteKaartVan(kaart.hfst, r.o) >= 0;
      const leeg = r.o && r.o !== huidig && !spring;
      // stand van dit onderwerp: onbeantwoord of fout / totaal (zonder weggegooide kaarten)
      const st = r.o ? standVan(kaart.hfst, r.o) : { open: 0, totaal: 0 };
      const alleJuist = st.totaal > 0 && st.open === 0;
      const klassen = [r.sub ? "sub" : "", r.kop ? "kop" : "", r.o && r.o === huidig ? "hier" : "",
                       spring || springMod ? "klikbaar" : "", leeg ? "leeg" : "", leeg && alleJuist ? "juist" : "",
                       st.open > 0 ? "tedoen" : ""].join(" ");
      const data = spring ? ` data-o="${encodeURIComponent(r.o)}" title="Ga naar de kaarten van dit onderwerp"` :
                   springMod ? ` data-o="${encodeURIComponent(modOnderwerpen[0])}" title="Ga naar de eerste kaarten van deze module"` :
                   leeg && alleJuist ? ` title="Alle kaarten van dit onderwerp juist"` :
                   leeg ? ` title="Geen kaarten van dit onderwerp in deze ronde"` : "";
      // geen vinkje meer: een onderwerp waar alles juist is, is al gedimd.
      // teller: onbeantwoord of fout / totaal. Totaal 0 = lege teller van dezelfde breedte, zodat alles onder elkaar blijft.
      const teller = (soort, open, totaal, uitleg) => {
        if (totaal === 0) return `<b class="ov-aantal ${soort} ov-leeg" aria-hidden="true"><span class="ov-open">0</span><span class="ov-totaal">/00</span></b>`;
        const klaar = open === 0;
        return `<b class="ov-aantal ${soort}${klaar ? " klaar" : ""}" title="${uitleg}: onbeantwoord of fout / totaal">` +
               `<span class="ov-open">${open}</span><span class="ov-totaal">/${totaal}</span></b>`;
      };
      // altijd beide tellers: blauw = oefeningen, groen = de andere kaarten (zonder oefeningen)
      const teken = st.totaal === 0 ? "" :
        teller("ov-blauw", st.oefOpen, st.oefTotaal, "Oefeningen") +
        teller("ov-groen", st.open - st.oefOpen, st.totaal - st.oefTotaal, "Kaarten zonder oefeningen");
      return `<li class="${klassen}"${data}>` + (metNrs ? `<i class="ov-nr">${nrVan(r)}</i>` : "") +
             `<span class="ov-titel">${r.o || r.kop}</span><small>${teken}</small></li>`;
    }).join("") +
    `</ol>`;

  // nummerkolom (slide, sectie, "8 opdr. 1" ...) zo breed als het langste nummer van dit hoofdstuk,
  // zodat elk nummer op één regel staat (minstens de vroegere 2.7rem)
  const nrLijst = vak.querySelector(".ov-onderwerpen.met-nrs");
  if (nrLijst) {
    const min = 2.7 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    let breedste = 0;
    nrLijst.querySelectorAll(".ov-nr").forEach(e => { breedste = Math.max(breedste, e.scrollWidth); });
    nrLijst.style.setProperty("--nr-breedte", Math.ceil(breedste > min + 1 ? breedste + 6 : min) + "px");   // past alles al: niets veranderen
  }
  // pas NA het instellen van de nummerkolom de scrollpositie terugzetten: met de smallere standaardkolom
  // is de lijst eerst korter, en dan zou de browser de scrollpositie inkorten (overzicht sprong naar boven)
  // op een onderwerp of module getikt terwijl het overzicht opengeklapt is: terug naar boven, compact.
  // Gewoon naar de volgende kaart: het overzicht blijft open en de pagina blijft staan waar ze is.
  if (ovOpen && ovGesprongen) { ovOpen = false; vak.classList.remove("open"); document.body.classList.remove("overzicht-open"); window.scrollTo(0, 0); }
  else vak.scrollTop = vorigeScroll;    // nieuwe inhoud: het overzicht niet terug naar boven laten springen
  ovGesprongen = false;
  pasOverzichtAan();  zetOvDuim();
}

/* Rode scrollbalk in het overzicht (zoals op de kaart), ook op tablet waar de browser zijn eigen balk verbergt */
function zetOvDuim() {
  const vak = document.getElementById("overzicht");
  if (!vak) return;
  let duim = vak.querySelector(".ov-duim");
  if (!duim) { duim = document.createElement("div"); duim.className = "ov-duim"; vak.appendChild(duim); }
  const sh = vak.scrollHeight, ch = vak.clientHeight;
  if (sh <= ch + 2 || getComputedStyle(vak).overflowY === "visible") { duim.classList.remove("zichtbaar"); return; }
  const rand = 8, baan = ch - 2 * rand, h = Math.max(36, baan * ch / sh), deel = vak.scrollTop / (sh - ch);
  duim.style.height = h + "px";
  duim.style.top = (vak.scrollTop + rand + (baan - h) * deel) + "px";
  duim.classList.add("zichtbaar");
}
(function () {
  const vak = document.getElementById("overzicht");
  if (!vak) return;
  vak.addEventListener("scroll", zetOvDuim, { passive: true });
  window.addEventListener("resize", zetOvDuim);
  if (window.ResizeObserver) new ResizeObserver(zetOvDuim).observe(vak);
})();

// staat het nummer (bv. "2.3" of "M1") al vooraan in de titel? dan tonen we het rechts niet nog eens
function nrInTitel(titel, nr) {
  if (!nr || !titel) return false;
  if (titel.startsWith(nr) && !/\d/.test(titel.charAt(nr.length))) return true;   // "2.3 De ontwikkelomgeving" – 2.3
  const m = nr.match(/^M(\d+)$/);                                                    // "Module 1: …" – M1
  return !!m && new RegExp("^Module " + m[1] + "\\b").test(titel);
}

// stand van een onderwerp: hoeveel kaarten nog onbeantwoord of fout zijn, op het totaal (zonder weggegooide)
function standVan(hfst, o) {
  const ks = (vakken[huidigVak][hfst] || []).filter(k => (k.o || hfst) === o && !verborgen.has(kaartId(huidigVak, hfst, k)));
  const nogOpen = k => { const id = kaartId(huidigVak, hfst, k), s = stats[id]; return !s || s.laatst !== true || !isGelezen(id, hfst); };
  const oef = ks.filter(k => k.oefening);
  // open/totaal = alles samen; oefOpen/oefTotaal = enkel de oefeningen
  return { open: ks.filter(nogOpen).length, totaal: ks.length,
           oefOpen: oef.filter(nogOpen).length, oefTotaal: oef.length };
}

// huidig onderwerp in beeld houden binnen het paneel.
// Heb je zelf in het overzicht gescrold (vinger, muiswiel of scrollbalk), dan blijft het staan waar jij het zette,
// ook bij de volgende kaarten (Anicée). Opnieuw volgen: nieuwe ronde, op een onderwerp tikken, in- of uitklappen.
let ovZelfGescrold = false;
function houdHierInBeeld(vak) {
  if (ovZelfGescrold) return;
  const hier = vak.querySelector("li.hier");
  if (hier && vak.scrollHeight > vak.clientHeight) {
    // enkel scrollen als het huidige onderwerp niet (helemaal) zichtbaar is; anders blijft het overzicht staan
    const v = vak.getBoundingClientRect(), h = hier.getBoundingClientRect();
    if (h.top < v.top || h.bottom > v.bottom) vak.scrollTop += (h.top - v.top) - vak.clientHeight / 3;
  }
}

/* Portret: onder het compacte overzicht staat een knop "Hele overzicht tonen". Dan klapt het
   overzicht helemaal open (geen eigen scrollbalk, je scrolt gewoon de pagina). Met "Inklappen"
   bovenaan, of bij een nieuwe kaart, wordt het weer compact. */
let ovOpen = false;
let ovGesprongen = false;   // true als je in het overzicht op een onderwerp of module tikte
function zetOverzichtOpen(open) {
  const vak = document.getElementById("overzicht");
  if (!vak || open === ovOpen) return;
  const verschoven = vak.scrollTop;       // dezelfde onderwerpen in beeld houden bij het openklappen
  ovOpen = open;
  ovZelfGescrold = false;
  vak.classList.toggle("open", open);
  document.body.classList.toggle("overzicht-open", open);
  const knop = document.getElementById("ovOpenKnop");
  if (knop) knop.textContent = open ? "⌃ Inklappen" : "⌄ Hele overzicht tonen";   // opengeklapt: de knop blijft onderaan het scherm staan
  pasOverzichtAan();
  if (open) { if (verschoven > 0) window.scrollBy(0, verschoven); }
  else window.scrollTo(0, 0);
}
(function maakOverzichtKnop() {
  const vak = document.getElementById("overzicht");
  if (!vak) return;
  const knop = document.createElement("button");
  knop.id = "ovOpenKnop"; knop.className = "licht ov-open-knop"; knop.type = "button";
  knop.textContent = "⌄ Hele overzicht tonen";
  knop.onclick = () => zetOverzichtOpen(!ovOpen);
  vak.after(knop);
  vak.addEventListener("click", e => { if (e.target.closest(".ov-inklap")) zetOverzichtOpen(false); });
  // zelf scrollen in het overzicht: vanaf nu blijft het staan waar je het zette
  const zelf = () => { ovZelfGescrold = true; };
  vak.addEventListener("touchmove", zelf, { passive: true });
  vak.addEventListener("wheel", zelf, { passive: true });
  vak.addEventListener("pointerdown", e => { if (e.target === vak) zelf(); });   // de scrollbalk vastnemen
})();

/* Portret (smal scherm): het overzicht onder de kaart krijgt een eigen scrollbalk
   en loopt tot onderaan het scherm, zodat je altijd ziet waar je bent */
// Anicée (al meermaals gevraagd, NIET meer laten terugkomen): ingeklapt overzicht op de tablet
//  1. wordt NIET groter als je over je tablet veegt (de adresbalk van de browser verdwijnt dan en het scherm wordt hoger):
//     we onthouden de kleinste zichtbare hoogte bij deze breedte en gebruiken die;
//  2. de pagina zelf schuift niet mee als alles op het scherm past (html.ov-vast): enkel het overzicht scrolt,
//     dus het springt ook niet terug naar boven bij een nieuwe kaart.
// Opengeklapt overzicht: de pagina scrolt wel gewoon.
let ovZichtMin = { breedte: 0, hoogte: Infinity };
function pasOverzichtAan() {
  const vak = document.getElementById("overzicht");
  if (!vak) return;
  const html = document.documentElement;
  if (window.innerWidth < 1100 && ovOpen) {
    html.classList.remove("ov-vast");
    vak.style.maxHeight = "none";        // opengeklapt: geen eigen scrollbalk, de pagina scrolt
    return;
  }
  if (window.innerWidth < 1100) {
    // de hoogte die je echt ziet: op een tablet verandert die als de adresbalk van de browser verschijnt of verdwijnt.
    // We nemen de kleinste hoogte die we bij deze breedte zagen (nieuwe breedte = tablet gedraaid: opnieuw beginnen).
    // Uitzonderingen: met twee vingers ingezoomd meten we niet; en is de hoogte veel groter dan de kleinste
    // (meer dan de adresbalk: toetsenbord dicht, gesplitst scherm weg), dan geldt die nieuwe hoogte.
    const vv = window.visualViewport;
    const ingezoomd = vv && vv.scale > 1.01;
    const nu = ingezoomd ? window.innerHeight : Math.min(window.innerHeight, vv ? vv.height : Infinity);
    if (ovZichtMin.breedte !== window.innerWidth) ovZichtMin = { breedte: window.innerWidth, hoogte: nu };
    if (!ingezoomd) ovZichtMin.hoogte = nu > ovZichtMin.hoogte + 120 ? nu : Math.min(ovZichtMin.hoogte, nu);
    const zicht = ovZichtMin.hoogte;
    const boven = vak.getBoundingClientRect().top + window.scrollY;   // los van hoe ver je gescrold bent
    let hoogte = Math.max(220, zicht - boven - 16);
    vak.style.maxHeight = hoogte + "px";
    // hoe hoog is de inhoud echt (onderkant van main)? scrollHeight is minstens het scherm zelf, en dat is
    // groter als de adresbalk weg is; daarom meten we de inhoud
    const inhoud = () => {
      const scherm = document.getElementById("schermOefenen"), main = document.querySelector("main");
      // enkel de grote blokken (bovenbalk, kaart, hint, knoppen, overzicht, knop eronder), niet wat binnen de kaart scrolt
      const blokken = [...scherm.children, ...scherm.querySelectorAll(".oefenKolom > *")].filter(e => e.offsetParent);
      const onder = Math.max(...blokken.map(e => e.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(e).marginBottom) || 0)));
      return onder + window.scrollY + parseFloat(getComputedStyle(main).paddingBottom || 0);
    };
    // past de pagina dan nog net niet (knop en marges onderaan)? dan het overzicht nog iets kleiner maken
    const teVeel = inhoud() - zicht;
    if (teVeel > 0) vak.style.maxHeight = Math.max(220, hoogte - teVeel) + "px";
    // compact overzicht: alles past op het scherm, dus de pagina zelf hoort niet gescrold te staan en mag niet meeschuiven
    const past = inhoud() <= zicht + 1;
    html.classList.toggle("ov-vast", past);
    if (window.scrollY > 0 && past) window.scrollTo(0, 0);
  } else {
    html.classList.remove("ov-vast");
    vak.style.maxHeight = "";
  }
  houdHierInBeeld(vak);
}

/* In het overzicht op een onderwerp klikken: naar de eerste kaart van dat onderwerp
   in deze ronde springen (vooruit of terug). Kaarten die je overslaat blijven onbeantwoord. */
function eersteKaartVan(hfst, o) {
  // liefst de eerstvolgende kaart na de huidige, anders de eerste in de ronde
  const past = k => k.hfst === hfst && (k.o || k.hfst) === o;
  for (let i = index + 1; i < stapel.length; i++) if (past(stapel[i])) return i;
  return stapel.findIndex(past);
}
document.addEventListener("click", e => {
  const li = e.target.closest("#overzicht li.klikbaar");
  if (!li || bezig) return;
  const kaart = stapel[index];
  const i = eersteKaartVan(kaart.hfst, decodeURIComponent(li.dataset.o));
  if (i < 0) return;
  index = i;
  ovGesprongen = true;
  ovZelfGescrold = false;       // naar een onderwerp gesprongen: het overzicht volgt weer
  toonKaart();
});

/* Kaart laten meegroeien met een lange uitleg (in plaats van scrollen) */
/* Tekening op de kaart zetten, met een knopje om ze groot te bekijken */
function zetFiguur(id, src) {
  const vak = document.getElementById(id);
  vak.innerHTML = "";
  if (!src) return;
  const img = document.createElement("img");
  img.src = src;
  img.alt = "tekening";
  img.draggable = false;                            // tablet: vegen over de foto = scrollen, niet de foto verslepen
  img.onload = pasHoogteAan;                        // kaart groter maken als de tekening geladen is
  img.onerror = () => { vak.innerHTML = `<div class="fig-fout">Tekening niet gevonden: ${src}</div>`; };
  const knop = document.createElement("button");
  knop.className = "vergroot";
  knop.type = "button";
  knop.title = "Groot bekijken (G)";
  knop.innerHTML = "⤢ <span class=\"toets\">G</span>";
  knop.onclick = e => { e.stopPropagation(); toonGroot(img.src); };  // niet omdraaien
  vak.append(img, knop);
}
function toonGroot(src) {
  document.getElementById("grootImg").src = src;
  document.getElementById("grootFig").classList.add("open");
}
function sluitGroot() {
  document.getElementById("grootFig").classList.remove("open");
}
// G: de tekening van de kant die je nu ziet groot tonen
function vergrootHuidige() {
  const omgedraaid = document.getElementById("kaart").classList.contains("omgedraaid");
  const img = document.querySelector((omgedraaid ? "#figAchter" : "#figVoor") + " img");
  if (img) toonGroot(img.src);
}

function pasHoogteAan() {
  // de kaart blijft altijd op de standaardhoogte (400px uit style.css):
  // wat niet past (lange uitleg, grote afbeelding, tabel) scrolt binnen de kaart
  document.getElementById("kaart").style.height = "";
  setTimeout(pasOverzichtAan, 250);   // na de animatie op de kaarthoogte staat het overzicht op zijn plaats
}

function draaiOm() {
  if (Date.now() - laatstGeveegd < 350) return;   // je veegde om te scrollen: niet omdraaien
  const kaart = document.getElementById("kaart");
  kaart.classList.toggle("omgedraaid");
  if (kaart.classList.contains("omgedraaid")) {
    document.getElementById("antwoordKnoppen").style.display = "flex";
    document.getElementById("hint").style.display = "none";
  }
}

let bezig = false;   // even wachten terwijl de kaart groen/rood oplicht
let acties = [];      // wat je deze ronde deed, om ongedaan te maken (Z)
let eindeInfo = null; // wat toonEinde veranderde, om dat ook terug te draaien

function volgende(wistHet) {
  if (bezig) return;
  const kaart = stapel[index];
  if (!wistHet) fouten.push(kaart);

  // onthoud dit antwoord voor de volgende keer
  const id = kaartId(huidigVak, kaart.hfst, kaart);
  const actie = { soort: "antwoord", index, id, vorig: stats[id] ? { ...stats[id] } : undefined, fout: !wistHet, reeks, foutReeks, kans: kansMoeilijk.has(id), gezien: sessieGezien.has(id), aantal: aantalBeantwoord, konijnTegoed,
    lb: { had: !!leitner[id], waarde: leitner[id] ? { ...leitner[id] } : undefined },
    tel: herhaalTeller.has(id) ? { ...herhaalTeller.get(id) } : undefined };
  if (kaart.herhaling) {                                   // een herhaling of controle: tellen
    const t = herhaalTeller.get(id) || { h: 0 };
    t.h++;
    herhaalTeller.set(id, t);
  }
  verbrandNu = false;
  actie.ingepland = planHerhaling(kaart, wistHet);   // foute kaart (of eerste juiste herhaling) later terug in de ronde
  acties.push(actie);
  const onderdeel = kaart.o || kaart.hfst;
  const openVoor = standVan(kaart.hfst, onderdeel).open;   // nog open kaarten van dit onderdeel, vóór dit antwoord
  const s = stats[id] || { goed: 0, fout: 0 };
  if (wistHet) s.goed++; else s.fout++;
  // een foute kaart gaat pas van de teller als ook de controle (na 16) juist is: de herhaling na 8 telt nog niet
  s.laatst = wistHet && !(kaart.herhaling === 1 && herhalenAan() && actie.ingepland >= 0);
  // moeilijke kaart: fout, en daarna bij de herhaling of de controle nog eens fout
  const wasMoeilijk = s.moeilijk === true;
  if (!wistHet && kaart.herhaling) s.moeilijk = true;
  const werdMoeilijk = !wasMoeilijk && s.moeilijk === true;   // net een moeilijke kaart geworden? dan groot duiveltje
  // in een latere sessie de eerste keer meteen juist? dan is ze niet meer moeilijk.
  // Al eens beantwoord in deze sessie (bv. via het overzicht teruggesprongen)? Dan telt dat niet:
  // dan kan ze enkel nog via haar "één kans" (herhaling én controle juist) van de stapel.
  const alGezien = sessieGezien.has(id);
  sessieGezien.add(id);
  // niet meer moeilijk: in een GEWONE ronde de eerste keer meteen juist. In een Leitner-ronde enkel als de kaart
  // uit bak 5 gaat (zie hieronder) (Anicée).
  if (wistHet && !kaart.herhaling && !alGezien && !lbSessie) delete s.moeilijk;
  // Leitnerbak: enkel in een Leitner-ronde, en enkel het eerste antwoord op deze kaart in de ronde
  let uitBak5 = false;   // bak 5 juist in een Leitner-ronde: de kaart gaat uit de Leitnerbak (dan ook wolkjes, Anicée)
  if (lbSessie && leitner[id] && !kaart.herhaling && !alGezien) {
    const e = leitner[id];
    if (!wistHet) { e.bak = 1; e.dag = vandaagStr(); }
    else if (lbTeHerhalen(e, 0) && e.bak >= 5) { delete leitner[id]; delete s.moeilijk; uitBak5 = true; }   // bak 5 juist: geleerd, uit de Leitnerbak en niet meer moeilijk
    else if (lbTeHerhalen(e, 0)) { e.bak = e.bak + 1; e.dag = vandaagStr(); }
    bewaar("leitner", leitner);
  }
  let viaKans = false;
  // de laatste keer in de ronde juist (vroeger altijd de controle; nu meestal de herhaling, want er komt geen controle meer)
  const laatsteJuist = wistHet && !!kaart.herhaling && herhalenAan() && actie.ingepland < 0;
  // één kans: net moeilijk geworden, of een moeilijke kaart de eerste keer in deze sessie weer fout
  if (!wistHet && (werdMoeilijk || (wasMoeilijk && !kaart.herhaling && !alGezien))) kansMoeilijk.add(id);
  else if (!wistHet && wasMoeilijk && kaart.herhaling) kansMoeilijk.delete(id);   // nog eens fout: kans weg
  // of in dezelfde sessie: eerstvolgende herhaling én controle juist (de controle komt enkel na een juiste herhaling)
  if (laatsteJuist && kaart.herhaling === 2 && kansMoeilijk.has(id)) {   // enkel via herhaling én controle juist
    delete s.moeilijk; kansMoeilijk.delete(id); viaKans = true;
  }
  // groen paardje telkens als de kaart van de stapel moeilijk gaat: via haar "één kans" in deze sessie,
  // of een moeilijke kaart uit een vorige sessie die je meteen juist hebt
  const overwonnen = viaKans || (wasMoeilijk && !s.moeilijk);
  s.t = Date.now();   // wanneer beantwoord: voor "gelezen / ongelezen wissen"
  stats[id] = s;
  bewaar("stats", stats);
  // laatste open kaart van dit onderdeel juist? dan springt het op ✓ (en komt de gele eenhoorn)
  const onderdeelKlaar = wistHet && openVoor > 0 && standVan(kaart.hfst, onderdeel).open === 0;
  reeks = wistHet ? reeks + 1 : 0;
  if (wistHet) aantalBeantwoord++;   // enkel juiste antwoorden tellen (ook herhalingen en controles)
  // beloningen, telkens maar één tegelijk. Voorrang: gele eenhoorn > groen paardje > konijntje > draakje
  // (zeldzaam en betekenisvol gaat voor op vaak en voorspelbaar)
  const geelNu = onderdeelKlaar;                                            // laatste open kaart van het onderdeel juist
  const paardjeNu = overwonnen && !geelNu;                                  // kaart van de stapel moeilijk
  if (wistHet && aantalBeantwoord % 15 === 0) konijnTegoed = true;          // om de 15 juiste antwoorden in een ronde (niet op rij)
  const konijnNu = wistHet && konijnTegoed && !geelNu && !paardjeNu;        // valt het samen met eenhoorn of paardje: bij het volgende juiste antwoord
  if (konijnNu) konijnTegoed = false;
  // draakje: een herhaling of controle juist van een kaart die niet moeilijk is (ze wordt dus niet moeilijk).
  // Vroeger: 3 kaarten op rij juist (Anicée: weg). Voorrang blijft: gele eenhoorn > groen paardje > konijntje > draakje.
  // hemel (wolkjes): de laatste keer in de ronde juist (de controle) van een kaart die niet moeilijk is. Vervangt daar
  // het draakje en de elektrische rand (Anicée, 24/11). Het draakje komt dus enkel nog bij de herhaling (H juist).
  // De 1ste keer meteen juist geeft ook wolkjes (zie wolkjesNu hieronder).
  const hemelNu = laatsteJuist && s.moeilijk !== true && !lbSessie;
  const draakNu = wistHet && !!kaart.herhaling && s.moeilijk !== true && !hemelNu && !geelNu && !paardjeNu && !konijnNu;
  if (geelNu) toonGeleEenhoorn();
  if (paardjeNu) toonEenhoorn();
  if (konijnNu) toonKonijn();
  if (draakNu) toonDraak();
  // controle juist, maar de kaart blijft moeilijk: vroeger de groene ster, nu de elektrische rand (Anicée, 24/11).
  // toonGroeneSter blijft bestaan voor later.
  const sterElektrisch = laatsteJuist && s.moeilijk === true;
  // controle juist en de kaart is niet moeilijk geworden: kleine beloning, paddenstoeltjes over de hele kaart
  // controle juist en niet moeilijk: vroeger paddenstoeltjes, nu het draakje (Anicée). toonSterregen blijft bestaan voor later.
  foutReeks = wistHet ? 0 : foutReeks + 1;
  // net moeilijk: in bak 1 van de Leitnerbak (aan de beurt vanaf morgen). Zat ze er al in (bv. in bak 3),
  // dan gaat ze terug naar bak 1: je wist ze vandaag niet, dus ze komt morgen terug.
  if (werdMoeilijk) {
    if (leitner[id]) { leitner[id].bak = 1; leitner[id].dag = vandaagStr(); bewaar("leitner", leitner); }
    else lbVoegToe(id, vandaagStr());
  }
  if (werdMoeilijk && !verbrandNu) toonGrootDuiveltje();  // kaart wordt moeilijk: groot duiveltje dat in 5 kleintjes ontploft
  else if (foutReeks === 3 && !verbrandNu) toonDuiveltje();   // 3 op rij fout: duiveltje (1 keer per foute reeks)

  // laatste keer en nog fout: de kaart gaat in vlammen op (in plaats van de rode rand), daarna de volgende kaart
  if (verbrandNu) {
    bezig = true;
    toonVlammen(() => {
      bezig = false;
      index++;
      if (index < stapel.length) toonKaart();
      else toonEinde();
    });
    return;
  }

  // wolkjes (Anicée, 24/11): juist en de kaart komt niet meer terug in de ronde (de 1ste keer meteen juist, of de controle
  // juist), niet moeilijk en niet in de Leitnerbak. Ook als een kaart in een Leitner-ronde uit bak 5 gaat (bovenop het
  // groen paardje of de gele eenhoorn). De wolkjes houden niets tegen: de rand licht groen op zoals altijd
  // en de volgende kaart komt al terwijl de wolkjes nog wegdrijven.
  const wolkjesNu = hemelNu || uitBak5 || (wistHet && !lbSessie && actie.ingepland < 0 && s.moeilijk !== true && !leitner[id]);
  if (wolkjesNu) toonHemel();

  // de laatste keer juist van een kaart die moeilijk blijft (vroeger groene ster): de rand wordt elektrisch
  // (zie toonVerdamp) en daarna komt de volgende kaart. Enkel in een gewone ronde.
  const verdampNu = sterElektrisch;
  if (verdampNu) {
    bezig = true;
    toonVerdamp(() => {
      bezig = false;
      index++;
      if (index < stapel.length) toonKaart();
      else toonEinde();
    });
    return;
  }

  // rand van de kaart even groen (juist) of rood (fout) laten oplichten
  const kaartEl = document.getElementById("kaart");
  const flits = wistHet ? "flits-goed" : "flits-fout";
  kaartEl.classList.add(flits);
  bezig = true;
  setTimeout(() => {
    kaartEl.classList.remove(flits);
    bezig = false;
    index++;
    if (index < stapel.length) toonKaart();
    else toonEinde();
  }, 450);
}

/* ---------- Ongedaan maken (Z) ----------
   Zet je laatste antwoord of weggegooide kaart terug, ook vanaf het eindscherm.
   De kaart komt terug met het antwoord zichtbaar, zodat je meteen opnieuw kan kiezen. */
function maakOngedaan() {
  if (bezig || acties.length === 0) return;
  const actie = acties.pop();

  // kwam je van het eindscherm? dan ook de bewaarde score en positie terugdraaien
  if (document.getElementById("schermEinde").classList.contains("actief") && eindeInfo) {
    if (eindeInfo.scoreBewaard && scores[huidigVak]) { scores[huidigVak].pop(); bewaar("scores", scores); }
    hervatbaar = eindeInfo.hervatbaar;
    if (eindeInfo.positie) { posities[positieSleutel()] = eindeInfo.positie; bewaar("posities", posities); }
    eindeInfo = null;
  }

  if (actie.soort === "antwoord") {
    if (actie.vorig) stats[actie.id] = actie.vorig; else delete stats[actie.id];
    if (actie.kans) kansMoeilijk.add(actie.id); else kansMoeilijk.delete(actie.id);   // kans terug zoals vóór dit antwoord
    if (!actie.gezien) sessieGezien.delete(actie.id);                                  // en "al gezien in deze sessie" ook
    if (actie.tel) herhaalTeller.set(actie.id, actie.tel); else herhaalTeller.delete(actie.id);   // en de teller van herhalingen
    if (actie.lb) {                                                                    // en de Leitnerbak zoals vóór dit antwoord
      if (actie.lb.had) leitner[actie.id] = actie.lb.waarde; else delete leitner[actie.id];
      bewaar("leitner", leitner);
    }
    bewaar("stats", stats);
    if (actie.fout) fouten.pop();
    if (actie.ingepland >= 0) stapel.splice(actie.ingepland, 1);
  } else {
    verborgen.delete(actie.id);
    bewaarVerborgen();
    stapel.splice(actie.index, 0, actie.kaart);
    for (const [i, k] of actie.kopies || []) stapel.splice(i, 0, k);   // ook de ingeplande herhalingen terug
  }
  reeks = actie.reeks;
  if (actie.aantal !== undefined) aantalBeantwoord = actie.aantal;
  if (actie.konijnTegoed !== undefined) konijnTegoed = actie.konijnTegoed;
  foutReeks = actie.foutReeks;
  index = actie.index;
  toonScherm("schermOefenen");
  toonKaart();
  setTimeout(draaiOm, 260);   // na het invullen van de achterkant
}

function zetOngedaanKnoppen() {
  document.querySelectorAll(".ongedaan").forEach(k => k.disabled = acties.length === 0);
}

function gooiWeg() {
  if (bezig) return;
  const kaart = stapel[index];
  acties.push({ soort: "weg", index, kaart, id: kaartId(huidigVak, kaart.hfst, kaart), reeks, foutReeks });
  verborgen.add(kaartId(huidigVak, kaart.hfst, kaart));
  bewaarVerborgen();
  stapel.splice(index, 1);
  // ingeplande herhalingen van dezelfde kaart ook weghalen (en onthouden voor ongedaan maken)
  const weg = acties[acties.length - 1];
  weg.kopies = [];
  for (let i = stapel.length - 1; i >= index; i--) {
    const k = stapel[i];
    if (k.herhaling && k.hfst === kaart.hfst && k.v === kaart.v) { weg.kopies.unshift([i, k]); stapel.splice(i, 1); }
  }
  if (index < stapel.length) toonKaart();
  else toonEinde();
}

function toonEinde() {
  eindeInfo = { hervatbaar, positie: posities[positieSleutel()], scoreBewaard: false };
  // hoofdstuk helemaal doorlopen: volgende keer begin je terug vooraan
  if (hervatbaar) { delete posities[positieSleutel()]; bewaar("posities", posities); hervatbaar = false; }
  const score = document.getElementById("score");
  if (stapel.length === 0) {
    score.textContent = "Geen kaarten meer";
  } else {
    // herhalingen tellen niet mee in de score: enkel je eerste antwoord per kaart
    const gewoon = stapel.filter(k => !k.herhaling).length;
    const goed = gewoon - fouten.filter(k => !k.herhaling).length;
    score.textContent = `${goed} / ${gewoon}`;

    // score bewaren in de geschiedenis van dit vak (max. 20)
    const lijst = scores[huidigVak] || [];
    const nu = new Date();
    lijst.push({
      datum: nu.toLocaleDateString("nl-BE") + " " + nu.toLocaleTimeString("nl-BE", { hour: "2-digit", minute: "2-digit" }),
      goed: goed,
      totaal: gewoon,
    });
    scores[huidigVak] = lijst.slice(-20);
    bewaar("scores", scores);
    eindeInfo.scoreBewaard = true;
    if (!lbSessie) setTimeout(toonSterregen, 300);   // gewone ronde klaar: paddenstoeltjes over het eindscherm (Anicée)
  }
  // titel: "Klaar met IT Essentials – II.2 Werkgeheugen" (meerdere hoofdstukken: enkel hun nummers)
  const vakTitel = vakZonderEmoji(huidigVak);
  const namen = gekozenHoofdstukken || [];
  const deel = namen.length === 1 ? namen[0].replace(" – ", " ") : namen.map(h => h.split(" – ")[0]).join(", ");
  document.getElementById("eindeTitel").textContent = deel ? `Klaar met ${vakTitel} – ${deel}` : `Klaar met ${vakTitel}`;
  // Leitnerbak: roze titel "Leitnerbak klaar voor vandaag", eronder het vak en hoeveel kaarten morgen aan de beurt zijn,
  // en de roze rups springt over het scherm
  const titel = document.getElementById("eindeTitel"), lbEinde = document.getElementById("lbEinde");
  titel.classList.toggle("lb-klaar", lbSessie);
  lbEinde.hidden = !lbSessie;
  if (lbSessie) {
    titel.textContent = "Leitnerbak klaar voor vandaag";
    let morgen = 0;
    for (const h of namen)
      for (const k of vakken[huidigVak][h] || []) {
        const id = kaartId(huidigVak, h, k), e = leitner[id];
        if (e && !verborgen.has(id) && lbTeHerhalen(e, 1)) morgen++;
      }
    lbEinde.textContent = (deel ? `${vakTitel} – ${deel}` : vakTitel) + "\n" +
      (morgen === 0 ? "Morgen is er niets aan de beurt." : `Morgen ${morgen === 1 ? "is 1 kaart" : "zijn " + morgen + " kaarten"} aan de beurt.`);
    toonRups();
  }
  // knop met de naam van het vak, bv. "Terug naar de hoofdstukken van IT Essentials"
  const vakNaam = huidigVak.replace(/^[^\p{L}\p{N}]+\s/u, "");   // enkel een emoji vooraan weglaten, nooit een woord
  document.getElementById("terugHoofdstukken").textContent = `Terug naar de hoofdstukken van ${vakNaam}`;
  toonScherm("schermEinde");
  zetOngedaanKnoppen();
}

function herhaalFouten() {
  startOefenen(fouten.filter(k => !k.herhaling));
}

/* ===== Foute kaarten herhalen tijdens het oefenen (vinkje op het hoofdstukkenscherm) =====
   Gespreide herhaling: een foute kaart komt terug na 8 kaarten. Juist bij die herhaling?
   Dan nog één controle na 16 kaarten. Weer fout? Dan opnieuw na 8. Wat op het einde van de
   ronde nog openstaat, komt vóór het eindscherm.
   Je ziet een foute kaart hoogstens 3 keer in een ronde. De 3de keer is altijd de laatste: juist = klaar,
   fout = de kaart gaat in vlammen op (ze zit in de Leitnerbak). */
const HERHAAL_NA = { 1: 8, 2: 16 };
function planHerhaling(kaart, wistHet) {
  if (!herhalenAan()) return -1;
  let niveau = 0;
  if (!wistHet) niveau = 1;                                // fout: na 8 kaarten terug
  else if (kaart.herhaling === 1) niveau = 2;              // eerste herhaling juist: nog eens na 16
  if (!niveau) return -1;                                  // gewone kaart juist, of de controle na 16 juist: klaar
  // dit was al de 3de keer in deze ronde (de eerste keer + 2 keer terug): niet meer terug.
  // Fout: de kaart gaat in vlammen op (ze zit in de Leitnerbak). Juist: klaar, ook zonder controle.
  const id = kaartId(huidigVak, kaart.hfst, kaart), t = herhaalTeller.get(id);
  if (1 + (t ? t.h || 0 : 0) >= MAX_KEER) {
    if (!wistHet) verbrandNu = true;
    return -1;
  }
  const kopie = { ...kaart, herhaling: niveau };
  const plek = Math.min(index + 1 + HERHAAL_NA[niveau], stapel.length);
  stapel.splice(plek, 0, kopie);
  return plek;
}
function zetHerhaalLabel(kaart) {
  // moeilijke kaart: de titel bovenaan (hoofdstuk › onderwerp) in het rood van "fout"
  const st = stats[kaartId(huidigVak, kaart.hfst, kaart)];
  const moeilijk = !!(st && st.moeilijk === true);
  for (const id of ["onderwerpVoor", "onderwerpAchter"]) {
    const el = document.getElementById(id);
    el.classList.toggle("moeilijk-titel", moeilijk);
    el.querySelector(".herhaal-label")?.remove();
    el.querySelector(".extra-label")?.remove();
    el.querySelector(".oef-label")?.remove();
    el.querySelector(".lb-label")?.remove();
    el.querySelector(".ex-label")?.remove();
    if (kaart.examen) {
      const lab = document.createElement("span");
      lab.className = "ex-label";
      lab.textContent = "Examenvraag · ";
      el.prepend(lab);
    }
    if (kaart.oefening) {
      const lab = document.createElement("span");
      lab.className = "oef-label";
      lab.textContent = "Oefening · ";
      el.prepend(lab);
    }
    if (kaart.extra) {
      const lab = document.createElement("span");
      lab.className = "extra-label";
      lab.textContent = kaart.nietTeKennen ? "Extra, niet te kennen leerstof · " : "Extra info, niet uit de cursus · ";
      el.prepend(lab);
    }
    const lbE = lbSessie ? leitner[kaartId(huidigVak, kaart.hfst, kaart)] : null;
    if (lbE) {
      const lab = document.createElement("span");
      lab.className = "lb-label";
      lab.textContent = `Bak ${lbE.bak} · `;
      el.prepend(lab);
    }
    if (kaart.herhaling) {
      const lab = document.createElement("span");
      lab.className = "herhaal-label";
      lab.textContent = kaart.herhaling === 2 ? "↻ Controle · " : "↻ Herhaling · ";
      el.prepend(lab);
    }
  }
}

/* ===== Beloning: groene eenhoorn =====
   Een moeilijke kaart die je in een latere sessie de eerste keer meteen juist hebt, gaat van de stapel
   moeilijke kaarten: dan galoppeert de groene eenhoorn over het scherm (het omgekeerde van het grote duiveltje). */
const EENHOORN_SVG = `
<svg viewBox="-30 -30 180 160" aria-hidden="true">
<path class="eh-tw" d="M-22 60 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#DCDCAA"/>
<path class="eh-tw" d="M-8 88 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#9FE1CB"/>
<g transform="translate(70,90)"><g class="eh-rock eh-p"><g transform="translate(-70,-90)">
<g transform="translate(42,58)"><g class="eh-hair eh-p"><g transform="translate(-42,-58)">
<path d="M44 56 Q22 44 12 62 Q2 82 12 106 Q12 92 20 88 Q16 104 28 112 Q26 96 34 88 Q30 100 40 104 Q36 86 42 76 Q46 66 48 62Z" fill="#3B6D11"/>
<path d="M40 60 Q22 58 18 76 Q16 88 22 96 Q22 82 30 76 Q28 88 34 94 Q34 78 42 68Z" fill="#6A9955"/>
<path d="M30 64 Q22 74 24 88" stroke="#97C459" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g></g></g>
<g transform="translate(82,55)"><g class="eh-vl2 eh-p">
<path d="M0 4 Q-4 -26 -30 -48 Q-34 -50 -36 -46 Q-28 -40 -32 -32 Q-40 -34 -42 -30 Q-32 -22 -34 -16 Q-42 -16 -42 -12 Q-30 -6 -26 -2 Q-30 2 -28 6 Q-14 10 0 10Z" fill="#2E8B6E"/>
<path d="M-2 6 Q-6 -18 -24 -36 Q-20 -22 -24 -12 Q-14 -8 -14 2Z" fill="#3FB68E"/>
<path d="M-4 2 Q-14 -14 -30 -30 M-6 4 Q-18 -6 -34 -14 M-8 6 Q-18 2 -26 2" stroke="#5DCAA5" stroke-width="1.3" fill="none" stroke-linecap="round"/>
</g></g>
<g transform="translate(45,70)"><g class="eh-hu2 eh-p"><path d="M-8 -8 L6 -8 L3.5 22 L-3 22Z" fill="#2E8B6E"/><g transform="translate(0,21)"><g class="eh-hk2 eh-p"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#2E8B6E"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#5DCAA5"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#173404"/></g></g></g></g>
<g transform="translate(88,70)"><g class="eh-fu2 eh-p"><path d="M-5 -6 L5 -6 L3 22 L-3 22Z" fill="#2E8B6E"/><g transform="translate(0,21)"><g class="eh-fk2 eh-p"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#2E8B6E"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#5DCAA5"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#173404"/></g></g></g></g>
<circle cx="50" cy="62" r="17" fill="#3FB68E"/>
<ellipse cx="70" cy="66" rx="28" ry="15" fill="#3FB68E"/>
<circle cx="90" cy="64" r="15" fill="#3FB68E"/>
<path d="M58 78 Q70 82 84 78" stroke="#2E8B6E" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<g transform="translate(52,72)"><g class="eh-hu1 eh-p"><path d="M-9 -8 L7 -8 L4 22 L-3 22Z" fill="#3FB68E"/><g transform="translate(0,21)"><g class="eh-hk1 eh-p"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#3FB68E"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#9FE1CB"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#27500A"/></g></g></g></g>
<g transform="translate(94,72)"><g class="eh-fu1 eh-p"><path d="M-6 -6 L6 -6 L3.5 22 L-3.5 22Z" fill="#3FB68E"/><g transform="translate(0,21)"><g class="eh-fk1 eh-p"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#3FB68E"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#9FE1CB"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#27500A"/></g></g></g></g>
<text x="40" y="66" font-size="11" font-family="monospace" fill="#085041">&lt;/&gt;</text>
<g transform="translate(82,55)"><g class="eh-vl1 eh-p">
<path d="M0 4 Q-4 -26 -30 -48 Q-34 -50 -36 -46 Q-28 -40 -32 -32 Q-40 -34 -42 -30 Q-32 -22 -34 -16 Q-42 -16 -42 -12 Q-30 -6 -26 -2 Q-30 2 -28 6 Q-14 10 0 10Z" fill="#9FE1CB"/>
<path d="M-2 6 Q-6 -18 -24 -36 Q-20 -22 -24 -12 Q-14 -8 -14 2Z" fill="#DDF5EC"/>
<path d="M-4 2 Q-14 -14 -30 -30 M-6 4 Q-18 -6 -34 -14 M-8 6 Q-18 2 -26 2" stroke="#5DCAA5" stroke-width="1.3" fill="none" stroke-linecap="round"/>
</g></g>
<g transform="translate(92,58)"><g class="eh-nod eh-p"><g transform="translate(-92,-58)">
<path d="M82 60 Q84 36 104 20 L126 30 Q108 44 104 70Z" fill="#3FB68E"/>
<path d="M110 0 Q92 -6 86 12 Q76 20 80 36 Q72 46 78 60 Q82 52 88 54 Q84 42 94 38 Q90 28 100 26 Q98 16 110 14Z" fill="#3B6D11"/>
<path d="M104 6 Q92 8 90 22 Q86 32 88 44 Q92 34 98 30 Q94 22 102 16Z" fill="#6A9955"/>
<path d="M96 12 Q88 22 90 34 M86 40 Q82 48 84 56" stroke="#97C459" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<circle cx="118" cy="22" r="17" fill="#3FB68E"/>
<ellipse cx="134" cy="32" rx="12" ry="10" fill="#52C49A"/>
<ellipse cx="139" cy="29" rx="1.6" ry="2.2" fill="#085041"/>
<path d="M129 39 q5 4 10 0" stroke="#085041" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<path d="M106 8 Q100 -12 113 -7 Q116 1 114 9Z" fill="#3FB68E"/>
<path d="M108 4 Q105 -6 111 -4 Q112 1 111 6Z" fill="#9FE1CB"/>
<path d="M120 6 L131 -20 L126 8Z" fill="#DCDCAA"/>
<path d="M124 -4 l5 1.5 M122 2 l5 1.5 M127 -11 l3 1" stroke="#BA7517" stroke-width="1.2"/>
<path d="M110 2 Q122 -8 132 4 Q126 2 124 10 Q120 3 114 12 Q112 6 108 8Z" fill="#3B6D11"/>
<path d="M116 2 Q123 -2 128 4 Q122 3 120 7Z" fill="#6A9955"/>
<ellipse cx="122" cy="22" rx="7" ry="8.5" fill="#fff"/>
<ellipse cx="123.5" cy="23" rx="5.5" ry="7" fill="#0F6E56"/>
<circle cx="124" cy="24" r="3.4" fill="#04342C"/>
<circle cx="125.8" cy="20.5" r="2" fill="#fff"/>
<circle cx="122" cy="27" r="1" fill="#fff"/>
<path d="M115.5 16 Q122 11 129 15.5 M128 15 l3.5 -3 M126 13.5 l2 -4 M123 13 l0.5 -4" stroke="#04342C" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="125" cy="33" rx="4" ry="2.2" fill="#F4C0D1"/>
</g></g></g>
</g></g></g>
</svg>`;

/* Groene eenhoorn (nu): galoppeert horizontaal over het hele scherm, ter hoogte van het midden van de kaart. */
const EH_GALOP = 4000, EH_HOEK = 0, EH_BREEDTE = 180;   // ms over het hele scherm, stijghoek in graden (0 = horizontaal), breedte in px
function toonEenhoorn() {
  const oud = document.getElementById("eenhoorn");
  if (oud) oud.remove();                 // nooit twee tegelijk
  const laag = document.createElement("div");
  laag.id = "eenhoorn";
  laag.innerHTML = `<div class="eh-loper"><div class="eh-steiger">${EENHOORN_SVG}</div></div>`;
  document.body.appendChild(laag);
  laag.querySelectorAll(".eh-tw").forEach(e => e.remove());   // vaste fonkelsterretjes weg: de sterretjes stuiven nu op met de stofwolk
  const loper = laag.querySelector(".eh-loper");
  loper.style.width = EH_BREEDTE + "px";        // iets groter dan de gewone 150px
  const helling = Math.tan(EH_HOEK * Math.PI / 180);
  const begin = performance.now();
  function beeld(nu) {
    if (!laag.isConnected) return;
    const u = (nu - begin) / EH_GALOP;
    if (u >= 1) { laag.remove(); return; }
    const k = document.getElementById("kaart"), r = k ? k.getBoundingClientRect() : null;
    const midden = r && r.height && r.bottom > 0 && r.top < window.innerHeight ? r.top + r.height / 2 : window.innerHeight / 2;
    const w = loper.offsetWidth, h = loper.offsetHeight;
    const x = -w + (window.innerWidth + w) * u;
    const y = midden - h / 2 - (x + w / 2 - window.innerWidth / 2) * helling;   // licht stijgend, midden van het scherm = midden van de kaart
    loper.style.transform = `translate(${x}px, ${y}px) rotate(${-EH_HOEK}deg)`;
    loper.style.opacity = u < 0.04 ? u / 0.04 : u > 0.96 ? (1 - u) / 0.04 : 1;
    if (nu - laatsteStof > 55 && u < 0.97) { laatsteStof = nu; stofwolkje(laag, x + w * 0.22, y + h * 0.86); }
    requestAnimationFrame(beeld);
  }
  let laatsteStof = 0;
  requestAnimationFrame(beeld);
  setTimeout(() => laag.remove(), EH_GALOP + 1500); // vangnet
}

/* Stofwolkje (en soms een sterretje) dat achter de galopperende eenhoorn opstuift. */
function stofwolkje(laag, x, y) {
  const ster = Math.random() < 0.4;
  x -= Math.random() * 50;                      // wolkjes en sterretjes door elkaar langs het spoor
  const d = document.createElement("div");
  const g = ster ? 10 + Math.random() * 8 : 14 + Math.random() * 16;
  d.style.cssText = `position:absolute;left:${x - g / 2}px;top:${y - g / 2 + (Math.random() - 0.5) * 30}px;width:${g}px;height:${g}px;pointer-events:none;`;
  if (ster) {
    const kleur = Math.random() < 0.5 ? "#FFD866" : "#4EC9B0";
    d.innerHTML = `<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5 Z" fill="${kleur}"/></svg>`;
  } else {
    d.style.borderRadius = "50%";
    d.style.background = "radial-gradient(circle, rgba(210,200,180,0.75) 0%, rgba(190,180,160,0.45) 55%, rgba(190,180,160,0) 72%)";
  }
  laag.insertBefore(d, laag.firstChild);   // achter de eenhoorn
  const dx = -(20 + Math.random() * 50), dy = -(10 + Math.random() * 35), duur = 800 + Math.random() * 600;
  const a = d.animate(ster ? [                    // sterretjes blijven even lang zichtbaar als de wolkjes
    { transform: "translate(0,0) scale(0.6) rotate(0deg)", opacity: 1 },
    { transform: `translate(${dx * 0.75}px,${dy * 0.75}px) scale(1) rotate(140deg)`, opacity: 0.9, offset: 0.7 },
    { transform: `translate(${dx}px,${dy}px) scale(0.8) rotate(200deg)`, opacity: 0 }
  ] : [
    { transform: "translate(0,0) scale(0.5)", opacity: 0.9 },
    { transform: `translate(${dx}px,${dy}px) scale(2.2)`, opacity: 0 }
  ], { duration: ster ? duur * 1.4 : duur, easing: "ease-out", fill: "forwards" });
  a.onfinish = () => d.remove();
}

/* ===== Beloning: draakje =====
   Heb je een herhaling of een controle juist van een kaart die niet moeilijk is, dan vliegt er rechts een
   blauw draakje zigzaggend van onder naar boven. Op ¾ hoogte spuwt hij blauw vuur. */
let reeks = 0;

const DRAAK_SVG = `
<svg viewBox="-60 0 220 165" aria-hidden="true">
<path class="dr-tw" d="M86 140 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill="#9CDCFE"/>
<path class="dr-tw" d="M104 152 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2z" fill="#50FA7B"/>
<g class="dr-bob">
<g transform="translate(100,82)"><g class="dr-wf dr-p"><path d="M0 0 Q14 -34 40 -40 Q36 -28 44 -22 Q34 -18 38 -8 Q26 -8 24 4 Q12 -2 0 8Z" fill="#1E5A8A"/></g></g>
<g transform="translate(98,112)"><g class="dr-tail dr-p"><g transform="translate(-98,-112)">
<path d="M98 110 Q118 122 114 136 Q111 146 124 144" stroke="#569CD6" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M121 139 Q132 134 136 142 Q130 150 124 150Z" fill="#4FC1FF"/>
</g></g></g>
<circle cx="104" cy="88" r="3.5" fill="#4FC1FF"/>
<circle cx="107" cy="98" r="3.5" fill="#4FC1FF"/>
<circle cx="106" cy="108" r="3" fill="#4FC1FF"/>
<ellipse cx="88" cy="100" rx="19" ry="22" fill="#569CD6"/>
<ellipse cx="82" cy="104" rx="11" ry="15" fill="#9CDCFE"/>
<path d="M74 97 h15 M73 104 h17 M75 111 h13" stroke="#7DB9E8" stroke-width="1.4" stroke-linecap="round"/>
<text x="93" y="104" font-size="9" font-family="monospace" fill="#0E3A5F">{}</text>
<ellipse cx="79" cy="121" rx="6.5" ry="4.5" fill="#3F7FBF"/>
<ellipse cx="94" cy="122" rx="6.5" ry="4.5" fill="#3F7FBF"/>
<g transform="translate(74,90)"><g class="dr-arm dr-p"><ellipse cx="-3" cy="-6" rx="4" ry="7" fill="#3F7FBF"/></g></g>
<g transform="translate(97,86)"><g class="dr-wn dr-p">
<path d="M0 0 Q20 -32 48 -34 Q42 -22 50 -13 Q40 -11 42 0 Q30 -1 28 10 Q14 4 0 9Z" fill="#007ACC"/>
<path d="M2 2 L48 -34 M2 4 L50 -13 M2 6 L42 0 M2 8 L28 10" stroke="#4FC1FF" stroke-width="1.5" stroke-linecap="round"/>
</g></g>
<g transform="translate(76,74)"><g class="dr-head dr-p"><g transform="translate(-76,-74)">
<ellipse cx="72" cy="30" rx="5" ry="8" fill="#9CDCFE" transform="rotate(25 72 30)"/>
<ellipse cx="57" cy="28" rx="4.5" ry="7.5" fill="#9CDCFE" transform="rotate(-10 57 28)"/>
<path d="M84 46 l12 -3 -6 10Z" fill="#4FC1FF"/>
<circle cx="64" cy="54" r="25" fill="#569CD6"/>
<ellipse cx="44" cy="64" rx="12" ry="9" fill="#7DB9E8"/>
<circle cx="38" cy="60" r="1.3" fill="#0E3A5F"/>
<circle cx="43" cy="59" r="1.3" fill="#0E3A5F"/>
<path d="M37 67 Q45 79 54 67Z" fill="#0E3A5F"/>
<ellipse cx="46" cy="73" rx="4" ry="2.6" fill="#F4C0D1"/>
<g class="dr-open">
<ellipse cx="62" cy="50" rx="9" ry="10.5" fill="#0B1E2D"/>
<ellipse cx="62" cy="55" rx="6" ry="4.5" fill="#2E9E5B"/>
<circle cx="59" cy="46" r="3.4" fill="#fff"/>
<circle cx="65.5" cy="55" r="1.6" fill="#fff"/>
</g>
<path class="dr-happy" d="M54 52 Q62 42 70 52" stroke="#0B1E2D" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="75" cy="64" rx="5.5" ry="3.2" fill="#F4C0D1"/>
<ellipse cx="44" cy="54" rx="3" ry="2" fill="#F4C0D1"/>
<g transform="translate(36,66)"><g class="dr-flame dr-p"><g class="dr-flick dr-p">
<path d="M0 0 Q-20 -16 -52 -12 Q-42 -5 -76 -3 Q-46 4 -64 13 Q-32 11 -18 15 Q-8 9 0 5Z" fill="#007ACC"/>
<path d="M0 1 Q-16 -9 -42 -7 Q-32 0 -54 2 Q-30 6 -15 10 Q-6 6 0 4Z" fill="#4FC1FF"/>
<path d="M0 2 Q-10 -3 -26 -1 Q-13 4 0 3.5Z" fill="#E8F7FF"/>
<path d="M-74 -14 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6 -3.6 -3.6 -1.6 3.6 -1.6z" fill="#9CDCFE"/>
<path d="M-84 6 l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4z" fill="#50FA7B"/>
<circle cx="-66" cy="18" r="1.6" fill="#4FC1FF"/>
</g></g></g>
</g></g></g>
</g>
</svg>`;

function toonDraak() {
  const oud = document.getElementById("draakje");
  if (oud) oud.remove();                 // nooit twee tegelijk
  const laag = document.createElement("div");
  laag.id = "draakje";
  laag.innerHTML = `<div class="dr-vlieger"><div class="dr-zig">${DRAAK_SVG}</div></div>`;
  // vertrekt altijd aan de onderkant van de kaart (rechts op de kaart), ook als de kaart niet in beeld is, spuwt vuur
  // op ongeveer 70% van de kaarthoogte en vliegt daarna verder tot boven het scherm (Anicée).
  // Snelheid zoals vroeger (schermhoogte + 180 px in 6,3 s, waarvan ruim 1 s stil voor het vuur): kortere weg = korter.
  const vl = laag.querySelector(".dr-vlieger");
  let duur = 6286, vuurAan = duur * 0.56, vuurUit = duur * 0.72;
  const k = document.getElementById("kaart"), r = k && k.getBoundingClientRect();
  if (r && r.height) {
    const H = window.innerHeight, vuurY = r.bottom - r.height * 0.70;
    const y0 = r.bottom - 40, y1 = vuurY - 30, y2 = vuurY - 75, y3 = -180;
    const snel = (H + 180 - 45) / (6286 * 0.83);          // px per ms, zoals vroeger buiten het vuurmoment
    const stil = 6286 * 0.17;                             // de tijd bij het vuur, zoals vroeger
    const t1 = Math.max(400, (y0 - y1) / snel), t3 = Math.max(400, (y2 - y3) / snel);
    duur = Math.round(t1 + stil + t3); vuurAan = t1; vuurUit = t1 + stil;
    vl.style.right = Math.max(16, window.innerWidth - r.right + 16) + "px";
    vl.style.animation = "none"; vl.style.opacity = "1";
    vl.animate([
      { transform: `translateY(${y0}px)`, opacity: 0, offset: 0 },
      { opacity: 1, offset: Math.min(0.06, 200 / duur) },
      { transform: `translateY(${y1}px)`, offset: t1 / duur },
      { transform: `translateY(${y2}px)`, offset: (t1 + stil) / duur },
      { opacity: 1, offset: 0.95 },
      { transform: `translateY(${y3}px)`, opacity: 0, offset: 1 }
    ], { duration: duur, easing: "linear", fill: "forwards" });
  }
  document.body.appendChild(laag);
  setTimeout(() => laag.classList.add("vuur"), vuurAan);
  setTimeout(() => laag.classList.remove("vuur"), vuurUit);
  setTimeout(() => laag.remove(), duur + 300);
}

/* ===== Roos konijntje: om de 15 juiste antwoorden in een ronde =====
   Hopt over de hele breedte van het scherm, ter hoogte van de onderste rand van het kaartje. */
let aantalBeantwoord = 0;
let konijnTegoed = false;   // konijntje uitgesteld omdat de gele eenhoorn of het groene paardje voorging
const KONIJN_SVG = `
<svg viewBox="0 0 120 120" aria-hidden="true">
<g class="ko-lijf">
<ellipse cx="22" cy="86" rx="11" ry="10" fill="#FDE7F1"/>
<g transform="translate(70,30)"><g class="ko-oorA ko-p"><path d="M-6 0 Q-14 -34 -4 -40 Q4 -36 2 0Z" fill="#E879B4"/><path d="M-4 -4 Q-9 -28 -3 -33 Q1 -30 0 -4Z" fill="#FBC4DF"/></g></g>
<ellipse cx="60" cy="80" rx="34" ry="24" fill="#F28CC4"/>
<ellipse cx="56" cy="86" rx="18" ry="13" fill="#FBC4DF"/>
<text x="45" y="90" font-size="11" font-family="monospace" fill="#8E2F64">&lt;/&gt;</text>
<g transform="translate(40,98)"><g class="ko-poot ko-p"><ellipse cx="0" cy="4" rx="13" ry="6" fill="#E879B4"/></g></g>
<g transform="translate(78,100)"><ellipse cx="0" cy="3" rx="7" ry="5" fill="#E879B4"/></g>
<circle cx="86" cy="52" r="22" fill="#F28CC4"/>
<g transform="translate(82,32)"><g class="ko-oorB ko-p"><path d="M-6 0 Q-12 -38 0 -44 Q10 -40 6 0Z" fill="#F28CC4"/><path d="M-3 -4 Q-7 -32 1 -37 Q6 -33 3 -4Z" fill="#FBC4DF"/></g></g>
<rect x="78" y="44" width="28" height="10" rx="4" fill="#1E1E1E"/>
<rect x="80" y="46" width="10" height="6" rx="2" fill="#50FA7B"/>
<rect x="94" y="46" width="10" height="6" rx="2" fill="#50FA7B"/>
<path d="M90 49 h4" stroke="#1E1E1E" stroke-width="2"/>
<ellipse cx="106" cy="60" rx="3" ry="2.4" fill="#C586C0"/>
<path d="M101 66 q4 3 8 0" stroke="#8E2F64" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="94" cy="64" rx="4" ry="2.4" fill="#FFB3D9"/>
</g>
</svg>`;
/* ===== Roze rups: de Leitnerbak is klaar voor vandaag =====
   Een rups met 5 bolletjes (de 5 bakken) springt in 5 sprongen van links naar rechts over het eindscherm. */
const RUPS_SVG = `
<svg viewBox="0 0 210 90" aria-hidden="true">
<g class="ru-seg" style="--d:0s"><ellipse cx="22" cy="80" rx="5" ry="3" fill="#8E5A8A"/><circle cx="22" cy="62" r="15" fill="#B06AAB"/><circle cx="18" cy="57" r="5" fill="#D7A3D3"/></g>
<g class="ru-seg" style="--d:.07s"><ellipse cx="50" cy="80" rx="5" ry="3" fill="#8E5A8A"/><circle cx="50" cy="60" r="17" fill="#C586C0"/><circle cx="45" cy="54" r="5.5" fill="#E2BDDF"/></g>
<g class="ru-seg" style="--d:.14s"><ellipse cx="81" cy="80" rx="5" ry="3" fill="#8E5A8A"/><circle cx="81" cy="59" r="18" fill="#B06AAB"/><circle cx="76" cy="52" r="6" fill="#D7A3D3"/></g>
<g class="ru-seg" style="--d:.21s"><ellipse cx="113" cy="80" rx="5" ry="3" fill="#8E5A8A"/><circle cx="113" cy="58" r="19" fill="#C586C0"/><circle cx="107" cy="51" r="6" fill="#E2BDDF"/></g>
<g class="ru-seg" style="--d:.28s"><ellipse cx="146" cy="80" rx="5" ry="3" fill="#8E5A8A"/><circle cx="146" cy="57" r="20" fill="#B06AAB"/><circle cx="140" cy="49" r="6.5" fill="#D7A3D3"/></g>
<g class="ru-seg" style="--d:.35s">
<path d="M170 26 Q166 10 158 6" stroke="#8E5A8A" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="157" cy="5" r="4" fill="#DCDCAA"/>
<path d="M186 26 Q192 10 200 6" stroke="#8E5A8A" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="201" cy="5" r="4" fill="#DCDCAA"/>
<circle cx="179" cy="46" r="25" fill="#D7A3D3"/>
<ellipse cx="171" cy="42" rx="5.5" ry="6.5" fill="#2A0E2A"/><ellipse cx="189" cy="42" rx="5.5" ry="6.5" fill="#2A0E2A"/>
<circle cx="169" cy="39" r="2.2" fill="#fff"/><circle cx="187" cy="39" r="2.2" fill="#fff"/>
<path d="M170 55 Q179 63 189 55" stroke="#5A1A4A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="163" cy="53" rx="4.5" ry="2.8" fill="#F7B0D8"/><ellipse cx="196" cy="53" rx="4.5" ry="2.8" fill="#F7B0D8"/>
</g>
</svg>`;

function toonRups() {
  const oud = document.getElementById("rups");
  if (oud) oud.remove();
  const laag = document.createElement("div");
  laag.id = "rups";
  laag.innerHTML = `<div class="ru-loper">${RUPS_SVG}</div>`;
  document.body.appendChild(laag);
  const loper = laag.querySelector(".ru-loper");
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DUUR = 6000, SPRONGEN = 5, begin = performance.now();
  function beeld(nu) {
    if (!laag.isConnected) return;
    if (!document.getElementById("schermEinde").classList.contains("actief")) { laag.remove(); return; }
    const t = (nu - begin) / DUUR;
    if (t >= 1) { laag.remove(); return; }
    const sc = document.getElementById("schermEinde").getBoundingClientRect();
    const onder = sc.height ? Math.min(sc.bottom + 20, window.innerHeight - 8) : window.innerHeight - 8;
    const w = loper.offsetWidth, h = loper.offsetHeight;
    const x = -w + (window.innerWidth + w) * t;                         // van links buiten tot rechts buiten het scherm
    const ph = (t * SPRONGEN) % 1, hop = rustig ? 0 : -70 * Math.sin(Math.PI * ph);
    const sq = ph < 0.08 || ph > 0.94 ? 0.85 : 1;                       // inveren bij afzet en landing
    loper.style.transform = `translate(${x}px, ${onder - h + hop}px) scale(${2 - sq}, ${sq})`;
    loper.style.opacity = t < 0.05 ? t / 0.05 : t > 0.93 ? (1 - t) / 0.07 : 1;
    requestAnimationFrame(beeld);
  }
  requestAnimationFrame(beeld);
}

function toonKonijn() {
  const oud = document.getElementById("konijn");
  if (oud) oud.remove();
  const laag = document.createElement("div");
  laag.id = "konijn";
  laag.innerHTML = `<div class="ko-loper">${KONIJN_SVG}</div>`;
  document.body.appendChild(laag);
  const loper = laag.querySelector(".ko-loper");
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DUUR = 6500, HOPS = 11, begin = performance.now();
  function beeld(nu) {
    if (!laag.isConnected) return;
    const t = (nu - begin) / DUUR;
    if (t >= 1) { laag.remove(); return; }
    const k = document.getElementById("kaart"), r = k ? k.getBoundingClientRect() : null;
    const onder = r && r.height ? r.bottom : window.innerHeight;
    const w = loper.offsetWidth, h = loper.offsetHeight;
    const x = -w + (window.innerWidth + w) * t;                         // van links buiten tot rechts buiten het scherm
    const ph = (t * HOPS) % 1, hop = rustig ? 0 : -46 * Math.sin(Math.PI * ph);
    const sq = ph < 0.08 || ph > 0.94 ? 0.86 : 1;                       // inveren bij afzet en landing
    loper.style.transform = `translate(${x}px, ${onder - h * 0.93 + hop}px) scale(${2 - sq}, ${sq})`;
    loper.style.opacity = t < 0.06 ? t / 0.06 : t > 0.92 ? (1 - t) / 0.08 : 1;
    requestAnimationFrame(beeld);
  }
  requestAnimationFrame(beeld);
}

/* ===== Duiveltje: 3 kaarten op rij fout =====
   Hopt op een derde van links van boven naar beneden en ontploft in wolkjes en
   codetekentjes zodra zijn voetjes de onderkant van het scherm raken.
   Eén keer per foute reeks: pas na een juist antwoord kan hij opnieuw komen. */
let foutReeks = 0;
/* Moeilijke kaarten met nog één kans in deze sessie: wordt een kaart moeilijk (of had je een moeilijke kaart
   de eerste keer weer fout), dan gaat ze enkel van de stapel moeilijk als de eerstvolgende herhaling én de
   controle juist zijn. Eén fout daartussen = kans weg tot een volgende sessie. */
let kansMoeilijk = new Set();
let sessieGezien = new Set();   // kaarten die je in deze sessie al beantwoord hebt (van Start tot je de les verlaat)
// per ronde: hoe vaak (h) een kaart al terugkwam als herhaling of controle. Je ziet een foute kaart hoogstens
// 3 keer: fout, herhaling, en dan een controle (herhaling juist) of nog een herhaling (herhaling fout).
// De 3de keer is de laatste: juist = klaar, fout = vlammen (Anicée: anders val ik te veel in de herhalingen
// en geraak ik niet door de cursus).
let herhaalTeller = new Map();
const MAX_KEER = 3;
let verbrandNu = false;          // dit antwoord: de kaart gaat in vlammen op (laatste keer en nog fout)

const DUIVEL_SVG = `
<svg viewBox="0 0 170 180" aria-hidden="true"><g class="du-hop">
<g transform="translate(66,100)"><g class="du-wl du-p"><path d="M0 0 Q-24 -30 -46 -22 Q-38 -14 -44 -4 Q-32 -6 -32 6 Q-20 0 -16 12 Q-8 4 0 8Z" fill="#8E5A8A"/><path d="M-2 2 L-46 -22 M-2 4 L-44 -4 M-2 6 L-32 6" stroke="#C586C0" stroke-width="1.4" stroke-linecap="round"/></g></g>
<g transform="translate(104,100)"><g class="du-wr du-p"><path d="M0 0 Q24 -30 46 -22 Q38 -14 44 -4 Q32 -6 32 6 Q20 0 16 12 Q8 4 0 8Z" fill="#8E5A8A"/><path d="M2 2 L46 -22 M2 4 L44 -4 M2 6 L32 6" stroke="#C586C0" stroke-width="1.4" stroke-linecap="round"/></g></g>
<g transform="translate(100,138)"><g class="du-tail du-p">
<path d="M0 0 Q22 8 26 -8 Q30 -24 44 -22" stroke="#D9474F" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M40 -30 Q54 -30 52 -18 Q46 -12 40 -14 Q44 -22 40 -30Z" fill="#D9474F"/>
</g></g>
<ellipse cx="73" cy="158" rx="8" ry="5" fill="#A8323A"/>
<ellipse cx="97" cy="158" rx="8" ry="5" fill="#A8323A"/>
<ellipse cx="85" cy="128" rx="23" ry="26" fill="#F0626A"/>
<ellipse cx="85" cy="133" rx="14" ry="17" fill="#F7B0B3"/>
<text x="76" y="137" font-size="11" font-family="monospace" fill="#8A2A31">!=</text>
<g transform="translate(60,118)"><g class="du-fork du-p">
<rect x="-10" y="-62" width="3.5" height="80" rx="1.75" fill="#DCDCAA" transform="rotate(-8)"/>
<path d="M-26 -66 Q-25 -56 -16 -55 L-6 -56 Q2 -58 2 -68 L-2 -66 Q-3 -61 -7 -61 L-9 -72 L-13 -60 Q-20 -60 -22 -66Z" fill="#DCDCAA" transform="rotate(-8)"/>
<ellipse cx="-2" cy="0" rx="5.5" ry="7" fill="#D9474F"/>
</g></g>
<g transform="translate(108,116)"><g class="du-arm du-p"><ellipse cx="4" cy="-8" rx="5" ry="8" fill="#D9474F"/></g></g>
<path d="M58 44 Q50 22 62 12 Q62 28 70 38Z" fill="#DCDCAA"/>
<path d="M112 44 Q120 22 108 12 Q108 28 100 38Z" fill="#DCDCAA"/>
<path d="M58 66 L46 56 L58 78Z" fill="#F0626A"/>
<path d="M112 66 L124 56 L112 78Z" fill="#F0626A"/>
<circle cx="85" cy="70" r="30" fill="#F0626A"/>
<path d="M70 44 Q78 52 85 44 Q92 52 100 44 Q92 40 85 41 Q78 40 70 44Z" fill="#D9474F"/>
<ellipse cx="73" cy="70" rx="7.5" ry="9" fill="#2A0E14"/><ellipse cx="97" cy="70" rx="7.5" ry="9" fill="#2A0E14"/>
<ellipse cx="73" cy="74" rx="5" ry="3.5" fill="#2E9E5B"/><ellipse cx="97" cy="74" rx="5" ry="3.5" fill="#2E9E5B"/>
<circle cx="70.5" cy="66" r="2.8" fill="#fff"/><circle cx="94.5" cy="66" r="2.8" fill="#fff"/>
<circle cx="75.5" cy="74" r="1.2" fill="#fff"/><circle cx="99.5" cy="74" r="1.2" fill="#fff"/>
<path d="M65 58 L79 61 M105 58 L91 61" stroke="#8A2A31" stroke-width="2.4" stroke-linecap="round"/>
<path d="M74 84 Q85 96 98 83 Q86 88 74 84Z" fill="#5A1A22"/>
<path d="M91 86.5 l1.8 4.5 2 -5.2Z" fill="#fff"/>
<ellipse cx="64" cy="81" rx="5" ry="3" fill="#F7B0B3"/>
<ellipse cx="106" cy="81" rx="5" ry="3" fill="#F7B0B3"/>
</g></svg>`;

// wolkjes en codetekentjes van de ontploffing
const DUIVEL_BOEM = `
<i class="du-pf" style="--s:2.2;width:44px;height:44px;left:-22px;top:-22px;background:#C586C0"></i>
<i class="du-pf" style="--s:1.8;width:36px;height:36px;left:-44px;top:-6px;background:#F0626A;animation-delay:.04s"></i>
<i class="du-pf" style="--s:1.8;width:36px;height:36px;left:8px;top:-4px;background:#F0626A;animation-delay:.04s"></i>
<i class="du-pf" style="--s:1.6;width:30px;height:30px;left:-14px;top:-40px;background:#DCDCAA;animation-delay:.07s"></i>
<i class="du-pf" style="--s:1.4;width:26px;height:26px;left:-13px;top:-13px;background:#F7B0B3;animation-delay:.1s"></i>
<span class="du-pt" style="--dx:-70px;--dy:-60px;--r:-40deg;color:#DCDCAA">{</span>
<span class="du-pt" style="--dx:72px;--dy:-58px;--r:40deg;color:#DCDCAA">}</span>
<span class="du-pt" style="--dx:-88px;--dy:-8px;--r:-20deg;color:#C586C0">!=</span>
<span class="du-pt" style="--dx:86px;--dy:-14px;--r:30deg;color:#50FA7B">;</span>
<span class="du-pt" style="--dx:-40px;--dy:-96px;--r:-60deg;color:#F0626A">*</span>
<span class="du-pt" style="--dx:36px;--dy:-100px;--r:70deg;color:#4FC1FF">#</span>
<span class="du-pt" style="--dx:-58px;--dy:16px;--r:-90deg;color:#F0626A">✦</span>
<span class="du-pt" style="--dx:60px;--dy:14px;--r:90deg;color:#DCDCAA">✦</span>
<span class="du-pt" style="--dx:2px;--dy:-118px;--r:20deg;color:#C586C0">✦</span>`;

function toonDuiveltje() {
  const oud = document.getElementById("duiveltje");
  if (oud) oud.remove();                 // nooit twee tegelijk
  const laag = document.createElement("div");
  laag.id = "duiveltje";
  // zichtbare schermhoogte (op een tablet zonder de adresbalk), zodat zijn voetjes echt de onderkant raken
  laag.style.setProperty("--bodem", window.innerHeight + "px");
  laag.innerHTML = `<div class="du-valler"><div class="du-wob">${DUIVEL_SVG}</div><div class="du-fx">${DUIVEL_BOEM}</div></div>`;
  document.body.appendChild(laag);
  const val = 2500;                      // hoppen tot onderaan (snelheid 1,2)
  setTimeout(() => laag.classList.add("boem"), val);
  setTimeout(() => laag.remove(), val + 900);
}

/* ===== Beloning: gele eenhoorn =====
   Verschijnt wanneer een onderdeel op ✓ springt: je beantwoordt de laatste openstaande kaart
   van dat onderdeel juist. Hij galoppeert één rondje over het kaartje (enkel binnen de kaart), steigert
   (afremmen, achterbenen onder het lijf, voorbenen plooien, landen) en loopt vervagend verder.
   De benen worden per beeld berekend, zodat galop en steigeren vloeiend in elkaar overgaan. */
const GH_SNELHEID = 0.7;
const GH = { TA: 2800, TB: 1900, TC: 900, P: 500, BIN: 450, BOUT: 400 };   // in ms op snelheid 1
GH.D = GH.TA + GH.TB + GH.TC;
const GH_BENEN = ["hu1", "hk1", "hu2", "hk2", "fu1", "fk1", "fu2", "fk2"];

const ghSm = u => u * u * (3 - 2 * u);
const ghLerp = (a, b, u) => a + (b - a) * u;
const GH_V = 1 / 0.9;
// eerst gewoon galopperen, op het einde afremmen tot stilstand (en omgekeerd: optrekken)
function ghRem(u) { return u < 0.8 ? u * GH_V : 0.8 * GH_V + GH_V * (u - 0.8) - GH_V * (u - 0.8) * (u - 0.8) / 0.4; }
function ghOptrek(u) { return 1 - ghRem(1 - u); }
// positie op het rondje (0 = vooraan in het midden)
function ghHoek(t) {
  if (t < GH.TA) return 2 * Math.PI * ghRem(t / GH.TA);
  if (t < GH.TA + GH.TB) return 2 * Math.PI;
  return 2 * Math.PI + (Math.PI / 2) * ghOptrek(Math.min(1, (t - GH.TA - GH.TB) / GH.TC));
}

// galop: hoeken per gewricht doorheen één sprong (zelfde ritme als de groene eenhoorn)
const GH_T = {
  hu: [[0, -22], [.30, 32], [.45, 38], [.70, 0], [.90, -28], [1, -22]],
  hk: [[0, -8], [.15, -18], [.30, -4], [.45, -35], [.60, -70], [.80, -45], [.92, -12], [1, -8]],
  fu: [[0, -28], [.25, 8], [.35, 24], [.50, 18], [.65, -6], [.85, -42], [1, -28]],
  fk: [[0, -4], [.30, 2], [.40, 45], [.55, 115], [.70, 90], [.85, 10], [1, -4]],
  rty: [[0, 1], [.25, 0], [.5, 2], [.7, 0], [.87, -5], [1, 1]],
  rr: [[0, -1], [.25, -4], [.5, 1], [.7, 4], [.87, 0], [1, -1]],
  nod: [[0, -2], [.2, -6], [.55, 6], [.8, 2], [1, -2]],
};
function ghSamp(tab, ph) {
  ph = ((ph % 1) + 1) % 1;
  for (let i = 1; i < tab.length; i++) {
    if (ph <= tab[i][0]) { const a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * (ph - a[0]) / (b[0] - a[0]); }
  }
  return tab[tab.length - 1][1];
}
function ghGalop(t) {
  const ph = t / GH.P;
  return {
    hu1: ghSamp(GH_T.hu, ph), hk1: ghSamp(GH_T.hk, ph), hu2: ghSamp(GH_T.hu, ph + .9), hk2: ghSamp(GH_T.hk, ph + .9),
    fu1: ghSamp(GH_T.fu, ph + .55), fk1: ghSamp(GH_T.fk, ph + .55), fu2: ghSamp(GH_T.fu, ph + .65), fk2: ghSamp(GH_T.fk, ph + .65),
    nod: ghSamp(GH_T.nod, ph), ang: 0, dy: 0,
  };
}
// steigeren: houdingen op vaste momenten (u = 0..1), daartussen vloeiend
const GH_VELDEN = [...GH_BENEN, "nod", "ang", "dy"];
const GH_K = [
  { u: 0,   hu1: -12, hk1: -14, hu2: -18, hk2: -10, fu1: -16, fk1: 0,   fu2: -6,  fk2: 0,   nod: -6,  ang: 2,   dy: 1 },  // remmen
  { u: .16, hu1: -28, hk1: -24, hu2: -24, hk2: -22, fu1: -10, fk1: 4,   fu2: -2,  fk2: 2,   nod: -16, ang: -7,  dy: 5 },  // achterhand zakt
  { u: .36, hu1: 34,  hk1: -30, hu2: 28,  hk2: -26, fu1: -72, fk1: 128, fu2: -58, fk2: 118, nod: -6,  ang: -50, dy: 0 },  // omhoog
  { u: .70, hu1: 34,  hk1: -30, hu2: 28,  hk2: -26, fu1: -72, fk1: 128, fu2: -58, fk2: 118, nod: -6,  ang: -50, dy: 0 },  // steigeren
  { u: .86, hu1: 6,   hk1: -14, hu2: 2,   hk2: -12, fu1: -30, fk1: 20,  fu2: -14, fk2: 8,   nod: -2,  ang: -10, dy: 0 },  // voorbenen naar beneden
  { u: 1,   hu1: -6,  hk1: -14, hu2: -14, hk2: -10, fu1: -6,  fk1: 6,   fu2: 10,  fk2: 0,   nod: 4,   ang: 3,   dy: 2 },  // landen
];
function ghHouding(u) {
  let i = 1;
  while (i < GH_K.length - 1 && u > GH_K[i].u) i++;
  const a = GH_K[i - 1], b = GH_K[i], q = ghSm(Math.max(0, Math.min(1, (u - a.u) / (b.u - a.u)))), o = {};
  GH_VELDEN.forEach(f => o[f] = ghLerp(a[f], b[f], q));
  if (u > .36 && u < .70) {   // trappelen met de geplooide voorbeentjes
    const q2 = (u - .36) / .34, env = Math.sin(Math.PI * q2), w = q2 * Math.PI * 4;
    o.fu1 += 10 * Math.sin(w) * env; o.fk1 -= 22 * Math.sin(w) * env;
    o.fu2 += 10 * Math.sin(w + Math.PI) * env; o.fk2 -= 22 * Math.sin(w + Math.PI) * env;
    o.ang += 2.5 * Math.sin(q2 * Math.PI * 3) * env;
  }
  return o;
}

const GELE_EENHOORN_SVG = `
<svg viewBox="-30 -30 180 160" aria-hidden="true">
<path class="gh-tw" d="M-22 60 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFFFFF"/>
<path class="gh-tw" d="M-8 88 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#D7BA7D"/>
<g transform="translate(50,116)"><g class="gh-p gh-rear"><g transform="translate(-50,-116)">
<g transform="translate(70,90)"><g class="gh-p gh-rock"><g transform="translate(-70,-90)">
<g transform="translate(42,58)"><g class="gh-p gh-hair"><g transform="translate(-42,-58)">
<path d="M44 56 Q22 44 12 62 Q2 82 12 106 Q12 92 20 88 Q16 104 28 112 Q26 96 34 88 Q30 100 40 104 Q36 86 42 76 Q46 66 48 62Z" fill="#B5933F"/>
<path d="M40 60 Q22 58 18 76 Q16 88 22 96 Q22 82 30 76 Q28 88 34 94 Q34 78 42 68Z" fill="#D7BA7D"/>
<path d="M30 64 Q22 74 24 88" stroke="#F2E6A0" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</g></g></g>
<g transform="translate(45,70)"><g class="gh-p gh-hu2"><path d="M-8 -8 L6 -8 L3.5 22 L-3 22Z" fill="#B8B27E"/><g transform="translate(0,21)"><g class="gh-p gh-hk2"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#B8B27E"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#D7BA7D"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#5C4A1E"/></g></g></g></g>
<g transform="translate(88,70)"><g class="gh-p gh-fu2"><path d="M-5 -6 L5 -6 L3 22 L-3 22Z" fill="#B8B27E"/><g transform="translate(0,21)"><g class="gh-p gh-fk2"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#B8B27E"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#D7BA7D"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#5C4A1E"/></g></g></g></g>
<circle cx="50" cy="62" r="17" fill="#DCDCAA"/>
<ellipse cx="70" cy="66" rx="28" ry="15" fill="#DCDCAA"/>
<circle cx="90" cy="64" r="15" fill="#DCDCAA"/>
<path d="M58 78 Q70 82 84 78" stroke="#B8B27E" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<g transform="translate(52,72)"><g class="gh-p gh-hu1"><path d="M-9 -8 L7 -8 L4 22 L-3 22Z" fill="#DCDCAA"/><g transform="translate(0,21)"><g class="gh-p gh-hk1"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#DCDCAA"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#F2E6A0"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#795E26"/></g></g></g></g>
<g transform="translate(94,72)"><g class="gh-p gh-fu1"><path d="M-6 -6 L6 -6 L3.5 22 L-3.5 22Z" fill="#DCDCAA"/><g transform="translate(0,21)"><g class="gh-p gh-fk1"><rect x="-2.5" y="-1" width="5" height="18" rx="2.5" fill="#DCDCAA"/><path d="M-4 13 L4 13 L5 16 L-5 16Z" fill="#F2E6A0"/><path d="M-4 15 L4 15 L6 22 L-6 22Z" fill="#795E26"/></g></g></g></g>
<text x="40" y="66" font-size="11" font-family="monospace" fill="#795E26">&lt;/&gt;</text>
<g transform="translate(92,58)"><g class="gh-p gh-nod"><g transform="translate(-92,-58)">
<path d="M82 60 Q84 36 104 20 L126 30 Q108 44 104 70Z" fill="#DCDCAA"/>
<path d="M110 0 Q92 -6 86 12 Q76 20 80 36 Q72 46 78 60 Q82 52 88 54 Q84 42 94 38 Q90 28 100 26 Q98 16 110 14Z" fill="#B5933F"/>
<path d="M104 6 Q92 8 90 22 Q86 32 88 44 Q92 34 98 30 Q94 22 102 16Z" fill="#D7BA7D"/>
<path d="M96 12 Q88 22 90 34 M86 40 Q82 48 84 56" stroke="#F2E6A0" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<circle cx="118" cy="22" r="17" fill="#DCDCAA"/>
<ellipse cx="134" cy="32" rx="12" ry="10" fill="#E8E6C0"/>
<ellipse cx="139" cy="29" rx="1.6" ry="2.2" fill="#795E26"/>
<path d="M129 39 q5 4 10 0" stroke="#795E26" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<path d="M106 8 Q100 -12 113 -7 Q116 1 114 9Z" fill="#DCDCAA"/>
<path d="M108 4 Q105 -6 111 -4 Q112 1 111 6Z" fill="#F2E6A0"/>
<path d="M120 6 L131 -20 L126 8Z" fill="#FFFFFF"/>
<path d="M124 -4 l5 1.5 M122 2 l5 1.5 M127 -11 l3 1" stroke="#569CD6" stroke-width="1.2"/>
<path d="M110 2 Q122 -8 132 4 Q126 2 124 10 Q120 3 114 12 Q112 6 108 8Z" fill="#B5933F"/>
<path d="M116 2 Q123 -2 128 4 Q122 3 120 7Z" fill="#D7BA7D"/>
<ellipse cx="122" cy="22" rx="7" ry="8.5" fill="#fff"/>
<ellipse cx="123.5" cy="23" rx="5.5" ry="7" fill="#8A6D1E"/>
<circle cx="124" cy="24" r="3.4" fill="#2B1D00"/>
<circle cx="125.8" cy="20.5" r="2" fill="#fff"/>
<circle cx="122" cy="27" r="1" fill="#fff"/>
<path d="M115.5 16 Q122 11 129 15.5 M128 15 l3.5 -3 M126 13.5 l2 -4 M123 13 l0.5 -4" stroke="#2B1D00" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="125" cy="33" rx="4" ry="2.2" fill="#F4C0D1"/>
</g></g></g>
</g></g></g>
</g></g></g>
</svg>`;

function toonGeleEenhoorn() {
  const oud = document.getElementById("geleEenhoorn");
  if (oud) oud.remove();                 // nooit twee tegelijk
  const laag = document.createElement("div");
  laag.id = "geleEenhoorn";
  laag.innerHTML = `<div class="gh-loper">${GELE_EENHOORN_SVG}</div>`;
  document.body.appendChild(laag);
  const loper = laag.querySelector(".gh-loper");
  const deel = n => laag.querySelector(".gh-" + n);
  const E = {};
  GH_BENEN.forEach(k => E[k] = deel(k));
  const rearEl = deel("rear"), rockEl = deel("rock"), nodEl = deel("nod");
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const kaartEl = document.getElementById("kaart");
  const begin = performance.now();

  function beeld(nu) {
    if (!laag.isConnected) return;
    const t = (nu - begin) * GH_SNELHEID;
    if (t >= GH.D) { laag.remove(); return; }
    // de laag ligt precies over het kaartje (elk beeld opnieuw, zodat hij meeloopt als je scrolt):
    // wat buiten de kaart komt, wordt afgeknipt met de afgeronde hoeken van de kaart
    const r = kaartEl ? kaartEl.getBoundingClientRect() : null;
    const opKaart = r && r.width > 0 && r.height > 0;
    const kx = opKaart ? r.left : 0, ky = opKaart ? r.top : 0;
    const kb = opKaart ? r.width : window.innerWidth, kh = opKaart ? r.height : window.innerHeight;
    laag.style.left = kx + "px"; laag.style.top = ky + "px";
    laag.style.width = kb + "px"; laag.style.height = kh + "px";
    laag.style.borderRadius = opKaart ? getComputedStyle(kaartEl).borderRadius : "0";
    // 160 px breed, op een smalle kaart iets kleiner zodat hij er nog op past
    const w = Math.min(160, kb * 0.42), h = w * 160 / 180;
    loper.style.width = w + "px";
    // plaats op het rondje binnen de kaart: vooraan groter en naar rechts, achteraan kleiner en naar links
    const hoek = ghHoek(t), rx = Math.max(0, kb / 2 - w * 0.6), ry = Math.min(48, kh * 0.12);
    const x = rx * Math.sin(hoek), y = ry * Math.cos(hoek), schaal = 0.82 + 0.18 * Math.cos(hoek);
    let sx = Math.cos(hoek);
    sx = (sx < 0 ? -1 : 1) * Math.max(Math.abs(sx), 0.18);
    loper.style.transform = `translate(${kb / 2 + x - w / 2}px, ${kh / 2 + y - h / 2 + 10}px) scale(${sx * schaal}, ${schaal})`;
    const uit = t < GH.TA + GH.TB ? 1 : 1 - (t - GH.TA - GH.TB) / GH.TC;
    loper.style.opacity = Math.max(0, Math.min(1, t / 300, uit));

    // benen: galop, en rond het steigeren vloeiend overgaan naar de steigerhoudingen
    const G = rustig ? ghHouding(1) : ghGalop(t);
    let H = null, mix = 0;
    if (t >= GH.TA - GH.BIN && t < GH.TA) { mix = ghSm((t - (GH.TA - GH.BIN)) / GH.BIN); H = ghHouding(0); }
    else if (t >= GH.TA && t < GH.TA + GH.TB) { mix = 1; H = ghHouding((t - GH.TA) / GH.TB); }
    else if (t >= GH.TA + GH.TB && t < GH.TA + GH.TB + GH.BOUT) { mix = 1 - ghSm((t - GH.TA - GH.TB) / GH.BOUT); H = ghHouding(1); }
    const V = {};
    GH_VELDEN.forEach(f => V[f] = H ? ghLerp(G[f], H[f], mix) : G[f]);
    GH_BENEN.forEach(k => E[k].style.transform = `rotate(${V[k]}deg)`);
    nodEl.style.transform = `rotate(${V.nod}deg)`;
    const ph = t / GH.P, wieg = rustig ? 0 : 1 - mix;
    rockEl.style.transform = `translateY(${ghSamp(GH_T.rty, ph) * wieg}px) rotate(${ghSamp(GH_T.rr, ph) * wieg}deg)`;
    rearEl.style.transform = `translateY(${V.dy}px) rotate(${V.ang}deg)`;
    requestAnimationFrame(beeld);
  }
  requestAnimationFrame(beeld);
}

/* ===== Groot duiveltje: 10 kaarten op rij fout =====
   Hopt op een derde van links naar beneden, net zoals het gewone duiveltje. Halverwege de
   hoogte van je kaart ontploft hij in 5 kleine duiveltjes (elk een eigen kleur en "fout" op
   hun buik). Die vliegen alle kanten op en ontploffen elk tegen de rand van het scherm.
   Eén keer per foute reeks: pas na een juist antwoord kan hij opnieuw komen. */
const GD = { P: 833, TV: 2500, BD: 650, SNEL: 0.75 };   // hopje, valtijd, duur van een ontploffing (ms), snelheid kleintjes (px/ms)

function gdDuivel(c) {
  return `<svg viewBox="0 0 170 180" aria-hidden="true"><g class="gd-sq">
<g transform="translate(66,100)"><g class="gd-p gd-wl"><path d="M0 0 Q-24 -30 -46 -22 Q-38 -14 -44 -4 Q-32 -6 -32 6 Q-20 0 -16 12 Q-8 4 0 8Z" fill="${c.w}"/><path d="M-2 2 L-46 -22 M-2 4 L-44 -4 M-2 6 L-32 6" stroke="${c.wl}" stroke-width="1.4" stroke-linecap="round"/></g></g>
<g transform="translate(104,100)"><g class="gd-p gd-wr"><path d="M0 0 Q24 -30 46 -22 Q38 -14 44 -4 Q32 -6 32 6 Q20 0 16 12 Q8 4 0 8Z" fill="${c.w}"/><path d="M2 2 L46 -22 M2 4 L44 -4 M2 6 L32 6" stroke="${c.wl}" stroke-width="1.4" stroke-linecap="round"/></g></g>
<g transform="translate(100,138)"><g class="gd-p gd-tail"><path d="M0 0 Q22 8 26 -8 Q30 -24 44 -22" stroke="${c.d}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 -30 Q54 -30 52 -18 Q46 -12 40 -14 Q44 -22 40 -30Z" fill="${c.d}"/></g></g>
<ellipse cx="73" cy="158" rx="8" ry="5" fill="${c.f}"/><ellipse cx="97" cy="158" rx="8" ry="5" fill="${c.f}"/>
<ellipse cx="85" cy="128" rx="23" ry="26" fill="${c.b}"/><ellipse cx="85" cy="133" rx="14" ry="17" fill="${c.l}"/>
<text x="85" y="137" text-anchor="middle" font-size="${c.t.length > 2 ? 9 : 11}" font-family="monospace" fill="${c.x}">${c.t}</text>
<g transform="translate(60,118)"><g class="gd-p gd-fork"><rect x="-10" y="-62" width="3.5" height="80" rx="1.75" fill="#DCDCAA" transform="rotate(-8)"/><path d="M-26 -66 Q-25 -56 -16 -55 L-6 -56 Q2 -58 2 -68 L-2 -66 Q-3 -61 -7 -61 L-9 -72 L-13 -60 Q-20 -60 -22 -66Z" fill="#DCDCAA" transform="rotate(-8)"/><ellipse cx="-2" cy="0" rx="5.5" ry="7" fill="${c.d}"/></g></g>
<g transform="translate(108,116)"><g class="gd-p gd-arm"><ellipse cx="4" cy="-8" rx="5" ry="8" fill="${c.d}"/></g></g>
<path d="M58 44 Q50 22 62 12 Q62 28 70 38Z" fill="#DCDCAA"/><path d="M112 44 Q120 22 108 12 Q108 28 100 38Z" fill="#DCDCAA"/>
<path d="M58 66 L46 56 L58 78Z" fill="${c.b}"/><path d="M112 66 L124 56 L112 78Z" fill="${c.b}"/>
<circle cx="85" cy="70" r="30" fill="${c.b}"/>
<path d="M70 44 Q78 52 85 44 Q92 52 100 44 Q92 40 85 41 Q78 40 70 44Z" fill="${c.d}"/>
<ellipse cx="73" cy="70" rx="7.5" ry="9" fill="#2A0E14"/><ellipse cx="97" cy="70" rx="7.5" ry="9" fill="#2A0E14"/>
<ellipse cx="73" cy="74" rx="5" ry="3.5" fill="#2E9E5B"/><ellipse cx="97" cy="74" rx="5" ry="3.5" fill="#2E9E5B"/>
<circle cx="70.5" cy="66" r="2.8" fill="#fff"/><circle cx="94.5" cy="66" r="2.8" fill="#fff"/>
<circle cx="75.5" cy="74" r="1.2" fill="#fff"/><circle cx="99.5" cy="74" r="1.2" fill="#fff"/>
<path d="M65 58 L79 61 M105 58 L91 61" stroke="${c.x}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M74 84 Q85 96 98 83 Q86 88 74 84Z" fill="#5A1A22"/><path d="M91 86.5 l1.8 4.5 2 -5.2Z" fill="#fff"/>
<ellipse cx="64" cy="81" rx="5" ry="3" fill="${c.l}"/><ellipse cx="106" cy="81" rx="5" ry="3" fill="${c.l}"/>
</g></svg>`;
}
const GD_GROOT = { b: "#F0626A", l: "#F7B0B3", d: "#D9474F", f: "#A8323A", w: "#8E5A8A", wl: "#C586C0", x: "#8A2A31", t: "!=" };
// de 5 kleintjes: eigen kleur, eigen "fout" op de buik en de richting waarin ze wegvliegen (graden)
const GD_KLEIN = [
  { b: "#F14C4C", l: "#F9B4B4", d: "#C93636", f: "#8E2424", w: "#7A2E2E", wl: "#F48771", x: "#6B1A1A", t: "404",  a: -100 },
  { b: "#C586C0", l: "#E4C1E1", d: "#A066A0", f: "#6F3F6B", w: "#5A3358", wl: "#D7A6D3", x: "#4A2448", t: "NaN",  a: -25 },
  { b: "#CE9178", l: "#EBC6B4", d: "#B07058", f: "#7A4A35", w: "#6E4A3A", wl: "#E0B29C", x: "#5A3020", t: "null", a: 30 },
  { b: "#E06C9F", l: "#F2B8D0", d: "#C04F82", f: "#86325A", w: "#7A3A5C", wl: "#F0A0C4", x: "#5E1E3E", t: "err",  a: 110 },
  { b: "#D16969", l: "#EFB3B3", d: "#B04A4A", f: "#7A2E2E", w: "#6A3A4A", wl: "#E89A9A", x: "#5A1E1E", t: ";;",   a: 190 },
];
const GD_TEKENS = ["{", "}", "!=", ";", "*", "#", "✦", "✦"];

// één ontploffing (wolkjes en codetekentjes), stap per stap getekend met gdToonWolk
function gdMaakWolk(laag, kleuren, groot) {
  const e = document.createElement("div");
  e.className = "gd-wolk";
  const s = groot ? 1.3 : 0.8, n = groot ? 8 : 5;
  const puffs = [[44, -22, -22, 2.2, 0, kleuren[0]], [36, -44, -6, 1.8, 40, kleuren[1]], [36, 8, -4, 1.8, 40, kleuren[1]],
                 [30, -14, -40, 1.6, 70, "#DCDCAA"], [26, -13, -13, 1.4, 100, kleuren[2]]];
  const tekens = [];
  for (let i = 0; i < n; i++) {
    const h = i / n * Math.PI * 2 + 0.4;
    tekens.push([GD_TEKENS[i % GD_TEKENS.length], ["#DCDCAA", "#C586C0", "#50FA7B", "#4FC1FF", kleuren[0]][i % 5],
                 Math.cos(h) * (groot ? 90 : 55), Math.sin(h) * (groot ? 80 : 50), (i % 2 ? 1 : -1) * 60]);
  }
  e.innerHTML = puffs.map(p => `<i style="width:${p[0] * s}px;height:${p[0] * s}px;left:${p[1] * s}px;top:${p[2] * s}px;background:${p[5]}"></i>`).join("") +
                tekens.map(t => `<span style="color:${t[1]}">${t[0]}</span>`).join("");
  laag.appendChild(e);
  return { e, puffs, tekens, I: [...e.querySelectorAll("i")], S: [...e.querySelectorAll("span")] };
}
function gdToonWolk(W, k, x, y) {
  if (k < 0 || k > 1) { W.e.style.display = "none"; return; }
  W.e.style.display = "block";
  W.e.style.transform = `translate(${x}px, ${y}px)`;
  W.I.forEach((el, i) => {
    const p = W.puffs[i], kk = Math.max(0, k - p[4] / GD.BD);
    el.style.transform = `scale(${0.2 + (p[3] - 0.2) * Math.min(1, kk * 1.3)})`;
    el.style.opacity = kk <= 0 ? 0 : Math.max(0, 0.95 * (1 - kk));
  });
  W.S.forEach((el, i) => {
    const t = W.tekens[i];
    el.style.transform = `translate(${t[2] * k}px, ${t[3] * k}px) scale(${0.4 + 0.6 * k}) rotate(${t[4] * k}deg)`;
    el.style.opacity = k < 0.8 ? 1 : 1 - (k - 0.8) / 0.2;
  });
}

function toonGrootDuiveltje() {
  const oud = document.getElementById("grootDuiveltje");
  if (oud) oud.remove();                 // nooit twee tegelijk
  const laag = document.createElement("div");
  laag.id = "grootDuiveltje";
  document.body.appendChild(laag);
  const maak = (c, breedte) => { const e = document.createElement("div"); e.className = "gd-duivel"; e.style.width = breedte + "px"; e.innerHTML = gdDuivel(c); laag.appendChild(e); return e; };
  const groot = maak(GD_GROOT, 100);
  const grootSq = groot.querySelector(".gd-sq");
  const klein = GD_KLEIN.map(c => maak(c, 44));
  const midden = gdMaakWolk(laag, ["#C586C0", "#F0626A", "#F7B0B3"], true);
  const randen = GD_KLEIN.map(c => gdMaakWolk(laag, [c.b, c.d, c.l], false));

  // waar ontploft hij? op een derde van links, op halve hoogte van je kaart (zoals ze nu op het scherm staat)
  const B = window.innerWidth, H = window.innerHeight;
  const kaartEl = document.getElementById("kaart");
  const r = kaartEl ? kaartEl.getBoundingClientRect() : null;
  const bx = B / 3, by = r && r.height ? r.top + r.height / 2 : H / 2, m = 20;
  // waar raakt elk kleintje de rand van het scherm, en hoe lang vliegt het daarheen
  const doelen = GD_KLEIN.map(c => {
    const h = c.a * Math.PI / 180, dx = Math.cos(h), dy = Math.sin(h);
    const tx = dx > 0 ? (B - m - bx) / dx : dx < 0 ? (m - bx) / dx : Infinity;
    const ty = dy > 0 ? (H - m - by) / dy : dy < 0 ? (m - by) / dy : Infinity;
    const afstand = Math.min(tx, ty);
    return { x: bx + dx * afstand, y: by + dy * afstand, duur: Math.max(380, Math.min(900, afstand / GD.SNEL)) };
  });
  const T0 = GD.TV + 60;
  const einde = T0 + Math.max(...doelen.map(d => d.duur)) + GD.BD + 50;
  const lerp = (a, b, u) => a + (b - a) * u;
  const begin = performance.now();

  function beeld(nu) {
    if (!laag.isConnected) return;
    const t = nu - begin;
    if (t >= einde) { laag.remove(); return; }
    // het grote duiveltje: 2 hopjes, bij de 3de landing (halverwege de kaart) ontploft hij
    if (t < GD.TV + 130) {
      const ph = (t % GD.P) / GD.P, hop = t < GD.TV ? -58 * Math.sin(Math.PI * ph) : 0;
      const wieg = 17 * Math.sin(t / GD.P * Math.PI), draai = 6 * Math.sin(t / GD.P * Math.PI);
      const y = lerp(-170, by - 74, Math.min(1, t / GD.TV)) + hop;   // 74 = midden van zijn lijf in de tekening
      let sq = ph < 0.1 ? lerp(0.84, 1, ph / 0.1) : ph > 0.92 ? lerp(1, 0.84, (ph - 0.92) / 0.08) : 1, sc = 1, op = 1;
      if (t >= GD.TV) { const k = (t - GD.TV) / 130; sq = lerp(0.7, 0.3, k); sc = 1 - k; op = 1 - k; }
      groot.style.transform = `translate(${bx - 50 + wieg}px, ${y}px) rotate(${draai}deg) scale(${sc})`;
      grootSq.style.transform = `scale(${2 - sq}, ${sq})`;
      groot.style.opacity = op;
    } else groot.style.opacity = 0;
    gdToonWolk(midden, (t - GD.TV) / GD.BD, bx, by);
    // de 5 kleintjes vliegen naar de rand van het scherm en ontploffen daar
    doelen.forEach((d, i) => {
      const k = (t - T0) / d.duur;
      if (k >= 0 && k < 1) {
        const pop = Math.min(1, 0.3 + k / 0.15 * 0.7);
        klein[i].style.opacity = 1;
        klein[i].style.transform = `translate(${lerp(bx, d.x, k) - 22}px, ${lerp(by, d.y, k) - 26}px) rotate(${(i % 2 ? 1 : -1) * 240 * k}deg) scale(${pop})`;
      } else klein[i].style.opacity = 0;
      gdToonWolk(randen[i], (t - T0 - d.duur) / GD.BD, d.x, d.y);
    });
    requestAnimationFrame(beeld);
  }
  requestAnimationFrame(beeld);
}

/* Sneltoetsen op het oefenscherm:
   spatie = kaart omdraaien, ← = wist ik niet (rood), → = wist ik (groen), w = weggooien */
document.addEventListener("keydown", e => {
  if (e.repeat) return;
  // vergrote tekening open? Esc, spatie of G sluit ze
  const groot = document.getElementById("grootFig");
  if (groot && groot.classList.contains("open")) {
    if (["Escape", "Space", "KeyG"].includes(e.code)) { e.preventDefault(); sluitGroot(); }
    return;
  }
  // Z (of Ctrl+Z): laatste actie ongedaan maken, ook op het eindscherm
  if ((e.key === "z" || e.key === "Z") &&
      (document.getElementById("schermOefenen").classList.contains("actief") ||
       document.getElementById("schermEinde").classList.contains("actief"))) {
    e.preventDefault();
    maakOngedaan();
    return;
  }
  if (!document.getElementById("schermOefenen").classList.contains("actief")) return;
  if (e.key === "g" || e.key === "G") { e.preventDefault(); vergrootHuidige(); return; }
  // pijltjes werken zodra je het antwoord gezien hebt (ook als je de kaart terug omdraaide)
  const knoppenZichtbaar = document.getElementById("antwoordKnoppen").style.display === "flex";

  if (e.code === "Space") {
    e.preventDefault();                                       // niet laten scrollen
    if (document.activeElement) document.activeElement.blur(); // geen knop per ongeluk indrukken
    draaiOm();
  } else if (e.key === "ArrowLeft" && knoppenZichtbaar) {    // pas na het omdraaien
    e.preventDefault();
    volgende(false);
  } else if (e.key === "ArrowRight" && knoppenZichtbaar) {
    e.preventDefault();
    volgende(true);
  } else if (e.key === "w" || e.key === "W") {              // w = kaart weggooien
    e.preventDefault();
    gooiWeg();
  } else if (e.key === "s" || e.key === "S") {              // s = ster: favoriet aan of uit
    e.preventDefault();
    wisselFavoriet();
  }
});

toonVakken();
herstelSessie();

/* "Oefen 20 / 50 kaarten": hoogstens één van de twee aan (allebei uit = alle kaarten).
   Aan: "Kaarten schudden" en "Foute kaarten herhalen" staan uit en zijn grijs.
   Weer uit: herhalen staat terug zoals je het in deze sessie gekozen had (schudden geldt toch maar één ronde).
   De keuze blijft bewaard zolang dit tabblad open is (sessionStorage "aantal"). */
function pasAantalToe() {
  const aan = gekozenAantal() > 0;
  if (vinkjesVoorLb !== null) return;   // tijdens het starten van de Leitnerbak niets veranderen
  const schudden = document.getElementById("schudden"), herhalen = document.getElementById("herhalen");
  if (aan) { schudden.checked = false; herhalen.checked = false; }
  else if (herhalen.disabled) { try { herhalen.checked = sessionStorage.getItem("herhalen") !== "nee"; } catch (e) { herhalen.checked = true; } }
  [schudden, herhalen].forEach(el => { el.disabled = aan; el.closest("label").classList.toggle("grijs", aan); });
}
document.querySelectorAll('input[name="aantalKeuze"]').forEach(c => c.addEventListener("change", () => {
  document.querySelectorAll('input[name="aantalKeuze"]').forEach(x => { if (x !== c) x.checked = false; });
  try { sessionStorage.setItem("aantal", c.checked ? c.value : ""); } catch (e) {}
  pasAantalToe();
}));
const herstelAantal = () => {
  let w = ""; try { w = sessionStorage.getItem("aantal") || ""; } catch (e) {}
  document.querySelectorAll('input[name="aantalKeuze"]').forEach(x => { x.checked = (x.value === w); });
  pasAantalToe();
};

/* aangevinkte hoofdstukken bewaren; schudden staat altijd uit als je de app opent (geldt enkel voor één ronde) */
document.getElementById("hoofdstukLijst").addEventListener("change", () => {
  const vakjes = [...document.querySelectorAll("#hoofdstukLijst input")];
  document.getElementById("alles").checked = vakjes.every(c => c.checked);   // ook "Alle hoofdstukken selecteren" juist zetten
  bewaarSessie(); telFavorieten(); telLeitner();
});
document.getElementById("alles").addEventListener("change", () => setTimeout(() => bewaarSessie()));
(() => {
  const schudden = document.getElementById("schudden");
  schudden.checked = false;
  try { localStorage.removeItem("schudden"); } catch (e) {}   // oude, onthouden keuze opruimen
  const herhalen = document.getElementById("herhalen");
  // standaard aangevinkt telkens je de app opent; uitvinken geldt tot je de app opnieuw opent.
  // (Een Leitner-ronde gebruikt het herhalen nooit, aangevinkt of niet.)
  // aan bij het opstarten en telkens je een vak kiest; binnen dezelfde sessie (ook na herladen) blijft je keuze staan
  const sessieKeuze = () => { try { return sessionStorage.getItem("herhalen") !== "nee"; } catch (e) { return true; } };
  herhalen.checked = sessieKeuze();
  try { localStorage.removeItem("herhalen"); } catch (e) {}   // oude, onthouden keuze opruimen
  herhalen.addEventListener("change", () => {
    if (vinkjesVoorLb === null) try { sessionStorage.setItem("herhalen", herhalen.checked ? "ja" : "nee"); } catch (e) {}
  });
  window.addEventListener("pageshow", () => { herhalen.checked = sessieKeuze(); herstelAantal(); });   // ook als de browser bij herladen oude vinkjes terugzet
  herstelAantal();
})();

// scherm groter/kleiner gemaakt: kaarthoogte opnieuw berekenen
window.addEventListener("resize", () => {
  if (document.getElementById("schermOefenen").classList.contains("actief")) { pasHoogteAan(); pasOverzichtAan(); }
});
// tablet: de adresbalk van de browser verschijnt of verdwijnt (de zichtbare hoogte verandert zonder gewone resize)
if (window.visualViewport) window.visualViewport.addEventListener("resize", () => {
  if (document.getElementById("schermOefenen").classList.contains("actief")) pasOverzichtAan();
});

// startscherm: de groene eenhoorn als symbooltje voor de titel
(function () {
  const el = document.getElementById("titelDieren");
  if (el) el.innerHTML = `<span class="titel-dier">${EENHOORN_SVG}</span>`;
})();

/* ===== Paddenstoeltjes (vuurvliegjes) =====
   Controle juist bij een kaart die niet moeilijk geworden is: over de hele kaart verschijnen heel kleine
   paddenstoeltjes in VS Code-kleuren. Ze gloeien, zweven een beetje omhoog, flikkeren en vervagen (ongeveer 2 s). */
/* ===== Vlammen: de kaart gaat in vlammen op =====
   Een kaart die in deze ronde niet meer terugkomt (na 1 herhaling nog fout), brandt op van onder naar boven:
   een gekartelde, gloeiende brandrand schuift omhoog, de kaart verdwijnt eronder, en vlammetjes in de
   kleuren van de app (rood, oranje, geel, roze, turkoois, blauw) stijgen op. Daarna komt de volgende kaart.
   Ze zit in de Leitnerbak, dus je ziet ze daar terug. */
// kleurverloop van een vlammetje over zijn leven: geel, oranje, rood, dan roze/paars en op het einde turkoois of blauw
const VLAM_LEVEN = [[0.12, "#DCDCAA"], [0.26, "#CE9178"], [0.42, "#F44747"], [0.6, "#F28CC4"], [0.78, "#C586C0"]];
function vlamKleur(a, tint) {
  for (const [grens, kleur] of VLAM_LEVEN) if (a < grens) return kleur;
  return tint < 0.5 ? "#4EC9B0" : "#569CD6";
}
/* Elektriseren (Anicée): juist, en de kaart komt niet meer terug (niet moeilijk, niet in de Leitnerbak, geen herhaling
   meer gepland). Enkel de rand doet mee, de kaart zelf blijft staan. Samen ongeveer 1,25 s:
   1. de rand licht groen op (juist), 0,3 s;  2. hij kleurt blauw in de tinten van het draakje, 0,2 s;
   3. hij wordt ijzig en er lopen elektrische bliksems door, 0,5 s;  4. de rand dooft uit, 0,25 s.
   (Functie heet nog toonVerdamp. De damp-code blijft ongebruikt staan; elektrische paddenstoeltjes: voor later.)
   Komt bovenop de andere beloningen (draakje enz.). */
function toonVerdamp(klaar) {
  const kaart = document.getElementById("kaart");
  const r = kaart ? kaart.getBoundingClientRect() : null;
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!r || !r.height || rustig) { klaar(); return; }
  const M = 110, dpr = window.devicePixelRatio || 1;     // ruimte rond de kaart voor de damp
  const W = r.width + 2 * M, H = r.height + 2 * M;
  function maakDoek(filter) {
    const d = document.createElement("canvas");
    d.width = W * dpr; d.height = H * dpr;
    d.style.cssText = `position:fixed;z-index:61;pointer-events:none;left:${r.left - M}px;top:${r.top - M}px;` +
      `width:${W}px;height:${H}px;${filter}`;
    document.body.appendChild(d);
    const c = d.getContext("2d"); c.scale(dpr, dpr);
    return [d, c];
  }
  const [dampDoek, dc] = maakDoek("filter:blur(5px);");   // wazige damp
  const [ijsDoek, ic] = maakDoek("");                      // scherpe rand en vonken
  const X0 = M, Y0 = M, X1 = M + r.width, Y1 = M + r.height, RAD = 10;
  const omtrek = 2 * (r.width + r.height);
  function opRand(u) {                                   // punt op de rand (u van 0 tot 1) + richting naar buiten
    let d = u * omtrek;
    if (d < r.width) return [X0 + d, Y0, 0, -1];
    d -= r.width; if (d < r.height) return [X1, Y0 + d, 1, 0];
    d -= r.height; if (d < r.width) return [X1 - d, Y1, 0, 1];
    d -= r.width; return [X0, Y1 - d, -1, 0];
  }
  function randPad(c) { c.beginPath(); if (c.roundRect) c.roundRect(X0, Y0, r.width, r.height, RAD); else c.rect(X0, Y0, r.width, r.height); }
  function zigzag(x1, y1, x2, y2, ruw) {                 // een elektrische vonk tussen 2 punten
    const n = 7; ic.moveTo(x1, y1);
    for (let i = 1; i < n; i++) {
      const f = i / n, nx = -(y2 - y1), ny = x2 - x1, l = Math.hypot(nx, ny) || 1, o = (Math.random() - 0.5) * ruw;
      ic.lineTo(x1 + (x2 - x1) * f + nx / l * o, y1 + (y2 - y1) * f + ny / l * o);
    }
    ic.lineTo(x2, y2);
  }
  const KLEUREN = ["232,247,255", "156,220,254", "79,193,255", "86,156,214"];   // #E8F7FF #9CDCFE #4FC1FF #569CD6 (draakje)
  const damp = [];
  function nieuweDamp(x, y, nx, ny) {                    // nx, ny: richting naar buiten
    damp.push({ x0: x, y0: y, nx, ny, geboren: performance.now() - begin, snel: 110 + Math.random() * 110,
      zwaai: 6 + Math.random() * 16, fase: Math.random() * 6.3, freq: 3 + Math.random() * 4, g: 5 + Math.random() * 6,
      leef: 300 + Math.random() * 150, max: (0.14 + Math.random() * 0.16) * 2.2, k: KLEUREN[damp.length % 4] });
  }
  function tekenDamp(t) {
    for (const d of damp) {
      const l = t - d.geboren;
      if (l < 0 || l > d.leef) continue;
      const u = l / d.leef, sec = l / 1000;
      const weg = d.snel * sec + 30 * u * u, golf = Math.sin(d.fase + sec * d.freq) * d.zwaai * u;   // weg van de rand, golvend opzij
      const x = d.x0 + d.nx * weg - d.ny * golf, y = d.y0 + d.ny * weg + d.nx * golf;
      const g = d.g * (1 + 2.2 * u), a = d.max * Math.sin(Math.PI * Math.min(1, u * 1.15));
      if (a <= 0) continue;
      const grad = dc.createRadialGradient(x, y, 0, x, y, g);
      grad.addColorStop(0, `rgba(${d.k},${a.toFixed(3)})`); grad.addColorStop(1, `rgba(${d.k},0)`);
      dc.fillStyle = grad; dc.beginPath(); dc.arc(x, y, g, 0, Math.PI * 2); dc.fill();
    }
  }
  function blauweRand(f) {                               // van groen #73c991 naar blauw #4FC1FF
    const m = (a, b) => Math.round(a + (b - a) * f);
    return `rgb(${m(115, 79)},${m(201, 193)},${m(145, 255)})`;
  }
  const GROEN = 300, BLAUW = 200, IJS = 100, STROOM = 400, DUUR = 1250;
  const T_IJS = GROEN + BLAUW, T_DAMP = T_IJS + IJS + STROOM;
  kaart.classList.add("flits-goed");
  setTimeout(() => { kaart.classList.remove("flits-goed"); kaart.classList.add("rand-weg"); }, GROEN);   // vanaf nu tekent het canvas de rand
  const begin = performance.now();
  function beeld(nu) {
    const t = nu - begin;
    dc.clearRect(0, 0, W, H); ic.clearRect(0, 0, W, H);
    if (t > GROEN && t <= T_IJS) {                       // groen wordt blauw
      randPad(ic); ic.strokeStyle = blauweRand((t - GROEN) / BLAUW); ic.lineWidth = 2;
      ic.shadowColor = "rgba(79,193,255,0.6)"; ic.shadowBlur = 14; ic.stroke(); ic.shadowBlur = 0;
    }
    if (t > T_IJS) {
      const weg = Math.max(0, Math.min(1, (t - T_DAMP) / 250));   // na de bliksems dooft de rand
      if (weg < 1) {                                     // ijzige blauwe rand, die vervaagt als het ijs verdampt
        randPad(ic); ic.strokeStyle = `rgba(156,220,254,${(1 - weg).toFixed(3)})`; ic.lineWidth = 3;
        ic.shadowColor = "rgba(79,193,255,0.9)"; ic.shadowBlur = 14; ic.stroke(); ic.shadowBlur = 0;
      }
      if (t > T_IJS + IJS * 0.6 && t < T_DAMP) {         // elektrische vonken lopen door het ijs
        ic.save(); ic.shadowColor = "rgba(79,193,255,1)"; ic.shadowBlur = 10;
        for (let n = 0; n < 4; n++) {
          const u = Math.random(), [x1, y1] = opRand(u), [x2, y2] = opRand((u + 0.04 + Math.random() * 0.08) % 1);
          ic.beginPath(); zigzag(x1, y1, x2, y2, 14);
          ic.strokeStyle = n % 2 ? "rgba(255,255,255,0.95)" : "rgba(79,193,255,0.95)"; ic.lineWidth = n % 2 ? 1.2 : 2; ic.stroke();
        }
        ic.restore();
      }
    }
    tekenDamp(t);
    if (t < DUUR) requestAnimationFrame(beeld);
    else {
      dampDoek.remove(); ijsDoek.remove();
      kaart.classList.remove("flits-goed", "rand-weg");
      klaar();
    }
  }
  requestAnimationFrame(beeld);
}

function toonVlammen(klaar) {
  const kaart = document.getElementById("kaart");
  const r = kaart ? kaart.getBoundingClientRect() : null;
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!r || !r.height || rustig) { if (kaart) kaart.style.opacity = ""; klaar(); return; }
  const BOVEN = 140;                                      // ruimte boven de kaart voor de opstijgende vlammen
  const doek = document.createElement("canvas");
  const dpr = window.devicePixelRatio || 1;
  doek.width = (r.width + 80) * dpr; doek.height = (r.height + BOVEN + 40) * dpr;
  doek.style.cssText = `position:fixed;z-index:61;pointer-events:none;left:${r.left - 40}px;top:${r.top - BOVEN}px;` +
    `width:${r.width + 80}px;height:${r.height + BOVEN + 40}px;`;
  document.body.appendChild(doek);
  const cx = doek.getContext("2d");
  cx.scale(dpr, dpr);
  const ox = 40, oy = BOVEN;                              // de kaart begint op (ox, oy) in het canvas
  const STAPX = 10, punten = Math.ceil(r.width / STAPX) + 1;
  const ruis = Array.from({ length: punten }, () => Math.random());
  const DUUR = 1900, begin = performance.now();
  const deeltjes = [];
  let vorig = begin;
  function rand(t) {                                      // y van de brandrand (in kaartcoördinaten) per punt
    const basis = r.height * (1.08 - 1.25 * t);           // van net onder de kaart tot boven de kaart
    return ruis.map((z, i) => basis + 16 * Math.sin(i * 0.9 + t * 9) * 0.5 + (z - 0.5) * 22 + 10 * Math.sin(i * 0.37 + t * 4));
  }
  function beeld(nu) {
    const t = Math.min(1, (nu - begin) / DUUR), dt = Math.min(0.05, (nu - vorig) / 1000);
    vorig = nu;
    const ys = rand(t);
    // de kaart: enkel wat boven de brandrand ligt blijft zichtbaar, en ze verkleurt
    const poly = ["0px 0px", `${r.width}px 0px`];
    for (let i = punten - 1; i >= 0; i--) poly.push(`${Math.min(i * STAPX, r.width)}px ${Math.max(0, ys[i])}px`);
    kaart.style.clipPath = `polygon(${poly.join(",")})`;
    kaart.style.filter = `sepia(${0.7 * t}) brightness(${1 - 0.35 * t}) saturate(${1 + t})`;
    // nieuwe vlammetjes langs de rand
    if (t < 0.92) for (let i = 0; i < punten; i += 1) {
      if (Math.random() > 0.32) continue;
      const y = ys[i];
      if (y < -10 || y > r.height + 10) continue;
      deeltjes.push({ x: ox + i * STAPX + (Math.random() - 0.5) * 8, y: oy + y - 4, vx: (Math.random() - 0.5) * 24,
        vy: -(240 + Math.random() * 220), g: 7 + Math.random() * 11, l: 0, max: 0.45 + Math.random() * 0.45,
        tint: Math.random(), vonk: Math.random() < 0.08 });
    }
    cx.clearRect(0, 0, doek.width, doek.height);
    // verkoolde rand: een donkere, wazige strook net boven de brandrand
    cx.globalCompositeOperation = "source-over";
    cx.lineJoin = "round";
    cx.globalAlpha = t < 0.9 ? 0.85 : (1 - t) * 8.5;
    cx.strokeStyle = "#2a0e2a"; cx.lineWidth = 9;   // verkoold, met een paarse zweem cx.shadowBlur = 10; cx.shadowColor = "#000";
    cx.beginPath();
    ys.forEach((y, i) => { const x = ox + Math.min(i * STAPX, r.width), yy = oy + Math.max(0, Math.min(r.height, y - 5)); i ? cx.lineTo(x, yy) : cx.moveTo(x, yy); });
    cx.stroke();
    cx.shadowBlur = 0;
    // vlammen: onderaan heet (geel, oranje, rood), naar boven toe de koelere kleuren van de app (roze, paars, turkoois, blauw)
    cx.globalCompositeOperation = "lighter";
    for (let j = deeltjes.length - 1; j >= 0; j--) {
      const d = deeltjes[j];
      d.l += dt; if (d.l > d.max) { deeltjes.splice(j, 1); continue; }
      d.x += d.vx * dt + Math.sin((d.l + j) * 10) * 0.5; d.y += d.vy * dt;
      const a = d.l / d.max, f = 1 - a;
      const k = d.vonk ? "#FFD27A" : vlamKleur(a, d.tint);
      const g = d.vonk ? 1.8 : d.g * (0.5 + 0.5 * f);
      cx.save(); cx.translate(d.x, d.y); cx.scale(d.vonk ? 1 : 0.7, d.vonk ? 1 : 1.5);
      const grad = cx.createRadialGradient(0, 0, 0, 0, 0, g);
      grad.addColorStop(0, k); grad.addColorStop(1, "rgba(0,0,0,0)");
      cx.globalAlpha = Math.min(1, f * 1.5) * (d.vonk ? 1 : 0.6);
      cx.fillStyle = grad;
      cx.beginPath(); cx.arc(0, 0, g, 0, Math.PI * 2); cx.fill();
      cx.restore();
    }
    // gloeiende brandrand
    cx.globalAlpha = t < 0.9 ? 1 : (1 - t) * 10;
    cx.lineWidth = 2.5;
    cx.shadowBlur = 14; cx.shadowColor = "#C586C0";
    cx.strokeStyle = "#F7A8D2";   // roze gloeiende rand (roze van VS Code / de Leitnerbak)
    cx.beginPath();
    ys.forEach((y, i) => { const x = ox + Math.min(i * STAPX, r.width), yy = oy + Math.max(-2, Math.min(r.height + 2, y)); i ? cx.lineTo(x, yy) : cx.moveTo(x, yy); });
    cx.stroke();
    cx.shadowBlur = 0; cx.globalAlpha = 1; cx.globalCompositeOperation = "source-over";
    if (t < 1 || deeltjes.length) {
      if (t >= 1 && kaart.style.opacity !== "0") { kaart.style.opacity = "0"; }
      if (nu - begin < DUUR + 500) { requestAnimationFrame(beeld); return; }
    }
    doek.remove();
    kaart.style.clipPath = ""; kaart.style.filter = ""; kaart.style.opacity = "";
    klaar();
  }
  requestAnimationFrame(beeld);
}

function toonSterregen() {
  const kaart = document.getElementById("kaart");
  const r = kaart ? kaart.getBoundingClientRect() : null;
  const zichtbaar = r && r.height && r.bottom > 0 && r.top < window.innerHeight;
  const vak = zichtbaar ? { x: r.left, y: Math.max(r.top, 0), w: r.width, h: Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0) }
                        : { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight };
  const KLEUREN = ["#569CD6", "#4EC9B0", "#DCDCAA", "#C586C0", "#CE9178", "#B5CEA8", "#9CDCFE"];
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = 46;
  for (let i = 0; i < N; i++) {
    const p = document.createElement("div");
    const G = 9 + Math.random() * 6;                      // klein: 9 tot 15 px
    const kleur = KLEUREN[i % KLEUREN.length];
    const x = vak.x + 10 + Math.random() * (vak.w - 20), y = vak.y + 10 + Math.random() * (vak.h - 20);
    p.style.cssText = `position:fixed;z-index:60;pointer-events:none;left:${x - G / 2}px;top:${y - G / 2}px;width:${G}px;height:${G}px;` +
      `filter:drop-shadow(0 0 2px ${kleur}) drop-shadow(0 0 5px ${kleur});`;
    p.innerHTML = `<svg viewBox="0 0 20 20" width="100%" height="100%" aria-hidden="true">
      <path d="M8 10.5 h4 l.8 7 q-2.8 1.2 -5.6 0 z" fill="#E8E0D0"/>
      <path d="M1.5 11 Q2 2.5 10 2.5 Q18 2.5 18.5 11 Q10 12.6 1.5 11 z" fill="${kleur}"/>
      <circle cx="6.5" cy="7" r="1.3" fill="#fff" opacity=".85"/><circle cx="12.5" cy="5.6" r="1.1" fill="#fff" opacity=".85"/>
      <circle cx="14.6" cy="8.8" r=".9" fill="#fff" opacity=".85"/></svg>`;
    document.body.appendChild(p);
    const zw = rustig ? 0 : (Math.random() - 0.5) * 24, op = rustig ? 0 : 18 + Math.random() * 22;
    const duur = 1700 + Math.random() * 700;
    p.animate([
      { transform: "translate(0,0) scale(0.2)", opacity: 0 },
      { transform: `translate(${zw * 0.3}px,${-op * 0.2}px) scale(1)`, opacity: 1, offset: 0.18 },
      { transform: `translate(${zw * 0.6}px,${-op * 0.45}px) scale(0.85)`, opacity: 0.35, offset: 0.38 },   // flikkeren
      { transform: `translate(${zw * 0.8}px,${-op * 0.65}px) scale(1.05)`, opacity: 1, offset: 0.58 },
      { transform: `translate(${zw}px,${-op * 0.85}px) scale(0.85)`, opacity: 0.4, offset: 0.78 },
      { transform: `translate(${zw}px,${-op}px) scale(0.5)`, opacity: 0 }
    ], { duration: duur, delay: Math.random() * 350, easing: "ease-in-out", fill: "both" });
    setTimeout(() => p.remove(), duur + 450);
  }
}

/* ===== Groene ster =====
   Controle juist, maar de kaart blijft moeilijk: links op de kaart, iets onder het midden,
   verschijnt een groene ster (zelfde groen als de eenhoorn), die één keer wiegt en snel weer verdwijnt (2,5 s). */
function toonGroeneSter() {
  const kaart = document.getElementById("kaart");
  const r = kaart ? kaart.getBoundingClientRect() : null;
  const zichtbaar = r && r.height && r.bottom > 0 && r.top < window.innerHeight;
  const cx = zichtbaar ? r.left + 127 : 140, cy = (zichtbaar ? r.top + r.height / 2 : window.innerHeight / 2) + 45;
  const G = 56;
  const ster = document.createElement("div");
  ster.style.cssText = `position:fixed;z-index:60;pointer-events:none;left:${cx - G / 2}px;top:${cy - G / 2}px;width:${G}px;height:${G}px;` +
    "filter:drop-shadow(0 0 3px rgba(63,182,142,0.7));";
  ster.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
    <path d="M50 4 L61.8 37.6 L97.5 38.2 L69 59.9 L79.4 94 L50 73.6 L20.6 94 L31 59.9 L2.5 38.2 L38.2 37.6 Z"
          fill="#3FB68E" stroke="#2E8B6E" stroke-width="4" stroke-linejoin="round"/>
    <path d="M50 20 L57 40 L50 36 L43 40 Z" fill="#9FE1CB" opacity="0.8"/></svg>`;
  document.body.appendChild(ster);
  ster.animate([
    { transform: "scale(0) rotate(-90deg)", opacity: 0 },
    { transform: "scale(1.2) rotate(8deg)", opacity: 1, offset: 0.19 },
    { transform: "scale(0.95) rotate(-4deg)", opacity: 1, offset: 0.3 },
    { transform: "scale(1) rotate(0deg)", opacity: 1, offset: 0.42 },
    { transform: "scale(1.06) rotate(-6deg)", opacity: 1, offset: 0.6 },
    { transform: "scale(1.04) rotate(0deg)", opacity: 1, offset: 0.82 },
    { transform: "scale(0.5) rotate(30deg)", opacity: 0 }
  ], { duration: 2500, easing: "ease-in-out", fill: "forwards" });   // binnenkomen even snel als vroeger, daarna sneller weg
  setTimeout(() => ster.remove(), 2600);
}

/* Kleine overzichtstabel op een kaart (bv. afbeeldingsformaten): eerste rij = kolomkoppen. */
function miniTabel(rijen) {
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const [kop, ...rest] = rijen;
  return `<table class="mini-tabel"><thead><tr>${kop.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>` +
    `<tbody>${rest.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

/* Eigen scrollbalk op tablet en gsm: daar toont de browser (vooral iPad/iPhone) zijn scrollbalk enkel
   heel even tijdens het scrollen. Daarom tekenen we zelf een rode balk die blijft staan zolang er
   meer tekst is dan op de kaart past. Op een computer blijft de gewone (rode) scrollbalk. */
function zetScrollDuim(kant) {
  const duim = kant.querySelector(".scroll-duim");
  if (!duim) return;
  const sh = kant.scrollHeight, ch = kant.clientHeight;
  if (sh <= ch + 2) { duim.classList.remove("zichtbaar"); return; }
  const rand = 10;                                   // afstand boven en onder
  const baan = ch - 2 * rand;
  const h = Math.max(36, baan * ch / sh);
  const deel = kant.scrollTop / (sh - ch);
  duim.style.height = h + "px";
  duim.style.top = (kant.scrollTop + rand + (baan - h) * deel) + "px";   // + scrollTop: de balk scrolt niet mee met de tekst
  duim.classList.add("zichtbaar");
}
(function maakScrollDuimen() {
  const kanten = document.querySelectorAll("#kaart .kant");
  const werkBij = () => kanten.forEach(zetScrollDuim);
  kanten.forEach(kant => {
    kant.addEventListener("scroll", () => zetScrollDuim(kant), { passive: true });
    // nieuwe tekst, een tekening die laadt of een andere schermgrootte: opnieuw meten
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => zetScrollDuim(kant));
      ro.observe(kant);
      for (const kind of kant.children) if (!kind.classList.contains("scroll-duim")) ro.observe(kind);
    }
  });
  window.addEventListener("resize", werkBij);
  document.getElementById("kaart").addEventListener("transitionend", werkBij);
})();


/* ===== Scrollen met je vinger op tablet en gsm =====
   Sommige tablets (vooral iPad/Safari) scrollen niet binnen een kaart die gedraaid wordt (3D),
   zeker niet als je vinger op een foto of een codevak begint. Daarom scrollt de app zelf:
   op en neer vegen = de kaart scrollt; opzij vegen op een breed codevak = het codevak scrollt. */
let laatstGeveegd = 0;
(function vingerScroll() {
  const kaartEl = document.getElementById("kaart");
  // altijd de kant die je ziet (sommige tablets geven de aanraking aan de verkeerde kant van een gedraaide kaart)
  const zichtbareKant = () => kaartEl.querySelector(kaartEl.classList.contains("omgedraaid") ? ".achterkant" : ".voorkant");
  let kant = null, x0 = 0, y0 = 0, vorigX = 0, vorigY = 0, vorigT = 0, snelheid = 0, richting = null, codevak = null, anim = 0;
  kaartEl.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    cancelAnimationFrame(anim);
    kant = zichtbareKant();
    const t = e.touches[0];
    x0 = vorigX = t.clientX; y0 = vorigY = t.clientY; vorigT = performance.now();
    snelheid = 0; richting = null;
    codevak = e.target.closest ? e.target.closest(".codeblok") : null;
    if (codevak && !kant.contains(codevak)) codevak = null;
  }, { passive: true });
  kaartEl.addEventListener("touchmove", e => {
    if (e.touches.length !== 1 || !kant) return;
    const t = e.touches[0];
    if (kant.scrollHeight <= kant.clientHeight + 2) return;         // past alles op de kaart: de pagina scrollt gewoon
    e.preventDefault();                                              // de browser niet zelf laten scrollen (dat lukt niet overal)
    if (!richting) {
      const dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;             // nog een tik, geen veeg
      richting = Math.abs(dy) >= Math.abs(dx) ? "op-neer" : "opzij";
    }
    const nu = performance.now();
    if (richting === "op-neer") {
      const d = t.clientY - vorigY;
      kant.scrollTop -= d;
      snelheid = d / Math.max(nu - vorigT, 1);                        // px per ms
    } else if (codevak && codevak.scrollWidth > codevak.clientWidth + 2) {
      codevak.scrollLeft -= t.clientX - vorigX;
    }
    laatstGeveegd = Date.now();
    vorigX = t.clientX; vorigY = t.clientY; vorigT = nu;
  }, { passive: false });
  kaartEl.addEventListener("touchend", () => {
    if (richting) laatstGeveegd = Date.now();
    if (richting !== "op-neer" || !kant) return;
    // nog even uitglijden na het loslaten, zoals gewoon scrollen
    const k = kant;
    let v = snelheid * 16;                                            // px per beeldje
    const glij = () => {
      if (Math.abs(v) < 0.5) return;
      k.scrollTop -= v; v *= 0.94;
      anim = requestAnimationFrame(glij);
    };
    anim = requestAnimationFrame(glij);
  }, { passive: true });
})();

/* ===== Uitleg bij de menukeuzes: een klein vraagteken naast elke keuze (bij knoppen: naast de knop) =====
   Tik of klik erop (of ga er met de muis over): een klein vakje met uitleg verschijnt. Tik ergens anders: weg.
   Tikken op het vraagteken verandert het vinkje niet. */
(() => {
  const bubbel = document.createElement("div");
  bubbel.id = "uitlegBubbel";
  bubbel.setAttribute("role", "tooltip");
  document.body.appendChild(bubbel);
  let open = null;
  function toon(vraag) {
    bubbel.textContent = vraag.dataset.tekst;
    bubbel.classList.add("zichtbaar");
    const r = vraag.getBoundingClientRect(), b = bubbel.getBoundingClientRect();
    let x = Math.min(window.innerWidth - b.width - 8, Math.max(8, r.right - b.width));
    let y = r.bottom + 6;
    if (y + b.height > window.innerHeight - 8) y = r.top - b.height - 6;   // geen plaats eronder: erboven
    bubbel.style.left = x + "px"; bubbel.style.top = y + "px";
    open = vraag;
  }
  function verberg() { bubbel.classList.remove("zichtbaar"); open = null; }
  document.querySelectorAll("[data-uitleg]").forEach(el => {
    const vraag = document.createElement("button");
    vraag.type = "button"; vraag.className = "vraagje"; vraag.textContent = "?";
    vraag.setAttribute("aria-label", "Uitleg"); vraag.dataset.tekst = el.dataset.uitleg;
    vraag.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); toon(vraag); });   // nog eens tikken: blijft open; ergens anders tikken: weg
    vraag.addEventListener("mouseenter", () => { if (window.matchMedia("(hover: hover)").matches) toon(vraag); });
    vraag.addEventListener("mouseleave", () => { if (window.matchMedia("(hover: hover)").matches) verberg(); });
    if (el.tagName === "LABEL") el.appendChild(vraag);
    else {                                                  // knop: vraagteken buiten de knop, rechts ernaast
      const rij = document.createElement("div");
      rij.className = "knop-rij";
      el.replaceWith(rij); rij.appendChild(el); rij.appendChild(vraag);
      if (el.style.display === "none") rij.style.display = "none";   // verborgen knop (geen weggegooide kaarten): ook geen vraagteken
    }
  });
  document.addEventListener("click", e => { if (open && e.target !== open) verberg(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") verberg(); });
  window.addEventListener("scroll", verberg, true);
})();

/* ===== Menukeuzes onthouden binnen dezelfde sessie (ook na herladen) =====
   Welke kaarten (nog niet beantwoord / fout / juist), soort kaarten (alle / oefeningen / favorieten) en schudden.
   Bij het opnieuw opstarten van de app begint alles weer zoals standaard. (Herhalen heeft zijn eigen sessiekeuze.) */
(() => {
  const ids = ["fNieuw", "fFout", "fJuist", "schudden"];
  function bewaarMenu() {
    if (vinkjesVoorLb !== null) return;                    // tijdens het starten van de Leitnerbak niets bewaren
    const s = { oef: (document.querySelector('input[name="oefKeuze"]:checked') || {}).value || "alles", fav: vinkjesVoorFav };
    ids.forEach(id => { s[id] = document.getElementById(id).checked; });
    try { sessionStorage.setItem("menuKeuzes", JSON.stringify(s)); } catch (e) {}
  }
  function herstelMenu() {
    let s = null;
    try { s = JSON.parse(sessionStorage.getItem("menuKeuzes")); } catch (e) {}
    if (!s) return;
    ids.forEach(id => { if (typeof s[id] === "boolean") document.getElementById(id).checked = s[id]; });
    document.querySelectorAll('input[name="oefKeuze"]').forEach(x => { x.checked = (x.value === s.oef); });
    vinkjesVoorFav = s.oef === "fav" && s.fav ? s.fav : null;   // bij favorieten: ook onthouden hoe het stond ervoor
  }
  [...ids.map(id => document.getElementById(id)), ...document.querySelectorAll('input[name="oefKeuze"]')]
    .forEach(el => el.addEventListener("change", () => setTimeout(bewaarMenu)));   // na de eigen afhandeling van de keuze
  herstelMenu();
  window.addEventListener("pageshow", () => { herstelMenu(); telFavorieten(); });
})();

/* ===== Hemel: controle juist (eerst fout, dan herhaling en controle juist) =====
   Boven op de kaart verschijnen kinderlijke wolkjes in de blauwe tinten van het draakje (#E8F7FF, #9CDCFE, #4FC1FF,
   #569CD6), met een gele schijn rond en door de wolkjes (niet over de hele kaart), een iriserend randje en
   glinsterende sterretjes in VS Code-kleuren (#DCDCAA, #C586C0, #4EC9B0) als magische toets. Ze drijven naar rechts en
   zacht en aarzelend weg, zonder te botsen (ongeveer 3,2 s). De kaart zelf blijft staan. */
const WOLK_TINTEN = [["#E8F7FF", "#9CDCFE", "#4FC1FF"], ["#9CDCFE", "#4FC1FF", "#569CD6"], ["#E8F7FF", "#4FC1FF", "#569CD6"]];
// vormen van wolkjes: viewBox, pad en hoogte/breedte
const WOLK_VORMEN = {
  bol:   { vb: "0 0 96 60",  asp: 0.625, d: "M18 50 a14 14 0 0 1 4 -27 a18 18 0 0 1 32 -8 a15 15 0 0 1 24 12 a12 12 0 0 1 0 23 z" },
  plat:  { vb: "0 0 120 40", asp: 0.333, d: "M10 34 a10 10 0 0 1 6 -16 a14 14 0 0 1 24 -8 a16 16 0 0 1 28 0 a12 12 0 0 1 22 6 a10 10 0 0 1 20 9 a8 8 0 0 1 0 9 z" },
  pluis: { vb: "0 0 96 60",  asp: 0.625, d: "M14 50 a10 10 0 0 1 2 -18 a11 11 0 0 1 14 -12 a13 13 0 0 1 22 -6 a12 12 0 0 1 20 6 a11 11 0 0 1 12 14 a9 9 0 0 1 -2 16 z" }
};
/* 5 varianten, zodat het niet altijd hetzelfde is (Anicée). Elke keer wordt er één gekozen. */
const HEMEL_VARIANTEN = [
  { naam: "stapelwolkjes", vorm: "bol",   n: [5, 6], b: [85, 135],  glinster: 3 },
  { naam: "veel kleine wolkjes", vorm: "bol", n: [10, 12], b: [42, 62], glinster: 1 },
  { naam: "grote wolk met kleintjes", vorm: "bol", n: [5, 5], b: [55, 80], groot: 190, glinster: 3 },
  { naam: "schemerwolkjes", vorm: "bol", n: [5, 6], b: [85, 130], glinster: 4, schemer: true,
    tinten: [["#9CDCFE", "#569CD6", "#4FC1FF"], ["#569CD6", "#1E5A8A", "#4FC1FF"], ["#4FC1FF", "#0E3A5F", "#9CDCFE"]] },
  { naam: "regenboogje", vorm: "bol", n: [4, 5], b: [90, 130], glinster: 3, regenboog: true }
];
function wolkSVG(i, vorm, tinten) {
  const v = WOLK_VORMEN[vorm || "bol"];
  const T = tinten || WOLK_TINTEN, [boven, onder, rand] = T[i % T.length], id = "hw" + i + (vorm || "bol") + (tinten ? "s" : "");
  return `<svg viewBox="${v.vb}" width="100%" height="100%" aria-hidden="true" style="overflow:visible">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${boven}"/><stop offset="1" stop-color="${onder}"/></linearGradient>
      <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4EC9B0"/><stop offset=".5" stop-color="#9CDCFE" stop-opacity=".35"/><stop offset="1" stop-color="#C586C0"/></linearGradient>
      <radialGradient id="${id}g" cx="50%" cy="35%" r="55%"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient></defs>
    <path d="${v.d}" fill="url(#${id})" stroke="${rand}" stroke-width="1.6"/>
    <path d="${v.d}" fill="url(#${id}g)"/>
    <path d="${v.d}" fill="none" stroke="url(#${id}m)" stroke-width="2.4"/>
  </svg>`;
}
// regenboogje in VS Code-kleuren (paars, blauw, turkoois, geel), achter het eerste wolkje
const REGENBOOG_SVG = `<svg viewBox="0 0 100 52" width="100%" height="100%" aria-hidden="true" fill="none" stroke-linecap="round">
  <path d="M8 50 A42 42 0 0 1 92 50" stroke="#C586C0" stroke-width="5" opacity=".75"/>
  <path d="M14 50 A36 36 0 0 1 86 50" stroke="#4FC1FF" stroke-width="5" opacity=".75"/>
  <path d="M20 50 A30 30 0 0 1 80 50" stroke="#4EC9B0" stroke-width="5" opacity=".75"/>
  <path d="M26 50 A24 24 0 0 1 74 50" stroke="#DCDCAA" stroke-width="5" opacity=".75"/></svg>`;
function toonHemel(klaar, keuze) {
  const V = HEMEL_VARIANTEN[keuze !== undefined ? keuze : Math.floor(Math.random() * HEMEL_VARIANTEN.length)];
  const vorm = WOLK_VORMEN[V.vorm];
  const kaart = document.getElementById("kaart");
  const r = kaart ? kaart.getBoundingClientRect() : null;
  const rustig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!r || !r.height || rustig) { if (klaar) klaar(); return; }
  const wolken = [];
  const N = V.n[0] + Math.floor(Math.random() * (V.n[1] - V.n[0] + 1)), DUUR = 2800;
  const STAP = Math.min(90, 450 / N);                     // na elkaar beginnen, ook met veel wolkjes niet te lang
  const ver = r.width * 0.55;                             // alle wolkjes even ver en even snel: ze botsen niet
  // willekeurige plaatsen in het bovenste derde, maar niet over elkaar (anders lijkt het alsof ze botsen)
  const plekken = [];
  for (let i = 0, poging = 0; plekken.length < N && poging < 400; poging++) {
    const B = (V.groot && plekken.length === 0) ? V.groot : V.b[0] + Math.random() * (V.b[1] - V.b[0]), h = B * vorm.asp;
    const px = 8 + Math.random() * (r.width * 0.62), py = 6 + Math.random() * Math.max(0, r.height / 3 - h - 6);
    if (plekken.some(q => px < q.x + q.B * 0.9 && q.x < px + B * 0.9 && py < q.y + q.h * 0.8 && q.y < py + h * 0.8)) continue;
    plekken.push({ x: px, y: py, B, h });
  }
  for (let i = 0; i < plekken.length; i++) {
    const w = document.createElement("div");
    const { B } = plekken[i], x = r.left + plekken[i].x, y = r.top + plekken[i].y;
    // gele schijn: een zachte gloed rond het wolkje, en een lichtere kern door het wolkje heen (in de svg)
    w.style.cssText = `position:fixed;z-index:62;pointer-events:none;left:${x}px;top:${y}px;width:${B}px;height:${B * vorm.asp}px;` +
      (V.schemer ? "filter:drop-shadow(0 0 8px rgba(255,214,90,1)) drop-shadow(0 0 22px rgba(255,190,60,.75));"   // schemer: zon erachter
                 : "filter:drop-shadow(0 0 6px rgba(255,229,138,.95)) drop-shadow(0 0 16px rgba(255,214,90,.6));");
    w.innerHTML = wolkSVG(i, V.vorm, V.tinten);
    document.body.appendChild(w);
    // zacht en aarzelend: de snelheid gaat rustig op en neer (even vertragen, dan weer verder), heel licht golvend
    const fase = Math.random() * 6.28, frames = [];
    for (let k = 0; k <= 40; k++) {
      const t = k / 40;
      const voort = Math.max(0, t - 0.05 * Math.sin(2 * Math.PI * t * 1.5));       // aarzelen zonder terug te gaan
      const sch = t < 0.15 ? 0.5 + 0.5 * (t / 0.15) : 1;
      const op = t < 0.12 ? t / 0.12 : t > 0.8 ? Math.max(0, (1 - t) / 0.2) : 1;
      frames.push({ transform: `translate(${(ver * voort).toFixed(1)}px,${((V.golf || 3) * Math.sin(fase + t * 2 * Math.PI * (V.freq || 1.2))).toFixed(1)}px) scale(${sch.toFixed(3)})`, opacity: op });
    }
    w.animate(frames, { duration: DUUR, delay: i * STAP, easing: "linear", fill: "both" });
    if (V.regenboog && i === 0) {
      const rb = document.createElement("div"), RB = B * 1.25;
      rb.style.cssText = `position:fixed;z-index:61;pointer-events:none;left:${x + B / 2 - RB / 2}px;top:${y - RB * 0.22}px;width:${RB}px;height:${RB * 0.52}px;` +
        "filter:drop-shadow(0 0 4px rgba(255,229,138,.6));";
      rb.innerHTML = REGENBOOG_SVG;
      document.body.appendChild(rb);
      rb.animate(frames, { duration: DUUR, delay: i * STAP, easing: "linear", fill: "both" });
      wolken.push(rb);
    }
    wolken.push(w);
    // magische VS Code-toets: kleine glinsterende sterretjes (geel, paars, turkoois) die even oplichten bij het wolkje
    for (let j = 0; j < V.glinster; j++) {
      const g = document.createElement("div"), kl = ["#DCDCAA", "#C586C0", "#4EC9B0"][(i + j) % 3], G = 13 + Math.random() * 7;
      g.style.cssText = `position:fixed;z-index:63;pointer-events:none;left:${x + Math.random() * B}px;top:${y + Math.random() * B * vorm.asp * 0.8}px;` +
        `width:${G}px;height:${G}px;filter:drop-shadow(0 0 4px ${kl}) drop-shadow(0 0 8px ${kl});`;
      g.innerHTML = `<svg viewBox="0 0 10 10" width="100%" height="100%" aria-hidden="true"><path d="M5 0 Q5.6 4.4 10 5 Q5.6 5.6 5 10 Q4.4 5.6 0 5 Q4.4 4.4 5 0z" fill="${kl}"/></svg>`;
      document.body.appendChild(g);
      const dx = ver * (0.2 + 0.3 * Math.random()), st = 400 + Math.random() * 1400;
      g.animate([
        { transform: "translate(0,0) scale(0) rotate(0deg)", opacity: 0 },
        { transform: `translate(${dx * 0.4}px,-3px) scale(1) rotate(45deg)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${dx}px,-6px) scale(0) rotate(90deg)`, opacity: 0 }
      ], { duration: 900, delay: i * STAP + st, easing: "ease-in-out", fill: "both" });
      wolken.push(g);
    }
  }
  setTimeout(() => { wolken.forEach(w => w.remove()); if (klaar) klaar(); }, DUUR + N * STAP + 100);   // ruim genoeg, ook voor het laatste wolkje
}
