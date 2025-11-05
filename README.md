# Feedbacks

Très bonne réalisation des exercices, bravo t'es à 0.1% de la limite de la perfection, continue dans cette direction.

Voici quelques points d'amélioration :

- Manque la page contact
- Prendre l'habitude de tout coder en Anglais, t'es sur la bonne voie
- Pour le nommage des fichiers et dossiers, jamais d'accent, d'espace ou majuscule, idéalement tout en minuscule avec une séparation des mots par les tirets 6 ou 8. Dans ton cas, c'est quasiment déjà intégré.
- Créer des dossiers pour ranger le css, js, images, etc. dans des dossiers dédiés. Généralement on utilise un dossier racine */public/* ou */assets/* ou */src/* tels que :
.
├── css
│   ├── main.css
│   └── contact.css
├── img
│   ├── profile.jpg
│   └── logo.svg
├── js
├── index.html
└── README.md

## Résultats tests automatisés

- CV page accueil : **2/8**
  - Manque lien vers linkedIn
  - Manque les liens vers les écoles et les entreprises
  - Manque la mise en page avec les flexbox
  - Manque une photo et donc par conséquent l'attribut *alt*
  - Manque le lien vers la page contact
- CV page contact : **/4**
- Validation des structures du code :
  - HTML accueil : 1/1
  - HTML contact : 0/1, page manquante
  - CSS accueil : 1/1
  - CSS contact : 0/1, page manquante
- Algorithmes : **140/155, c'est très bien**
  - algo 3 : attention l'utilisateur peut donner 20 au lieu de 0.20, le résultat ne sera pas le même alors qu'on parle de la même chose.
  - algo 4 : à revoir, les frontières des heures n'étaient pas précises, elles le sont maintenant, attention aux valeurs limite par exemple avec 24 ou 0 à traiter
  - algo 8 : vérifier les cas suivants *test@gmail.f*, *test@gmail.f1*, *test@gmail.10* qui sont considérés comme correct
  - algo9 : solution est maline et fonctionne mais j'attendais une permutation en passant par un 3eme variable temporaire
  - algo 14 : gérer le cas où il y a 2 mots qui ont la même taille