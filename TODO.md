# À faire

État au 30 novembre 2026. La liste complète des fonctionnalités est dans
[ROADMAP.md](ROADMAP.md) ; ce fichier note ce qui reste à faire concrètement.

## À boucler maintenant

- [x] Pousser les trois commits locaux sur `main` :
  - `c034120` redesign du tableau de bord, onglets par écran et par groupe
  - `9b17960` style type back-office, tableau des écrans, semaine type
  - `404d192` aperçu en direct des widgets
- [ ] Vérifier dans le navigateur les pages pas encore regardées dans le
      nouveau style :
  - [ ] pages de groupe (liste et détail)
  - [ ] Utilisateurs
  - [ ] Système
  - [ ] Connexion
  - [ ] version mobile du tableau des écrans
  - [ ] aperçu des widgets pour un groupe
  - [ ] aperçu des widgets pour un écran en portrait
- [ ] Sortir la v0.2.0 : changer la version dans `src/Version.php`, commiter,
      puis `git tag v0.2.0 && git push origin v0.2.0` (GitHub construit le
      paquet). Rien n'est publié depuis la v0.1.0.

## Fonctionnalités, dans l'ordre conseillé

1. [ ] Message urgent : prendre la main sur un, plusieurs ou tous les écrans
       pour une durée, puis retour automatique au contenu habituel
2. [ ] Dates de début et de fin sur les médias et les éléments de playlist
3. [ ] Aperçu d'une playlist dans le navigateur avant de la mettre sur un écran
4. [ ] Nouveaux widgets : flux RSS, QR code, compte à rebours
5. [ ] Capture d'écran de ce que chaque écran affiche vraiment
6. [ ] Zones : découper un écran en parties qui lisent des playlists différentes
7. [ ] Historique de qui a modifié quoi
8. [ ] Plusieurs organisations sur une même installation
9. [ ] Stockage des médias sur S3 / MinIO

## Limites connues à améliorer

- [ ] Widgets : placement limité aux quatre coins, taille fixe
- [ ] Aperçu des widgets : la température affichée est un exemple tant que ce
      n'est pas enregistré
- [ ] Ajouter une langue demande aussi de l'ajouter à la main au menu de langue
      (`templates/dashboard/layout.html.twig`)

## Tests sur du vrai matériel (à faire par toi)

- [ ] Connexion Microsoft 365 avec un vrai tenant Entra ID
- [ ] Connexion Active Directory
- [ ] Installation sur un vrai serveur PostgreSQL
- [ ] Construire et lancer le `Containerfile` avec Podman
- [ ] Hub Mercure derrière Apache et nginx
- [ ] Vrais écrans en mode kiosque (Raspberry Pi, etc.)

## Relecture

- [ ] Faire relire le néerlandais par quelqu'un dont c'est la langue
      (`translations/messages.nl.yaml`). Vouvoiement (« u ») partout : à
      confirmer, ou passer au « je ».

## Environnement de dev

- Le serveur de dev tourne sur le port 8001 (`.claude/launch.json`, non
  commité), parce qu'Unreal Editor occupe le 8000.
- Compte de test local : `admin@opencast.local`.
- Il existe aussi un compte `admin@opencast.test`, sans doute créé pendant un
  essai de l'installateur : à supprimer s'il ne sert pas.
