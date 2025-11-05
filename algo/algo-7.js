export function patternRepetition(n) {
  let resultat = "";
  for (let i = 1; i <= n; i++) {
    for (let rep = 1; rep <= i; rep++) {
      resultat += i;
    }
  }
  return resultat;
}
