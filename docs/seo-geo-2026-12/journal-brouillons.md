# Journal — trois articles en brouillon (à valider avant intégration)

Règles suivies : aucun chiffre inventé, aucune promesse de position, aucun nom d'ancien employeur, ton « vous », phrases courtes.
Chaque article répond à une question réellement tapée dans Google, renvoie vers une offre, et se termine par un appel discret.
Une fois validés, ils iront sous `/journal/` (une page liste + une page par article, JSON-LD `Article` avec auteur `#person`).

---

## 1. Refaire son site sans perdre son référencement : le plan de redirection

- **URL** : `/journal/refonte-site-plan-de-redirection/`
- **Title** : `Refonte de site : garder son référencement avec un plan de redirection`
- **Description** : `Avant de refaire un site, listez les adresses qui comptent et redirigez chacune vers sa nouvelle page. La méthode, étape par étape, et les erreurs à éviter.`
- **Lien vers** : /refonte-site-web/

**Chapô.** Une refonte peut faire perdre en quelques jours des positions gagnées en plusieurs années. La cause est presque toujours la même : des adresses qui changent sans que Google sache où sont passées les pages. Le plan de redirection évite cela.

### Pourquoi une refonte fait chuter un site
Google connaît votre site par ses adresses. Quand `/nos-services/plomberie` devient `/plomberie`, l'ancienne adresse renvoie une erreur 404 : Google la retire de ses résultats et la nouvelle repart de zéro. Les liens que d'autres sites faisaient vers vous pointent dans le vide.

### Étape 1 : faire l'inventaire avant de toucher à quoi que ce soit
Listez toutes les adresses de l'ancien site : le plan du site (sitemap), les pages qui reçoivent des visites (Search Console, rapport « Pages »), celles qui reçoivent des liens d'autres sites. Gardez ce fichier : c'est la base de tout le reste.

### Étape 2 : associer chaque ancienne adresse à sa nouvelle page
Une ligne par adresse : l'ancienne, la nouvelle. La nouvelle page doit traiter du même sujet. Rediriger toutes les anciennes pages vers l'accueil revient, pour Google, à les supprimer.

### Étape 3 : mettre en place des redirections permanentes (301)
La redirection 301 dit à Google « cette page a déménagé, définitivement ». Elle se règle chez l'hébergeur, dans le CMS ou dans un fichier de configuration, selon l'outil.

### Étape 4 : vérifier après la mise en ligne
Testez chaque ancienne adresse. Envoyez le nouveau plan du site dans Search Console et surveillez le rapport « Pages » les semaines suivantes : les erreurs 404 signalent une redirection oubliée.

### Les erreurs fréquentes
- Changer de nom de domaine et de structure en même temps, sans plan.
- Oublier les images et les PDF qui recevaient des visites.
- Chaîner les redirections (A vers B vers C) au lieu d'aller directement au but.
- Supprimer des pages qui se positionnaient bien parce qu'elles « ne servent plus ».

**Encadré.** Dans mes refontes, le plan de redirection fait partie du devis : il est préparé avant la mise en ligne et vérifié après. → *Voir la refonte de site*

---

## 2. WordPress, Webflow ou sur mesure : quel outil pour votre site ?

- **URL** : `/journal/wordpress-webflow-ou-sur-mesure/`
- **Title** : `WordPress, Webflow ou site sur mesure : comment choisir ?`
- **Description** : `Trois façons de construire un site, trois façons de le faire vivre ensuite. Les questions à se poser pour choisir l'outil qui correspond à votre activité et à votre autonomie.`
- **Lien vers** : /creation-site-web/

**Chapô.** Il n'y a pas de meilleur outil dans l'absolu. Il y a celui qui correspond à ce que votre site doit faire, à ce que vous voulez modifier vous-même et à votre budget dans la durée.

### Les trois questions à se poser d'abord
1. **Qui mettra le site à jour, et à quelle fréquence ?** Vous, chaque semaine ? Un prestataire, deux fois par an ?
2. **Que doit faire le site ?** Présenter une activité, publier des actualités, prendre des rendez-vous, vendre ?
3. **Quels coûts acceptez-vous chaque année ?** Hébergement, licences, extensions, maintenance.

