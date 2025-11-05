export function genererCodesPostaux(departement) {
  const resultat = [];
  let numero = 0;
  while (numero <= 999) {
    const suffixe = String(numero).padStart(3, "0");
    const codePostal = departement + suffixe;
    resultat.push(codePostal);
    numero++;
  }
  return resultat;
}
