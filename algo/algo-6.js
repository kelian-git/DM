export function tableDe5(nb, max=10) {
  const results = [];
  for (let i = 1; i <= max; i++) {
    results.push(`${nb}*${i}=${nb * i}`);
  }
  return results;
}
