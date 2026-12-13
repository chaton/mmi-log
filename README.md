# MMI-log — Journal d'Aide À La Réussite (JAALR)

> Dispositif pédagogique numérique développé dans le cadre de l'**Aide à la Réussite (AALR)**  
> **Pascal Chatonnay — MMI Montbéliard — IUT NFC — UMLP**

**JAALR** (*Journal d'Aide À La Réussite*) est un dispositif d'accompagnement réflexif conçu pour les étudiants de B.U.T.  
**MMI-log** (*Me, Myself and I*) est son nom d'usage et son espace de travail prêt à l'emploi pour les étudiants du B.U.T. Métiers du Multimédia et de l'Internet (MMI).

---

## 🎯 Cadre pédagogique et double promesse

### Pour l'institution et la recherche pédagogique (Cadre AALR)
* **Lutte contre le décrochage et régulation de la charge mentale** : suivi longitudinal des tâches, du rythme de travail et du ressenti émotionnel sur une fenêtre glissante.
* **Pédagogie active et posture maïeutique** : à l'inverse d'un assistant génératif qui produit à la place de l'apprenant, les agents sont contraints par une posture socratique visant à **limiter la délégation cognitive** et à développer la **métacognition** (prise de conscience des apprentissages, analyse constructive de l'erreur).
* **Articulation avec l'Approche Par Compétences (APC)** : mise en correspondance des réalisations quotidiennes avec les **Apprentissages Critiques (AC)** du référentiel national du B.U.T. et préparation progressive du portfolio de compétences (méthode **STAR**).
* **Éthique et souveraineté par conception** : hébergement strictement local sur la machine de l'étudiant, sans télémétrie ni remontée institutionnelle automatisée.

### Pour l'étudiant (MMI-log)
* Un **tableau de bord privé et personnel** pour décharger son esprit (tâches, projets collectifs, TP, journal quotidien).
* Un compagnon de travail qui aide à repérer les signes de surcharge avant l'épuisement et à ajuster ses méthodes semaine après semaine.
* Un outil pour capitaliser sur ses réussites — académiques, techniques, associatives ou personnelles — et alimenter concrètement son portefeuille de compétences et ses entretiens de stage.

---

## 🔒 Philosophie *Local-First* et interopérabilité

MMI-log repose volontairement sur une architecture **sobre, ouverte et souveraine** :

* **Formats ouverts et pérennes** : l'ensemble des données est stocké en fichiers **Markdown (`.md`)** et métadonnées **YAML** directement lisibles et modifiables sans outil propriétaire.
* **Maîtrise des données** : les notes restent sur le poste de l'étudiant et sont sauvegardées sur **son propre dépôt Git privé**.
* **Agnostique en outillage IA** : les prompts système sont conçus pour fonctionner avec tout assistant IA agentique capable de lire et d'éditer un espace local (par exemple **OpenCode**, un éditeur ou une interface en ligne de commande connectée à un modèle local via **Ollama** / **LM Studio**, ou tout autre agent compatible).
* **Base de connaissances navigable** : les fichiers sont reliés par des liens internes (`[[...]]`) exploitables directement dans **Obsidian** (ou tout autre éditeur Markdown).

---

## 🏗️ Architecture multi-agents et intégration PILIER

Le dispositif s'appuie sur un orchestrateur quotidien et deux agents experts spécialisés, couplés en **lecture seule** à l'application locale d'auto-évaluation **PILIER** :

| Composant | Rôle pédagogique | Fichier de référence |
| :--- | :--- | :--- |
| **Compagnon (Orchestrateur)** | Accueil quotidien, journal horodaté, gestion des tâches (`00_BackLog`, `01_ToDo`, `02_Done` à fenêtre glissante), suivi des projets/travaux, humeur et délégation aux experts. | [`system_prompt.md`](system_prompt.md) |
| **Coach Portfolio (Expert APC & STAR)** | Questionnement maïeutique exigeant pour transformer une réussite brute en fiche structurée (Situation, Tâche, Action, Résultat) et la relier aux Apprentissages Critiques du B.U.T. MMI. | [`Agents/agent-coach-portfolio.md`](Agents/agent-coach-portfolio.md) |
| **Scrum Master (Expert Rétrospective)** | Animation des bilans hebdomadaires, croisement charge de travail / humeur, valorisation de l'erreur comme donnée d'apprentissage et définition de résolutions concrètes. | [`Agents/agent-scrum-master.md`](Agents/agent-scrum-master.md) |

