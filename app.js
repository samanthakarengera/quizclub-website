// quizclub website
// alles staat hier, dan moet je niet zoeken
import http from 'http';
import fs from 'fs';
import { getTot, medaille, winnaar, meestVerbeterd, aantalGeslaagden, gemiddelde } from './stats.js';

const SITE_CODE = process.env.SITE_CODE;
if (!SITE_CODE) {
  console.log('SITE_CODE ontbreekt!! zie README');
  process.exit(1);
}

let data = JSON.parse(fs.readFileSync('scores.json', 'utf8'));
console.log('data geladen', data.length);

function leesArchief() {
  let tekst = fs.readFileSync('uitslagen.csv', 'utf8');
  let regels = tekst.split('\n');
  let res = [];
  for (let i = 1; i < regels.length; i++) {
    let d = regels[i].split(',');
    if (d.length < 4) continue;
    res.push({ datum: d[0], naam: d[1], r1: Number(d[2]), r2: Number(d[3]) });
  }
  return res;
}

function kop(titel) {
  return '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>' + titel +
    '</title><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/winter.css"></head><body>' +
    '<nav><a href="/">Laatste quizavond</a> <a href="/archief">Archief</a> <a href="/spel">Quizspel</a></nav>';
}

function voet() {
  return '<footer>Quizclub - alle rechten voorbehouden</footer></body></html>';
}