### WordPress
Le plus répandu. Beaucoup d'extensions, beaucoup de prestataires capables de reprendre le site. En contrepartie : des mises à jour régulières à faire (cœur, thème, extensions) pour rester sûr et rapide. Adapté à un site qui publie souvent et qui doit pouvoir changer de prestataire facilement.

### Webflow
Un outil hébergé, très précis pour la mise en page. Vous modifiez vos textes et vos images dans l'éditeur sans risque d'abîmer le design. Pas de mises à jour techniques à gérer, mais un abonnement annuel et une dépendance à la plateforme.

### Code sur mesure
Un site construit pour vous seul : très rapide, sans extension à mettre à jour, et sans abonnement d'éditeur. En contrepartie : chaque modification de structure passe par un développeur. Adapté à un site qui change peu, ou qui demande une fonction que les outils ne savent pas faire.

### Et le no-code ?
Pour un besoin simple et un budget serré, un outil no-code bien choisi suffit souvent. L'essentiel est de savoir, dès le départ, ce qu'il permettra et ce qu'il ne permettra pas.

**Encadré.** Je travaille avec ces trois approches et je vous explique le choix dans le devis, avec les coûts annuels indiqués à part. → *Voir la création de site*

---

## 3. Site internet et fiche Google : se faire trouver dans le Mantois

- **URL** : `/journal/site-et-fiche-google-mantois/`
- **Title** : `Site internet et fiche Google : se faire trouver à Mantes-la-Jolie`
- **Description** : `Pour une entreprise du Mantois, le site et la fiche d'établissement Google travaillent ensemble. Ce qu'il faut accorder entre les deux pour que Google situe votre activité.`
- **Lien vers** : /creation-site-internet-mantes-la-jolie/

**Chapô.** Quand on cherche « plombier Limay » ou « fleuriste Mantes-la-Jolie », Google affiche d'abord une carte avec quelques fiches d'établissement, puis les sites. Pour une entreprise locale, la fiche et le site ne sont pas deux sujets séparés : ils se renforcent, ou se contredisent.

### Ce que Google regarde pour une recherche locale
Google l'explique lui-même : la pertinence (votre activité répond-elle à la recherche ?), la distance (êtes-vous près de la personne ou de la ville citée ?) et la notoriété (avis, liens, présence en ligne). Votre site nourrit la pertinence et la notoriété ; votre fiche porte la distance.

### Accorder le site et la fiche
- **Le même nom, la même adresse, le même téléphone**, écrits de la même façon partout : site, fiche, annuaires.
- **Les mêmes services**, avec les mêmes mots : si votre fiche dit « rénovation de salle de bains », votre site doit avoir une page qui en parle.
- **La même zone** : les communes que vous desservez, citées sur le site et renseignées dans la fiche.
- **Le lien de la fiche vers la bonne page du site**, pas toujours vers l'accueil.

### Les avis
Demandez-les simplement, après une prestation réussie, avec le lien direct vers votre fiche. Répondez à chacun, y compris aux critiques, calmement. Vous pouvez en citer sur votre site, en indiquant qu'ils viennent de Google.

### Ce qu'il vaut mieux éviter
- Créer une page par commune avec le même texte : Google la considère comme du contenu dupliqué.
- Ajouter des mots-clés dans le nom de la fiche : c'est contraire aux règles de Google et peut entraîner une suspension.
- Une adresse différente entre le site et la fiche.

**Encadré.** Basé à Guitrancourt, entre Mantes-la-Jolie et Limay, je conçois des sites pour les entreprises du Mantois et je peux m'occuper de votre fiche Google en option. → *Voir la création de site à Mantes-la-Jolie*

---

## À valider
1. Les trois sujets et leur angle te conviennent-ils ?
2. Une date de publication et l'auteur « Antoine Bruneau » sous chaque article : d'accord ?
3. Le nom de la rubrique : « Journal » (comme Le Cuistologue) ou « Conseils » ?
