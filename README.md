# Quizclub-website

Dit is een oefenproject voor het opleidingsonderdeel *AI in Programming* aan de Erasmushogeschool Brussel. De repository is bedoeld om te oefenen met het overnemen en begrijpen van een bestaand project. De namen, scores en codes in de voorbeeldgegevens zijn verzonnen.

Maak een fork naar je eigen GitHub-account en volg de oefeningen van module 8 op Canvas. Lever de URL van je fork in. Stuur geen pull requests naar deze repository.

## Wat doet de website?

De website toont de scores van de recentste quizavond op de startpagina: scores per ronde, totalen, medailles, winnaar, meest verbeterde speler(s), aantal geslaagden en gemiddelde. Het archief toont per speler het aantal quizavonden en gouden medailles; een spelerspagina toont diens uitslagen. Via `/spel` kan een groep ook een interactief quizspel spelen.

### Quizspel spelen

1. Open `/spel`, voeg voor elke deelnemer een niet-lege naam toe en kies **Doorgaan naar het spel**.
2. De quiz bestaat uit twee rondes met elk vier meerkeuzevragen. Alle spelers krijgen dezelfde vragen; per vraag antwoordt steeds één speler. De pagina toont de speler, de ronde en de vraag.
3. Een antwoordkeuze is verplicht voordat de beurt doorgaat. Na de laatste vraag verschijnt het scorebord met de scores per ronde, totaal, medaille en winnaar; de antwoorden per speler blijven ook zichtbaar.

Elk goed antwoord is 5 punten waard, dus een ronde levert maximaal 20 punten op. Foute of ontbrekende antwoorden leveren geen punten op. De scores, medailles en winnaar worden met de bestaande functies uit `stats.js` berekend. Bij gelijke totalen wint de speler met de hoogste score in ronde 2; als ook die gelijk is, wint de speler die het eerst aan het spel is toegevoegd.

Het spel bewaart namen, antwoorden en scores in `sessionStorage` van de browser. Het schrijft geen nieuwe uitslag naar `scores.json` of `uitslagen.csv`; de bestaande quizavond en het archief blijven ongewijzigd.

De route `/admin/publiceer` toont een bevestigingspagina. De code verstuurt geen uitslag naar een externe website. De server luistert op poort 3000.

## Benodigdheden

- Node.js 20.6 of nieuwer. De startopdracht gebruikt `--env-file`, dat vanaf Node.js 20.6 beschikbaar is.
- npm, dat met Node.js wordt meegeleverd.

## Installeren

Voer de opdrachten vanuit de projectmap uit in PowerShell:

```powershell
npm install
Copy-Item .env.example .env
```

Kopieer `.env.example` alleen als `.env` nog niet bestaat, zodat je een bestaande lokale configuratie niet overschrijft. Open `.env` en vul een niet-lege waarde in voor `SITE_CODE`. Bewaar `.env` lokaal; deel of commit het niet.

## Website starten

Start de huidige server rechtstreeks met Node.js:

```powershell
node --env-file=.env app.js
```

Open daarna <http://localhost:3000>. Stop de server met `Ctrl+C`.

Gebruik hiervoor niet `npm start`: het startscript in `package.json` verwijst naar `start.js`, dat niet in de repository staat.

## Tests uitvoeren

Voer vanuit de projectmap uit:

```powershell
node tests/test.js
```

De tests controleren de scoreberekening per ronde en de bestaande berekeningen voor totalen, medailles en winnaars. Er is geen `npm test`-script in `package.json`.

## Belangrijke bestanden en mappen

- `app.js`: HTTP-server, routes, pagina's en de interactieve quizspel-flow.
- `stats.js`: functies voor ronde- en totaalscores, medailles, winnaar, geslaagden en gemiddelde.
- `scores.json`: scores van de recentste quizavond.
- `uitslagen.csv`: resultaten die door het archief worden gelezen.
- `tests/test.js`: tests voor de scoreberekeningen en bestaande functies in `stats.js`.
- `package.json` en `package-lock.json`: projectmetadata, dependencies en lockbestand.
- `.env.example`: voorbeeld voor de lokale configuratie. `.env` bevat je eigen lokale waarde en hoort niet in versiebeheer.
- `public/style.css`: vormgeving van de website.
- `lib/confetti.js`: confettieffect dat op de startpagina wordt aangeroepen.
- `extra/thema-winter/`: optioneel thema met CSS en installatie-uitleg; het thema is niet standaard actief.
- `old_app.js`: extra oud app-bestand; de startopdracht hierboven gebruikt `app.js`.
- `NOTES.txt`: projectnotities; controleer dit bestand op lokale of gevoelige informatie voordat je het deelt.

## Quizregels en berekeningen

- Er zijn twee rondes; elke ronde levert 0 tot en met 20 punten op.
- Het totaal van een speler is de som van ronde 1 en ronde 2. Een ontbrekende of `null`-ronde telt als 0.
- Een speler is geslaagd bij een totaal van minstens 20 punten.
- Medailles worden toegekend op basis van het totaal: goud vanaf 35, zilver vanaf 30 en brons vanaf 25 punten. Onder 25 punten is er geen medaille.
- De hoogste totaalscore wint. Bij gelijke totalen wint de speler met de hoogste score in ronde 2. Als ook die gelijk is, wint de speler die het eerst in `scores.json` staat; in het quizspel wint dan de speler die het eerst is toegevoegd.
- De meeste verbetering is het verschil tussen ronde 2 en ronde 1. Ontbrekende of `null`-rondes tellen als 0. Alle spelers met dezelfde grootste positieve verbetering worden getoond; als niemand vooruitgaat, wordt dat gemeld.
- Het gemiddelde is de som van alle spelerstotalen gedeeld door het aantal spelers. Bij een lege spelerslijst is de uitkomst niet berekenbaar (`NaN`).

Deze berekeningen staan in `stats.js`; `app.js` gebruikt ze om de startpagina, de resultaten in het archief en het scorebord van het quizspel op te bouwen.

## AI-gebruik

AI is gebruikt als redactiehulp voor deze README. Controleer AI-suggesties altijd zelf en voer relevante tests uit voordat je wijzigingen overneemt.
