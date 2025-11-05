export function division(a, b) {
  if (b === 0) {
    throw new Error("Division par zéro interdite");
  }
  return a / b;
}
