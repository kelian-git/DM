export function prixTTC(prixHT, tva) {
  return prixHT * (1 + tva);
}
