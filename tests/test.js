import { getTot, medaille, winnaar, aantalGeslaagden, gemiddelde } from '../stats.js';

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
