# Quizclub-website: een oefenproject

> **Dit project is bewust slecht gemaakt.** Het is een oefening voor het opleidingsonderdeel *AI in Programming* aan de Erasmushogeschool Brussel. Gebruik het niet als voorbeeld van goede code.

## Waarvoor dient deze repository?

Wie programmeert, begint zelden met een lege map. Meestal neem je een project over van iemand anders: met fouten, zonder tests, met uitleg die niet meer klopt. In deze oefening leer je zo'n project overnemen, en het klaarmaken voor een collega en voor een agent.

Daarom ontbreekt er veel, en staat er veel fout. Dat is de bedoeling. Er zijn geen tests. Alle code staat in één bestand. Er zitten fouten in de berekeningen en in de veiligheid. De uitleg van de vorige beheerder klopt niet meer. Wat er precies mis is, zoek je zelf: dat is de oefening.

Alle namen, scores en codes in dit project zijn verzonnen.

## Hoe gebruik je deze repository?

1. Maak een **fork** naar je eigen GitHub-account.
2. Werk in je fork, en volg de oefeningen van module 8 op Canvas.
3. Lever de URL van je fork in.

Stuur geen pull requests naar deze repository. Je werk blijft in je eigen fork.

---

# Quizclub-website

## Wat doet deze website?

De website toont de scores van de recentste quizavond, met totalen, medailles, winnaar, aantal geslaagden en gemiddelde. Via het archief kun je resultaten per speler bekijken. De route `/admin/publiceer` toont een bevestigingspagina; de huidige code verstuurt de uitslag niet naar een externe website.

## Starten

Je hebt Node.js 20.6 of nieuwer nodig. Installeer de dependencies en maak een lokale configuratie op basis van het voorbeeld:

```powershell
npm install
Copy-Item .env.example .env
```

Open `.env` en vul een geldige waarde in voor `SITE_CODE`. Bewaar die waarde lokaal en deel of commit het bestand niet. Start daarna de server:

```powershell
node --env-file=.env app.js
```

Open <http://localhost:3000>. Stop de server met `Ctrl+C`.

## Testen

Voer de tests uit vanuit de projectmap:

```powershell
node tests/test.js
```

Het project heeft geen `npm test`-script.

## Waar staan de bestanden?

- `app.js`: HTTP-server en websitepagina's.
- `stats.js`: berekeningen voor totalen, medailles, winnaar, geslaagden en gemiddelde.
- `scores.json`: scores van de huidige quizavond.
- `uitslagen.csv`: resultatenarchief.
- `public/style.css`: vormgeving.
- `lib/confetti.js`: confettieffect op de pagina met de laatste quizavond.
- `tests/test.js`: tests voor de scoreberekeningen.
- `extra/thema-winter/`: optioneel winterthema met installatie-uitleg.

## Regels van de quiz

- Er zijn twee rondes; elke ronde levert 0 tot en met 20 punten op.
- Het totaal is de som van beide rondes. Een ontbrekende ronde telt als 0.
- Een speler is geslaagd met minstens 20 punten.
- Het gemiddelde is de som van alle spelerstotalen gedeeld door het aantal spelers.
- Medailles: goud vanaf 35 punten, zilver vanaf 30 en brons vanaf 25.
- De hoogste totaalscore wint. Bij gelijke totalen wint de speler met de hoogste score in ronde 2; bij opnieuw gelijkspel wint de speler die het eerst in de lijst staat.

## AI-gebruik

AI is gebruikt als redactiehulp bij deze README-herschrijving. De beschrijving is gecontroleerd aan de hand van de broncode en de beschikbare tests. Controleer AI-suggesties altijd zelf en voer de relevante tests uit voordat je wijzigingen overneemt.
