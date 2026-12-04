# Déclic Informatique — site vitrine 2026

Site statique compatible Vercel, avec fonctions serverless existantes pour le formulaire de contact et les avis clients.

## Architecture
- `index.html` : accueil et présentation des prestations
- `pages/qui-suis-je.html` : présentation de Cédric et méthode de travail
- `pages/tarifs.html` : grille tarifaire et frais de déplacement
- `pages/contact.html` : formulaire relié à `/api/contact`
- `pages/avis.html` : avis clients reliés à `/api/avis`
- `assets/css/style.css` : design system global, responsive et thèmes
- `assets/js/main.js` : navigation, saison automatique, curseur, palette et formulaire
- `assets/js/avis.js` : affichage et publication des avis

## Thèmes automatiques
Le thème est calculé dans le fuseau `Europe/Paris` et se met à jour à chaque chargement de page : printemps, été, automne, hiver, vacances d'été (25 juin au 31 août), rentrée (1er au 15 septembre), Noël (1er au 26 décembre) et nouvel an (27 décembre au 5 janvier). Le sélecteur de pied de page permet de choisir une palette alternative ; `Automatique / saison` réactive les couleurs de la période.

## Déploiement
Déployer la racine du dépôt sur Vercel. Les variables GitHub déjà utilisées par les fonctions API doivent rester configurées. Aucun package supplémentaire n'est requis.

## Tarifs
Diagnostic à domicile : 20 € réglés à l'avance, intégralement déduits si une prestation est acceptée. Trois services principaux (45 €, 50–65 €, 65 €) et deux extras. Déplacement inclus à Bourges et première couronne ; +10 € au-delà d'environ 15–20 km après confirmation.
