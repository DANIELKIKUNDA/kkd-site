# VolcanoTech

Site officiel de VolcanoTech : https://volcanotech.app (GitHub Pages, HTML, CSS et JavaScript sans dépendance).

## Modifier le site

Les pages HTML de la racine sont produites par un script. Ne les modifiez pas à la main.

1. Modifiez `source/pages.mjs` (textes) ou `source/logiciels.json` (liste des logiciels).
2. Lancez `node source/construire.mjs`.
3. Vérifiez, puis enregistrez dans Git les sources et les pages produites.

## Ajouter un logiciel

1. Ajoutez une entrée dans `source/logiciels.json`. Le menu, l’accueil, « Nos logiciels », « À propos », le pied de page et le formulaire se mettent à jour.
2. Ajoutez sa page dans `source/pages.mjs`. Le nom du fichier est l’`id` suivi de `.html`.
3. Placez ses images dans `assets/captures`, au format WebP.

`video` (facultatif) remplace l’image par une courte vidéo MP4.
`ton` vaut `pret` (carré vert), `essai` (carré orange) ou `bientot` (carré vide). `domaine` range le logiciel dans le menu et les listes. `etat` est le texte affiché.

## Nouvelle version de SCPT ou d’Horaire Pro

Mettez à jour ensemble la version, la taille, le lien et l’empreinte SHA-256 dans `source/pages.mjs`.

Pour SCPT, mettez aussi à jour `telechargements/Installer-SCPT.cmd` (lien, taille, empreinte).
