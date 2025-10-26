function splitPar50() {
  const source = [];
  const inferieur50 = [];
  const superieurOuEgal50 = [];
  for (let i = 0; i < 10; i++) {
    const n = Math.floor(Math.random() * 101);
    source.push(n);
    if (n < 50) {
      inferieur50.push(n);
    } else {
      superieurOuEgal50.push(n);
    }
  }
  return { source, inferieur50, superieurOuEgal50 };
}
