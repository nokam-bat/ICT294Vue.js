# créer une application de gestion de cours avec Vite

On va utiliser Vue.js, Vite et CSS.
Les composants, les événements et les données réactives ainsi que **la navigation entre les pages**

L'application s'appelle CFC Courses et a 2 vues principales.
**Page 1 - Liste des cours**
* Afficher tous les cours
* Présenter le nom du cours.
* Afficher le nom de l'enseignant
* Cliquer sur un cours pour afficher ses détails.
**Page 2 - Détail d'un cours**
* Nom du cours
* Jour et heure du cours
* Nom de l'enseignant
* Liste des évalutations
* Type d'évaluation et date prévue.

## installer l'environnement
`npm create vite@latest gestion-cours`
Framework : Vue
Variant : Javascript.
Add Vite DevTools : Yes

*entrer dans le dossier* : `cd gestion-cours`
*installer les dépendances* : `npm install`
*installer Vue Router pour gérer les différentes pages* : `npm install vue-router`
*démarrer le serveur* : `npm run dev`


## Arobrescence
on va créer les dossiers router et views.
* components contient les éléments réutilisables
* vies contient les pages de l'application
* router gère la navigation
* App.vue représente le composant principal
* main.js démarre l'application


## Créer les données des cours
dans le dossier `src` je créer le fichier `courses.js`. et j'y importe des données.
### explication des données
Chaque cours possède :
* un identifiant unique (id)
* un nom (name)
* un enseignant (teacher)
* un jour et un horaire
* une salle
* une description
* **un tableau d'évaluations** (assessments)

**Le tableau assessments est un tableau à l'intérieur d'un obket. c'est une structure de données imbriquées**.

# configurer vue router
pour naviter entre deux pages : / pour liste des cours ET /cours/1 pour avoir les détails du cours 1.

dans index.js: 

`createRouter()` crée le système de navigation.
`createWebHistory()` active les URL classiques.
`path` définit l'adresse de la page.
`:id` est un paramètre dynamique.

# connecter le routeur à l'application
dans main.js

# créer la page qui affiche la liste des cours
dans le dossier `src/views`, créer le fichier **HomeView.vue** :
c'est cette page qui va afficher tous les cours sous forme de cartes.

# créer la page de détail d'un cours.
quand un utilisateur clique sur un cours, il doit arriver sur une page qui affiche les informations correspondantes.
genre sur `http://localhost:5173/cours/1`

dans src/views on créer le fichier `CourseView.vue`

`useRoute()` : cette fonction permet de récupérer les informations de l'URL.
=> `const route = useRoute()`
`route.params.id` : permet de récupérer l'identifiant dynamique.
=> /cours/2 alors la valeur de `route.params.id` sera 2
`Number()` : convertit la chaine de caractères en nombre
=> `const courseId = Number(route.params.id)`
`find()` : recheche un cours dans le tableau
=> `courses.find( c => c.id === coursed)`
`computed()` : créer une valeur calculée qui dépend des odnnées utilisées.
`v-if / v-else` : permet d'afficher le détail si le cours exitte ou un message d'erreur.
`v-for` :  permet d'afficher automatiquement tt les évaluations du cours
