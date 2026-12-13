# Mode d'Emploi Synthétique — Application PILIER

**PILIER** (**P**ortefeuille **I**ndividuel de **L**iaison et d'**I**ndividualisation pour l'**E**valuation de la **R**éussite) est une application web autonome d'auto-évaluation et de suivi des compétences pour les étudiants en B.U.T. (MMI, RT, Informatique).


## 1. Première Utilisation & Configuration
Pour commencer, ouvrez le volet de configuration en cliquant sur l'icône d'engrenage **⚙️** en haut à droite.

1. **Identité** : Saisissez votre **Prénom**, **Nom** et adresse e-mail.
2. **Année** : Sélectionnez votre année d'étude en cours (B.U.T. 1, 2 ou 3).
3. **Parcours / Spécialisation** : Cochez votre parcours. Ce choix détermine automatiquement vos compétences **Majeures** (obligatoires) et **Mineures** (polyvalence).
4. **Référentiel** : Sélectionnez votre diplôme (ex: *B.U.T. MMI*).
5. **Association du dossier (Recommandé)** :
   * Cliquez sur **« Associer le dossier __pilier/data »**.
   * Sélectionnez le dossier local `__pilier/data` dans la fenêtre système pour activer les fonctionnalités de sauvegarde et d'importation directes en un clic.


## 2. Auto-Évaluation des Compétences
L'interface affiche vos compétences sous forme de **piliers verticaux colorés**.

1. **Sélectionner un niveau** : Cliquez sur un pilier pour ouvrir le panneau d'évaluation.
2. **Évaluer un Apprentissage Critique (AC)** :
   * Cliquez sur l'AC à évaluer.
   * Choisissez l'état d'acquisition à l'aide des boutons de couleur (Feu tricolore) :
     * 🔴 **Non acquis**
     * 🟡 **En cours**
     * 🟢 **Acquis**
3. **Rédiger la justification (Étape clé)** :
   * Saisissez dans le grand champ textuel principal une explication réflexive. Justifiez pourquoi vous estimez que cet AC est acquis ou en cours d'acquisition (quelles méthodologies vous avez appliquées, vos réussites et vos axes d'amélioration).
4. **Déclarer des Traces de réalisation (Preuves concrètes)** :
   * Pour soutenir votre justification, déclarez vos traces de réalisation sous forme de liens. Saisissez un **Titre** et une **URL** associée.
   * *Exemples de traces* :
     * *"Dépôt GitHub du projet web"* (Lien GitHub)
     * *"Prototype interactif de l'application"* (Lien Figma)
     * *"Post de présentation de notre projet tutoré"* (Lien LinkedIn)
     * *"Rendu visuel du logo ou de la charte graphique"* (Lien Behance/Image)
   * Cliquez sur **« Ajouter »**. Vous pouvez lister un nombre illimité de traces par AC.


## 3. Suivi des Indicateurs de Réussite
Le tableau de bord calcule en temps réel deux indicateurs clés :

* **Progression Parcours Principal** : Jauge globale montrant votre avancement sur l'ensemble des niveaux d'apprentissage du BUT.
* **Indicateur de Polyvalence (L3)** : Jauge spécifique mesurant votre niveau d'acquisition sur les compétences **mineures** (niveau 3) définies par votre parcours.


## 4. Sauvegarde, Restauration et Export PDF

* **Sauvegarder (Export)** : Cliquez sur le bouton **« Export »** dans l'en-tête. 
  * Si votre dossier `__pilier/data` est associé, la sauvegarde s'écrit automatiquement dans ce dossier au format JSON standardisé.
  * Sinon, le fichier est téléchargé de manière classique.
* **Restauration (Import)** : Cliquez sur **« Import »** pour charger votre dernier fichier de sauvegarde depuis le dossier `__pilier/data` et reprendre votre session de travail.
* **Rapport PDF** : Cliquez sur **« PDF »** pour générer et imprimer un document propre récapitulant vos évaluations et listant vos traces de réalisation.
