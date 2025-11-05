export function getAgeCategory(age) {
  if (age <= 10) {
    return "Enfant";
  } else if (age >= 11 && age <= 17) {
    return "Adolescent";
  } else if (age >= 18 && age <= 50) {
    return "Majeur";
  } else if (age > 50) {
    return "Senior";
  } else {
    return "Âge invalide";
  }
}