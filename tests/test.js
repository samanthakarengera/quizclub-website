import { getTot, berekenRondeScore, medaille, winnaar, aantalGeslaagden, gemiddelde, meestVerbeterd } from '../stats.js';

let failures = 0;

function check(name, actual, expected) {
  const ok = Object.is(actual, expected);
  console.log(ok
    ? `OK: ${name}`
    : `FOUT: ${name} (verwacht: ${expected}, gekregen: ${actual})`);
  if (!ok) failures++;
}

check('Totaal van twee rondes', getTot({ r1: 12, r2: 8 }), 20);
check('Gemiste ronde telt als nul', getTot({ r1: 18, r2: null }), 18);

const scoreVragen = [
  { id: 'r1-v1', ronde: 1, juistAntwoord: 0 },
  { id: 'r1-v2', ronde: 1, juistAntwoord: 1 },
  { id: 'r2-v1', ronde: 2, juistAntwoord: 2 },
  { id: 'r2-v2', ronde: 2, juistAntwoord: 0 }
];
const antwoordenNoor = [
  { vraagId: 'r1-v1', antwoord: 0 },
  { vraagId: 'r1-v2', antwoord: 1 },
  { vraagId: 'r2-v1', antwoord: 1 },
  { vraagId: 'r2-v2', antwoord: 3 }
];
const antwoordenMilan = [
  { vraagId: 'r1-v1', antwoord: 0 },
  { vraagId: 'r1-v2', antwoord: 3 },
  { vraagId: 'r2-v1', antwoord: 2 }
];
check('Twee juiste antwoorden leveren maximaal 20 punten op',
  berekenRondeScore(scoreVragen, antwoordenNoor, 1), 20);
check('Fout antwoord levert geen punten op voor die vraag',
  berekenRondeScore(scoreVragen, antwoordenMilan, 1), 10);
check('Ontbrekend antwoord levert geen punten op voor die vraag',
  berekenRondeScore(scoreVragen, antwoordenMilan, 2), 10);
check('Geen antwoorden levert nul punten op',
  berekenRondeScore(scoreVragen, [], 1), 0);
check('Ontbrekende antwoordenlijst levert nul punten op',
  berekenRondeScore(scoreVragen, undefined, 1), 0);
check('Score telt alleen antwoorden uit de gevraagde ronde mee',
  berekenRondeScore(scoreVragen, antwoordenNoor, 2), 0);
const vierVragenRonde = [
  { id: 'v1', ronde: 1, juistAntwoord: 0 },
  { id: 'v2', ronde: 1, juistAntwoord: 0 },
  { id: 'v3', ronde: 1, juistAntwoord: 0 },
  { id: 'v4', ronde: 1, juistAntwoord: 0 }
];
check('Vier vragen verdelen 20 rondepunten in stappen van 5',
  berekenRondeScore(vierVragenRonde, [{ vraagId: 'v1', antwoord: 0 }], 1), 5);

const scoresPerSpeler = [
  { naam: 'Noor', r1: berekenRondeScore(scoreVragen, antwoordenNoor, 1), r2: berekenRondeScore(scoreVragen, antwoordenNoor, 2) },
  { naam: 'Milan', r1: berekenRondeScore(scoreVragen, antwoordenMilan, 1), r2: berekenRondeScore(scoreVragen, antwoordenMilan, 2) }
];
check('Scores blijven aan de juiste speler en ronde gekoppeld',
  scoresPerSpeler.map(p => p.naam + ':' + p.r1 + '/' + p.r2).join(', '), 'Noor:20/0, Milan:10/10');

check('Speler die vooruitgaat wordt meest verbeterd',
  meestVerbeterd([{ naam: 'Vooruit', r1: 8, r2: 12 }])
    .map(p => p.naam).join(', '), 'Vooruit');
