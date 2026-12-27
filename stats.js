export function getTot(p) {
  return (p.r1 ?? 0) + (p.r2 ?? 0);
}

export function medaille(t) {
  if (t >= 35) {
    return 'goud';
  } else if (t >= 30) {
    return 'zilver';
  } else if (t >= 25) {
    return 'brons';
  }
  return '';
}

export function winnaar(lijst) {
  let w = lijst[0];
  for (let i = 0; i < lijst.length; i++) {
    let x = getTot(lijst[i]);
    let max = getTot(w);
    if (x > max || (x === max && (lijst[i].r2 ?? 0) > (w.r2 ?? 0))) {
      w = lijst[i];
    }
  }
  return w;
}

export function meestVerbeterd(lijst) {
  let maxVerbetering = 0;
  let spelers = [];
  for (let i = 0; i < lijst.length; i++) {
    let verbetering = (lijst[i].r2 ?? 0) - (lijst[i].r1 ?? 0);
    if (verbetering > maxVerbetering) {
      maxVerbetering = verbetering;
      spelers = [lijst[i]];
    } else if (verbetering === maxVerbetering && verbetering > 0) {
      spelers.push(lijst[i]);
    }
  }
  return spelers;
}

export function aantalGeslaagden(lijst) {
  let geslaagd = 0;
  for (let i = 0; i < lijst.length; i++) {
    let t = getTot(lijst[i]);
    if (t >= 20) geslaagd++;
  }
  return geslaagd;
}

export function gemiddelde(lijst) {
  let s = 0;
  for (let i = 0; i < lijst.length; i++) {
    s = s + getTot(lijst[i]);
  }
  return s / lijst.length;
}
