---
nom: installation.md
date_de_creation: 2026-07-16
date_de_modification: 2026-12-13
tags: [installation, git, setup, demarrage]
description: Guide pour cloner et initialiser MMI-log sur un dépôt privé
---

# Démarrage rapide : Installer ton MMI-log personnel

Pour que ton agent IA puisse gérer et sauvegarder automatiquement tes données (via Git) de manière totalement confidentielle, tu dois lier ce template à **ton propre dépôt privé**. 

Voici comment faire en 4 étapes :

### Étape 1 : Récupérer le template
Tu peux récupérer le dépôt de trois façons :
1. **Depuis GitHub (recommandé)** : clique sur **Use this template** sur `https://github.com/chaton/mmi-log`, ou télécharge l'archive `.zip` du dépôt (ou clone-le avec `git clone` puis supprime le dossier `.git` pour repartir sur un historique vierge).
2. **Via Moodle (si fourni en cours)** : télécharge et décompresse l'archive `.zip` de MMI-log sur ton ordinateur (par exemple dans tes `Documents`).

Ouvre ensuite ton terminal et déplace-toi dans ce dossier :
```bash
cd chemin/vers/le/dossier/mon-mmi-log
```

### Étape 2 : Créer ton dépôt en ligne (Backup)
1. Va sur ton compte GitHub ou GitLab (celui de l'école ou le tien) et crée un **nouveau dépôt**.
2. ⚠️ **Très important :** Choisis bien la visibilité **Privée** (Private) pour que tes données restent confidentielles. Ne coche pas l'ajout automatique de fichier `README` ou `.gitignore`.

Une fois le dépôt créé en ligne, reviens dans ton terminal et tape ces commandes pour initialiser Git et lier ton dossier local à ton espace privé :
```bash
git init
git branch -M main
git remote add origin <URL_DE_TON_NOUVEAU_DEPOT_PRIVE>
```

### Étape 3 : Sauvegarde initiale
Fais ta première sauvegarde manuelle pour valider que tout fonctionne et que la liaison avec ton dépôt est correcte :
```bash
git add .
git commit -m "Initialisation de mon MMI-log"
git push -u origin main
```

### Étape 4 : Ouvrir le projet dans ton assistant local (et tes outils de lecture)
MMI-log est conçu selon une philosophie **local-first** : tous tes fichiers restent sur ta machine au format Markdown standard, sans dépendre d'un outil unique.

1. **Assistant IA agentique local** : ouvre le dossier `mon-mmi-log` dans un assistant compatible avec les fichiers locaux et les modèles locaux ou configurés par tes soins (ex. **OpenCode**, éditeur ou CLI IA connecté à **Ollama** / **LM Studio**, etc.) et charge les consignes de `system_prompt.md`.
2. **Obsidian (optionnel, recommandé pour la lecture)** : ouvre `mon-mmi-log` comme un coffre Obsidian pour naviguer facilement entre tes notes grâce aux liens `[[...]]` et au graphe.
3. **Portefeuille de compétences PILIER** : ouvre le fichier `__pilier/index.html` directement dans ton navigateur web (aucun serveur requis) pour consulter les référentiels B.U.T. et suivre ton auto-évaluation APC.

**Et voilà, c'est prêt ! 🚀** 
Dès que le dossier est ouvert dans ton assistant, tu peux lancer une discussion. Grâce à ton compte Git local, il pourra effectuer des *commits* et des *push* automatiquement vers ton dépôt privé afin de sauvegarder ton journal au fil de l'eau.
