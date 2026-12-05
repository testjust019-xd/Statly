# Statly

**Statly** est un studio mobile de création de statuts visuels et audio.

## Fonctionnalités

- Éditeur de statuts texte avec aperçu vertical 9:16.
- Catégories : motivation, amour, humour, foot, anime, foi, anniversaire et Nouchi.
- Polices et fonds animés personnalisables.
- Modèles prêts à l'emploi pour démarrer rapidement.
- Import d'une image personnelle ou choix d'une couleur comme arrière-plan.
- Favoris pour retrouver rapidement ses textes.
- Enregistrement local de créations (texte, catégorie, police et fond/couleur).
- Création de statuts audio avec effets vocaux et export vidéo lorsque le navigateur le permet.
- Partage ou téléchargement de l'image/vidéo.
- Polices embarquées dans l'application : les écrans principaux fonctionnent hors ligne.

## Utilisation

1. Choisir une catégorie et un modèle, ou écrire son propre texte.
2. Personnaliser la police et l'arrière-plan.
3. Ajouter un texte aux favoris ou enregistrer la création pour la retrouver plus tard.
4. Partager le résultat ou l'enregistrer sur l'appareil.

Les favoris et créations enregistrées sont conservés localement sur l'appareil. Les images importées comme fond restent disponibles pendant la session en cours.

## Développement

- `www/index.html` : application.
- `scripts/prepare.js` : préparation de `dist/` et copie des polices locales.
- `dist/libs/` : généré à la compilation.
- `.github/workflows/apk.yml` : compilation APK sur GitHub Actions à chaque push sur `main`.

### Construire

```bash
npm install
npm run build
npx cap sync android
```

L'APK est disponible dans GitHub Actions > dernier workflow **APK** > Artifacts > `statly-apk`.