const server = http.createServer(function (req, res) {
  console.log(req.url);
  let url = new URL(req.url, 'http://localhost');

  if (url.pathname == '/') {
    let html = kop('Quizavond december');
    html += '<h1>Quizavond december</h1>';
    html += '<table><tr><th>Naam</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th><th>Medaille</th></tr>';
    for (let i = 0; i < data.length; i++) {
      let p = data[i];
      let r1 = p.r1 ?? 0;
      let r2 = p.r2 ?? 0;
      let t = getTot(p);
      let kleur = t >= 20 ? 'groen' : 'rood';
      html += '<tr class="' + kleur + '"><td>' + p.naam + '</td><td>' + r1 + '</td><td>' + r2 +
        '</td><td>' + t + '</td><td>' + medaille(t) + '</td></tr>';
    }
    html += '</table>';
    let w = winnaar(data);
    html += '<p class="winnaar">Winnaar: ' + w.naam + ' (' + getTot(w) + ')</p>';
    html += '<p>Geslaagd: ' + aantalGeslaagden(data) + ' van ' + data.length + '</p>';    html += '<p>Gemiddelde: ' + gemiddelde(data) + '</p>';
    let verbeterdeSpelers = meestVerbeterd(data);
    if (verbeterdeSpelers.length > 0) {
      let namen = verbeterdeSpelers.map(p => p.naam).join(', ');
      let verbetering = (verbeterdeSpelers[0].r2 ?? 0) - (verbeterdeSpelers[0].r1 ?? 0);
      html += '<p>Meest verbeterd: ' + namen + ' (+' + verbetering + ' punten)</p>';
    } else {
      html += '<p>Meest verbeterd: niemand is vooruitgegaan</p>';
    }
    // confetti voor de winnaar!!
    html += '<script src="/lib/confetti.js"></script><script>feestregen();</script>';
    html += voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/spel') {
    let html = kop('Quizspel');
    html += '<main id="speler-invoer"><h1>Quizspel</h1><h2>Wie speelt mee?</h2>' +
      '<form id="spelers-form"><label for="speler-naam">Naam van een speler</label> ' +
      '<input id="speler-naam" name="naam" type="text" required autocomplete="off"> ' +
      '<button type="submit">Speler toevoegen</button></form>' +
      '<p id="spelers-fout" class="foutmelding" role="alert" hidden></p>' +
      '<h2>Spelers</h2><ul id="spelers-lijst" aria-live="polite"></ul>' +
      '<button id="doorgaan" type="button" disabled>Doorgaan naar het spel</button></main>' +
      '<main id="spel-scherm" hidden><h1>Quizspel</h1>' +
      '<p id="beurt-info" class="beurt-info"></p><p id="voortgang-vraag"></p>' +
      '<form id="antwoord-form" hidden><fieldset><legend id="vraag-tekst"></legend>' +
      '<div id="antwoord-opties"></div></fieldset>' +
      '<p id="antwoord-fout" class="foutmelding" role="alert" hidden></p>' +
      '<button id="antwoord-indienen" type="submit" disabled>Antwoord vastleggen</button></form>' +
      '<section id="quiz-afgerond" hidden><h2>Alle vragen beantwoord</h2>' +
      '<p id="spel-winnaar" class="winnaar" aria-live="polite"></p>' +
      '<h3>Scorebord</h3><table><thead><tr><th>Speler</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th><th>Medaille</th></tr></thead>' +
      '<tbody id="spel-scores"></tbody></table><h3>Antwoorden per speler</h3>' +
      '<div id="antwoorden-per-speler"></div></section></main>' +
      '<script type="module">' +
      'import { berekenRondeScore, getTot, medaille, winnaar } from "/stats.js";' +
      'const vragen = [' +
      '{ id: "r1-v1", ronde: 1, juistAntwoord: 0, tekst: "Welke planeet staat bekend als de rode planeet?", opties: ["Mars", "Venus", "Jupiter", "Mercurius"] },' +
      '{ id: "r1-v2", ronde: 1, juistAntwoord: 1, tekst: "Hoeveel zijden heeft een zeshoek?", opties: ["Vijf", "Zes", "Zeven", "Acht"] },' +
      '{ id: "r1-v3", ronde: 1, juistAntwoord: 0, tekst: "Wat is de grootste planeet in ons zonnestelsel?", opties: ["Jupiter", "Saturnus", "Aarde", "Neptunus"] },' +
      '{ id: "r1-v4", ronde: 1, juistAntwoord: 0, tekst: "Wat is de chemische formule van water?", opties: ["H2O", "CO2", "NaCl", "O2"] },' +
      '{ id: "r2-v1", ronde: 2, juistAntwoord: 2, tekst: "Welke oceaan is de grootste?", opties: ["Atlantische Oceaan", "Indische Oceaan", "Stille Oceaan", "Arctische Oceaan"] },' +
      '{ id: "r2-v2", ronde: 2, juistAntwoord: 2, tekst: "Welk gas nemen planten op tijdens fotosynthese?", opties: ["Zuurstof", "Stikstof", "Koolstofdioxide", "Waterstof"] },' +
      '{ id: "r2-v3", ronde: 2, juistAntwoord: 0, tekst: "Welk instrument meet de temperatuur?", opties: ["Thermometer", "Barometer", "Liniaal", "Kompas"] },' +
      '{ id: "r2-v4", ronde: 2, juistAntwoord: 0, tekst: "Hoeveel minuten zitten er in een uur?", opties: ["60", "100", "24", "30"] }' +
      '];' +
      'const spelers = [];' +
      'let spelAntwoorden = [];' +
      'let spelScores = [];' +
      'let spelerIndex = 0;' +
      'let vraagIndex = 0;' +
      'const formulier = document.getElementById("spelers-form");' +
      'const naamVeld = document.getElementById("speler-naam");' +
      'const spelersLijst = document.getElementById("spelers-lijst");' +
      'const foutmelding = document.getElementById("spelers-fout");' +
      'const doorgaanKnop = document.getElementById("doorgaan");' +
      'const antwoordFormulier = document.getElementById("antwoord-form");' +
      'const antwoordKnop = document.getElementById("antwoord-indienen");' +
      'function toonVraag() {' +
      'const vraag = vragen[vraagIndex];' +
      'document.getElementById("beurt-info").textContent = "Aan de beurt: " + spelers[spelerIndex] + " (speler " + (spelerIndex + 1) + " van " + spelers.length + ")";' +
      'const rondeVragen = vragen.filter(function (item) { return item.ronde === vraag.ronde; });' +
      'const vraagNummer = rondeVragen.findIndex(function (item) { return item.id === vraag.id; }) + 1;' +
      'document.getElementById("voortgang-vraag").textContent = "Ronde " + vraag.ronde + " - vraag " + vraagNummer + " van " + rondeVragen.length;' +
      'document.getElementById("vraag-tekst").textContent = vraag.tekst;' +
      'const opties = document.getElementById("antwoord-opties"); opties.replaceChildren();' +
      'antwoordKnop.disabled = true;' +
      'vraag.opties.forEach(function (tekst, index) {' +
      'const label = document.createElement("label"); label.className = "quiz-optie";' +
      'const optie = document.createElement("input"); optie.type = "radio"; optie.name = "antwoord"; optie.value = String(index); optie.required = true;' +
      'optie.addEventListener("change", function () { antwoordKnop.disabled = false; document.getElementById("antwoord-fout").hidden = true; });' +
      'label.appendChild(optie); label.appendChild(document.createTextNode(" " + tekst)); opties.appendChild(label);' +
      '});' +
      'document.getElementById("antwoord-fout").hidden = true;' +
      'antwoordFormulier.hidden = false;' +
      '}' +
      'function toonResultaten() {' +
      'antwoordFormulier.hidden = true;' +
      'document.getElementById("beurt-info").textContent = "Iedereen heeft alle vragen beantwoord.";' +
      'document.getElementById("voortgang-vraag").hidden = true;' +
      'spelScores = spelAntwoorden.map(function (speler) { return { naam: speler.naam, r1: berekenRondeScore(vragen, speler.antwoorden, 1), r2: berekenRondeScore(vragen, speler.antwoorden, 2) }; });' +
      'sessionStorage.setItem("quizclub-scores", JSON.stringify(spelScores));' +
      'const scoreLijst = document.getElementById("spel-scores");' +
      'const winnaarSpel = winnaar(spelScores);' +
      'document.getElementById("spel-winnaar").textContent = "Winnaar: " + winnaarSpel.naam + " (" + getTot(winnaarSpel) + " punten)";' +
      'spelScores.forEach(function (speler) {' +
      'const rij = document.createElement("tr");' +
      '[speler.naam, speler.r1, speler.r2, getTot(speler), medaille(getTot(speler)) || "Geen"].forEach(function (waarde) { const cel = document.createElement("td"); cel.textContent = String(waarde); rij.appendChild(cel); });' +
      'scoreLijst.appendChild(rij);' +
      '});' +
      'const overzicht = document.getElementById("antwoorden-per-speler");' +
      'spelAntwoorden.forEach(function (speler, index) {' +
      'const sectie = document.createElement("section");' +
      'const titel = document.createElement("h3"); titel.textContent = "Speler " + (index + 1) + ": " + speler.naam; sectie.appendChild(titel);' +
      'const lijst = document.createElement("ul");' +
      'speler.antwoorden.forEach(function (antwoord, antwoordIndex) {' +
      'const item = document.createElement("li"); item.textContent = "Vraag " + (antwoordIndex + 1) + ": " + vragen[antwoordIndex].opties[antwoord.antwoord]; lijst.appendChild(item);' +
      '});' +
      'sectie.appendChild(lijst); overzicht.appendChild(sectie);' +
      '});' +
      'document.getElementById("quiz-afgerond").hidden = false;' +
      '}' +
      'formulier.addEventListener("submit", function (event) {' +
      'event.preventDefault();' +
      'const naam = naamVeld.value.trim();' +
      'if (!naam) { foutmelding.textContent = "Vul een naam in."; foutmelding.hidden = false; naamVeld.focus(); return; }' +
      'spelers.push(naam);' +
      'const speler = document.createElement("li"); speler.textContent = naam; spelersLijst.appendChild(speler);' +
      'naamVeld.value = ""; foutmelding.hidden = true; doorgaanKnop.disabled = false; naamVeld.focus();' +
      '});' +
      'doorgaanKnop.addEventListener("click", function () {' +
      'if (spelers.length === 0) return;' +
      'sessionStorage.setItem("quizclub-spelers", JSON.stringify(spelers));' +
      'spelAntwoorden = spelers.map(function (naam) { return { naam: naam, antwoorden: [] }; });' +
      'sessionStorage.setItem("quizclub-antwoorden", JSON.stringify(spelAntwoorden));' +
      'document.getElementById("speler-invoer").hidden = true;' +
      'document.getElementById("spel-scherm").hidden = false;' +
      'toonVraag();' +
      '});' +
      'antwoordFormulier.addEventListener("submit", function (event) {' +
      'event.preventDefault();' +
      'const gekozen = document.querySelector("input[name=\\"antwoord\\"]:checked");' +
      'if (!gekozen) { const melding = document.getElementById("antwoord-fout"); melding.textContent = "Kies eerst een antwoord."; melding.hidden = false; return; }' +
      'spelAntwoorden[spelerIndex].antwoorden[vraagIndex] = { vraagId: vragen[vraagIndex].id, antwoord: Number(gekozen.value) };' +
      'sessionStorage.setItem("quizclub-antwoorden", JSON.stringify(spelAntwoorden));' +
      'if (spelerIndex + 1 < spelers.length) { spelerIndex++; } else { spelerIndex = 0; vraagIndex++; }' +
      'if (vraagIndex < vragen.length) { toonVraag(); } else { toonResultaten(); }' +
      '});' +
      '</script>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/archief') {
    let arch = leesArchief();
    let spelers = {};
    for (let i = 0; i < arch.length; i++) {
      let r = arch[i];
      if (!spelers[r.naam]) spelers[r.naam] = { avonden: 0, goud: 0 };
      spelers[r.naam].avonden++;
      if (medaille(getTot(r)) == 'goud') spelers[r.naam].goud++;
    }
    let namen = Object.keys(spelers).sort();
    let html = kop('Archief');
    html += '<h1>Archief sinds 2017</h1><table><tr><th>Speler</th><th>Quizavonden</th><th>Goud</th></tr>';
    for (let i = 0; i < namen.length; i++) {
      let n = namen[i];
      html += '<tr><td><a href="/speler?naam=' + n + '">' + n + '</a></td><td>' + spelers[n].avonden +
        '</td><td>' + spelers[n].goud + '</td></tr>';
    }
    html += '</table>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/speler') {
    let naam = url.searchParams.get('naam');
    let arch = leesArchief();
    let html = kop('Speler');
    html += '<h1>Resultaten van ' + naam + '</h1><table><tr><th>Datum</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th></tr>';
    for (let i = 0; i < arch.length; i++) {
      if (arch[i].naam == naam) {
        let r1 = arch[i].r1 ?? 0;
        let r2 = arch[i].r2 ?? 0;
        let t = getTot(arch[i]);
        html += '<tr><td>' + arch[i].datum + '</td><td>' + r1 + '</td><td>' + r2 + '</td><td>' + t + '</td></tr>';
      }
    }
    html += '</table>' + voet();
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else if (url.pathname == '/admin/publiceer') {
    console.log('publiceren met code ' + SITE_CODE);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(kop('Publiceren') + '<p>Uitslag verstuurd naar de website van de club.</p>' + voet());
  } else if (url.pathname == '/lib/confetti.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(fs.readFileSync('lib/confetti.js'));
  } else if (url.pathname == '/stats.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    res.end(fs.readFileSync('stats.js'));
  } else if (url.pathname == '/style.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync('public/style.css'));
  } else if (url.pathname == '/winter.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync('public/winter.css'));
  } else {
    res.writeHead(404);
    res.end('niet gevonden');
  }
});

server.listen(3000);
console.log('server draait, code ' + SITE_CODE);