### Application PILIER (`__pilier/`)
**PILIER** (*Portefeuille Individuel de Liaison et d'Individualisation pour l'Évaluation de la Réussite*) est une application web autonome (HTML/JS purement locale, sans serveur ni base distante) permettant à l'étudiant de s'auto-évaluer sur les piliers de compétences du B.U.T., de rédiger ses justifications et de référencer ses traces de réalisation.

* Les agents de MMI-log disposent d'un accès en **lecture seule** à `__pilier/` afin de consulter le référentiel officiel (`__pilier/but_mmi_data.js`) et les exports JSON de l'étudiant (`__pilier/data/`).
* Bien que le compagnon soit préconfiguré pour **MMI**, l'application PILIER embarque d'ores et déjà les référentiels nationaux de **3 spécialités de B.U.T.** (`MMI`, `RT`, `Informatique`), illustrant la transférabilité du dispositif à d'autres départements.

---

## 🚀 Parcours étudiant — Démarrage rapide

1. **[Guide d'installation](installation.md)** : récupérer le template, créer son dépôt Git privé et ouvrir l'espace dans son assistant local / Obsidian.
2. **[Mode d'emploi](mode_d_emploi.md)** : 6 scénarios simples pour dialoguer au quotidien avec son compagnon MMI-log.
3. **[Mode d'emploi de PILIER](__pilier/mode_d_emploi.md)** : configurer son profil et suivre ses compétences dans `__pilier/index.html`.

> **Note sur les données d'exemple :** ce dépôt inclut quelques fichiers d'exemple fictifs et anonymisés (un suivi de projet collectif, un devoir, une entrée de journal et un suivi d'humeur) afin d'illustrer immédiatement le fonctionnement du template. L'étudiant peut les conserver pour tester ou les remplacer librement lors de son initialisation.

---

## 📂 Arborescence du dépôt

```text
mmi-log/
├── README.md                          # Présentation académique et étudiante (ce fichier)
├── LICENSE                            # Licence MIT
├── installation.md                    # Guide de déploiement sur dépôt privé et configuration locale
├── mode_d_emploi.md                   # Scénarios d'usage quotidien et passerelle vers PILIER
├── system_prompt.md                   # Règles de comportement de l'agent principal (Compagnon)
├── 00_BackLog.md                      # Idées et tâches futures
├── 01_ToDo.md                         # Tâches actives de la semaine
├── 02_Done.md                         # Tâches terminées (fenêtre glissante d'un mois)
├── Agents/
│   ├── agent-coach-portfolio.md       # Agent expert APC / méthode STAR
│   └── agent-scrum-master.md          # Agent expert Rétrospective hebdomadaire
├── Archives/                          # Archives mensuelles (02_Done-AAAA-MM.md, humeur-AAAA-MM.md)
├── Faits_marquants/                   # Trame et fiches de réussite STAR
├── Humeurs/                           # Trame et journal actif de la charge mentale (humeur.md)
├── Journaux/                          # Trame et journaux quotidiens (journal-AAAA-MM-JJ.md)
├── Projets/                           # Trames (individuel / collectif) et suivis de projets
├── Travaux/                           # Trame et suivis de devoirs / TP individuels
└── __pilier/                          # Application web locale PILIER (lecture seule pour les agents)
    ├── index.html                     # Interface autonome d'auto-évaluation APC
    ├── mode_d_emploi.md               # Guide d'utilisation de PILIER
    ├── loader.js                      # Chargeur de référentiels
    ├── but_mmi_data.js                # Référentiel B.U.T. MMI
    ├── but_rt_data.js                 # Référentiel B.U.T. Réseaux & Télécoms
    ├── but_info_data.js               # Référentiel B.U.T. Informatique
    └── data/                          # Dossier d'export/import des données JSON de l'étudiant
```

---

## 👤 Auteur et Licence

* **Auteur** : Pascal Chatonnay — MMI Montbéliard — IUT NFC — UMLP
* **Cadre** : Aide à la Réussite (AALR / JAALR)
* **Licence** : Ce projet est distribué sous licence **MIT** — voir le fichier [`LICENSE`](LICENSE).
