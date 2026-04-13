# MiamMap

Une application de carte de nourriture interactive construite avec Angular 21, Material Design et TailwindCSS. Découvrez et explorez différents plats avec une interface moderne et élégante.

## Description

MiamMap est une application web qui permet aux utilisateurs de parcourir une sélection de plats, de rechercher des recettes spécifiques et de visualiser les détails de chaque plat. L'application utilise les dernières technologies Angular pour offrir une expérience utilisateur fluide et réactive.

## Démo

Essayez l'application en ligne : **[MiamMap Demo](https://miam-map.vercel.app/)**

Découvrez toutes les fonctionnalités directement depuis votre navigateur sans installation requise.

## Fonctionnalités

- **Navigation intuitive** : Interface utilisateur moderne avec Material Design
- **Recherche dynamique** : Recherchez des plats en temps réel
- **Cartes de nourriture** : Affichage élégant des plats avec images
- **Détails des plats** : Vue détaillée pour chaque élément du menu
- **Design responsive** : Compatible avec tous les appareils
- **Commande via WhatsApp** : Envoyez directement votre commande
## Stack Technique

- **Framework** : Angular 21.2.0
- **UI Library** : Angular Material 21.2.5
- **Styling** : TailwindCSS 4.1.12
- **Language** : TypeScript 5.9.2
- **Build Tool** : Angular CLI 21.2.6
- **Package Manager** : npm 11.6.2
- **Testing** : Vitest 4.0.8

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :
- Node.js (version 18 ou supérieure)
- npm (version 9 ou supérieure)

## Installation

1. Clonez le repository :
```bash
git clone https://github.com/desse20/miam-map.git
cd miam-map
```

2. Installez les dépendances :
```bash
npm install
```

## Développement

Pour démarrer le serveur de développement local :

```bash
npm start
```

Ou :
```bash
ng serve
```

Une fois le serveur démarré, ouvrez votre navigateur et naviguez vers `http://localhost:4200/`. L'application se rechargera automatiquement lorsque vous modifiez les fichiers sources.

## Build

Pour compiler le projet pour la production :

```bash
npm run build
```

Ou :
```bash
ng build
```

Les fichiers compilés seront stockés dans le répertoire `dist/`.

## Tests

Pour exécuter les tests unitaires avec Vitest :

```bash
npm test
```

Ou :
```bash
ng test
```

## Structure du Projet

```
src/
app/
  components/
    home/              # Page d'accueil avec recherche
    food-card/         # Composant carte de plat
    details-food/      # Page de détails du plat
    cart-icon/         # Icône du panier
  services/
    food/              # Service de gestion des plats
  app.config.ts        # Configuration de l'application
  app.html            # Template principal
  app.css             # Styles globaux
public/
  images/             # Images des plats
```

## Scripts Disponibles

- `npm start` - Démarre le serveur de développement
- `npm run build` - Compile le projet pour la production
- `npm run watch` - Compile en mode surveillance
- `npm test` - Exécute les tests unitaires

## Configuration

Le projet utilise les configurations suivantes :
- **PostCSS** : Pour le traitement CSS avec TailwindCSS
- **Prettier** : Pour le formatage du code
- **TypeScript** : Configuration strict pour la qualité du code

## Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/amazing-feature`)
3. Commitez vos changements (`git commit -m 'Add amazing feature'`)
4. Pushez vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrez une Pull Request



## License

Ce projet est sous licence MIT.

## Ressources Additionnelles

Pour plus d'informations sur l'utilisation d'Angular CLI, visitez la [documentation officielle Angular](https://angular.dev/tools/cli).