check('Speler met grootste verbetering wordt gekozen',
  meestVerbeterd([
    { naam: 'Klein', r1: 10, r2: 12 },
    { naam: 'Groot', r1: 5, r2: 11 },
    { naam: 'Middel', r1: 7, r2: 10 }
  ]).map(p => p.naam).join(', '), 'Groot');
check('Alle spelers met dezelfde grootste verbetering worden getoond',
  meestVerbeterd([
    { naam: 'Gelijk 1', r1: 5, r2: 10 },
    { naam: 'Kleiner', r1: 10, r2: 12 },
    { naam: 'Gelijk 2', r1: 8, r2: 13 }
  ]).map(p => p.naam).join(', '), 'Gelijk 1, Gelijk 2');
check('Ontbrekende ronde telt als nul bij verbetering',
  meestVerbeterd([{ naam: 'Ontbrekende ronde 1', r2: 7 }])
    .map(p => p.naam).join(', '), 'Ontbrekende ronde 1');
check('Geen speler wordt getoond als niemand vooruitgaat',
  meestVerbeterd([
    { naam: 'Gelijk gebleven', r1: 8, r2: 8 },
    { naam: 'Achteruit', r1: 10, r2: 7 }
  ]).length, 0);

const exact35 = { r1: 20, r2: 15 };
check('Totaal van precies 35', getTot(exact35), 35);
check('Goud vanaf 35 punten', medaille(getTot(exact35)), 'goud');
check('Zilver vanaf 30 punten', medaille(30), 'zilver');
check('Brons vanaf 25 punten', medaille(25), 'brons');
check('Geen medaille onder 25 punten', medaille(24), '');

const tiedPlayers = [
  { naam: 'Lagere score in ronde 2', r1: 16, r2: 15 },
  { naam: 'Hogere score in ronde 2', r1: 11, r2: 20 }
];
check('Hoogste totaal wint', winnaar([
  { naam: 'Eerste', r1: 12, r2: 12 },
  { naam: 'Hoogste', r1: 18, r2: 17 }
]).naam, 'Hoogste');
check('Gelijk totaal: hoogste score in ronde 2 wint',
  winnaar(tiedPlayers).naam, 'Hogere score in ronde 2');

const tiedRoundTwoPlayers = [
  { naam: 'Eerste in lijst', r1: 10, r2: 10 },
  { naam: 'Tweede in lijst', r1: 10, r2: 10 }
];
check('Gelijk totaal en ronde 2: eerste in lijst wint',
  winnaar(tiedRoundTwoPlayers).naam, 'Eerste in lijst');

check('Geslaagden hebben minstens 20 punten', aantalGeslaagden([
  { r1: 10, r2: 10 },
  { r1: 9, r2: 10 },
  { r1: 18, r2: null }
]), 1);
check('Gemiddelde van drie spelers', gemiddelde([
  { r1: 10, r2: 10 },
  { r1: 7, r2: 8 },
  { r1: 9, r2: 7 }
]), 17);

check('Lege lijst heeft geen geslaagden', aantalGeslaagden([]), 0);

check('Gemiddelde van één speler', gemiddelde([
  { r1: 10, r2: 10 }
]), 20);

check('Gemiddelde van lege lijst is niet berekenbaar',
  Number.isNaN(gemiddelde([])), true);

check('Gemiddelde van lege lijst is NaN',
  Number.isNaN(gemiddelde([])), true);

check('Eerste speler wint bij volledig gelijke scores',
  winnaar([
    { naam: 'Eerste', r1: 15, r2: 15 },
    { naam: 'Tweede', r1: 15, r2: 15 }
  ]).naam, 'Eerste');

check('Speler met precies 20 punten is geslaagd',
  aantalGeslaagden([{ r1: 10, r2: 10 }]), 1);

check('Speler met 19 punten is niet geslaagd',
  aantalGeslaagden([{ r1: 10, r2: 9 }]), 0);
  
if (failures > 0) {
  process.exitCode = 1;
}
