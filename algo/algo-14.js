export function plusPetitMot(tabMots) {
  if (tabMots.length === 0) {
    return "";
  }
  let motMin = tabMots[0];
  for (let i = 1; i < tabMots.length; i++) {
    if (tabMots[i].length < motMin.length) {
      motMin = tabMots[i];
    }
  }
  return motMin;
}
