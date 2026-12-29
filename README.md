# Plateforme du Sirba : commune de Thion

Référence : le cahier des charges technique. Présentation le 1er janvier.

## Installation
Installer VS Code, Git et Node.js (20.9 ou plus), puis :

    git clone https://github.com/theodoreguitanga-hash/sirba-thion1.git
    cd sirba-thion1
    git checkout -b binome
    cd web
    npm install
    npm run dev

Ouvrir http://localhost:3000

## Tâches

### Chef de projet (branche `chef`)
- [ ] Accueil
- [ ] La commune : `app/commune/`, `data/villages.js`
- [ ] En-tête, menu, recherche
- [ ] Fusion et tests

### Binôme (branche `binome`), dans l'ordre
- [ ] Services : `app/services/`, `data/services.js` (nom, catégorie, contact, horaires)
- [ ] Actualités : `app/actualites/`, `data/actualites.js` (titre, date, corps, categorie)
- [ ] Carte Leaflet : `app/carte/`
- [ ] Documents : `app/documents/`, `data/documents.js` (titre, type, date, fichier)
- [ ] Projets : `app/projets/`, `data/projets.js` (nom, avancement)
- [ ] Développement local : `app/developpement/`

Les chemins sont dans le dossier `web`.

## Règles
- Ne pas modifier les fichiers de l'autre, ni `Header.js`, `layout.js`, `globals.css`, `package.json`, sans prévenir.
- Ne rien inventer : écrire « À compléter » si une information manque.
- Tester sur ordinateur et sur petit écran avant d'envoyer.

## Envoyer son travail
    cd ..          (revenir à la racine depuis web)
    git add .
    git commit -m "Ce que j'ai fait"
    git push -u origin binome# sirba-thion1