export function tableauAleatoire10() {
  const tab = [];
  for (let i = 0; i < 10; i++) {
    const n = Math.floor(Math.random() * 101);
    tab.push(n);
  }
  return tab;
}

export function contient(tab, valeur) {
  tab = tableauAleatoire10()
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] === valeur) {
      return true;
    }
  }
  return false;
}
