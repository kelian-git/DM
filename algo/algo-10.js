export function fibonacci(max) {
  const suite = [];
  let a = 1;
  let b = 2;
  while (a <= max) {
    suite.push(a);
    const suivant = a + b;
    a = b;
    b = suivant;
  }
  return suite;
}
