# 03 · Checklist du modèle de devis

Aucun modèle de devis n'existe dans le projet. Cette checklist sert à en créer un, aligné sur les CGV en vigueur dans `src/pages/cgv.astro` (révision du 23 décembre 2026) et les contenus ([01-contenus.md](01-contenus.md)).

- **S** : à inclure systématiquement.
- **M** : selon la mission (site, conception UX/UI, audit, renfort).

## 1. En-tête et identification

| | Mention |
| --- | --- |
| S | Identité du prestataire : nom, « entrepreneur individuel », adresse, SIREN et SIRET, contact |
| S | Mention fiscale de franchise en base : « TVA non applicable, article 293 B du CGI », référence à vérifier au moment de l'émission |
| S | Identité du client : raison sociale ou nom, adresse, interlocuteur, SIREN s'il existe |
| S | Numéro et date du devis, durée de validité : 30 jours calendaires sauf indication contraire |
| S | Renvoi aux CGV jointes, avec leur version, et mention « Le devis accepté et les CGV forment le contrat » |
| M | Information sur le droit de rétractation et formulaire joints si l'article 16 des CGV s'applique : contrat conclu hors établissement avec un professionnel d'au plus 5 salariés, hors de son activité principale |
| M | Signature hors établissement : ni encaissement de l'acompte ni démarrage pendant 7 jours ; acompte et démarrage au huitième jour au plus tôt (CGV art. 16.3) |
| S | Pas de devis à un particulier : les CGV réservent les prestations aux clients professionnels, associatifs ou institutionnels (art. 1), tant qu'aucun médiateur de la consommation n'est désigné |

## 2. Périmètre

| | Mention |
| --- | --- |
| S | Description de la prestation et de son objectif |
| S | Inclus : pages, écrans, parcours, fonctionnalités, nombre d'éléments |
| S | **Exclusions explicites** (par exemple rédaction, photos, traductions, maintenance, contenus du client, conformité légale de son site) |
| M | Refonte : niveau d'intervention retenu (corrections ciblées, refonte partielle, refonte complète) |
| M | Refonte : plan de redirection, avec son étendue |
| M | Refonte : sauvegarde du site existant, réalisée ou vérifiée, avec ses limites et responsabilités (CGV art. 12) |
| M | Migration, hébergement, nom de domaine, DNS, messagerie, base de données : périmètre de l'intervention, prérequis à la charge du client, date de bascule et interruption prévisible (CGV art. 12) |
| M | Référencement, visibilité dans les moteurs de réponse, performance : actions prévues, sans engagement de résultat (CGV art. 15) |
| M | Accessibilité : référentiel et niveau visés (RGAA ou WCAG), seulement s'ils sont prévus (CGV art. 15) |
| M | Identité visuelle, logo ou direction artistique, s'ils sont ajoutés au projet web |
| M | Audit : périmètre examiné (pages, parcours, nombre d'écrans), référentiels (bonnes pratiques ergonomiques, WCAG comme référentiel de travail), rappel « revue experte, ni test utilisateur ni audit de conformité » |

## 3. Livrables et formats

| | Mention |
| --- | --- |
| S | Liste des livrables par étape (plan du site, maquettes, site, rapport…) |
| S | Formats remis : par exemple Figma, PDF, SVG, PNG, code source |
| S | Fichiers sources inclus (Figma pour l'UX/UI, code spécifique pour les sites développés) et sources non remises |
| M | Audit : forme du rapport et modalités de la restitution (visio, durée) |

## 4. Étapes, retours et validations

| | Mention |
| --- | --- |
| S | Étapes de validation : par exemple plan du site, maquettes, réalisation |
| S | **Deux séries de retours par étape**, sauf adaptation au devis ; définition d'une série (remarques regroupées) |
| S | Les corrections d'erreurs imputables au prestataire ne comptent pas comme série |
| S | Délai de réponse du client : 10 jours ouvrés. Sans réponse, le calendrier est suspendu et une relance écrite est envoyée ; pas de validation tacite |
| S | Au-delà des retours prévus ou en cas de changement de périmètre : devis complémentaire ou avenant |

## 5. Calendrier

| | Mention |
| --- | --- |
| S | Calendrier indicatif, qui court à compter du démarrage (acceptation du devis et encaissement de l'acompte) ; date ferme seulement si le devis la qualifie ainsi |
| S | Dépendances : remise des contenus et des accès par le client |

## 6. Prix et paiement

| | Mention |
| --- | --- |
| S | Prix par poste et total, en euros, sans TVA |
| S | **Projet standard** : 40 % d'acompte à la commande, 60 % à la réception du livrable, avant sa mise en production définitive |
| M | **Projet long** : 40 % à la commande, 30 % à la validation des maquettes, 30 % à la réception du livrable, avant sa mise en production définitive |
| S | Paiement à réception de facture. « Escompte pour paiement anticipé : néant » |
| S | Client professionnel : pénalités de retard au taux BCE majoré de 10 points, et indemnité forfaitaire de 40 € pour frais de recouvrement |
| M | Client non professionnel (association hors activité professionnelle, par exemple) : intérêt au taux légal après mise en demeure, sans indemnité de 40 € |
| M | Déduction de l'audit : « Déduction de 50 % du montant HT de l'audit n°… restitué le … ». Applicable seulement si ce devis est commandé dans les 3 mois suivant la restitution. |
| S | Les sommes versées à la commande et aux étapes intermédiaires sont des **acomptes** |

## 7. Livraison, réception et après-livraison

| | Mention |
| --- | --- |
| S | Déroulé selon la prestation (CGV art. 9) : présentation sur un environnement de prévisualisation, recette, réception, facture du solde, puis mise en production et remise des fichiers, des sources et des accès après paiement. Audit : livraison à la remise du rapport |
| M | Mise en production anticipée, avant paiement du solde : seulement par accord écrit |
| S | Réception : 10 jours ouvrés pour signaler les anomalies, puis rappel écrit ; sans réponse dans les 5 jours ouvrés qui suivent, la réception est constatée |
| M | **Prise en main** : incluse si le client administre lui-même son site ; forme précise (séance en visio, durée, guide) ; formation approfondie et documentation détaillée seulement si elles sont prévues |
| S | Corrections : 30 jours calendaires après la réception, ou après la mise en production si elle est plus tardive, pour signaler les anomalies imputables à la prestation, corrigées sans frais |
| M | Maintenance : « non incluse », ou renvoi au contrat de maintenance distinct (prestations, périodicité, prix) |

## 8. Services tiers et comptes

| | Mention |
| --- | --- |
| S | Liste des services tiers (domaine, hébergement, CMS, extensions, polices, licences) et leur coût estimé à la charge du client, indiqué à part |
| S | Comptes ouverts au nom du client lorsque c'est possible, avec paiement direct par le client |
| M | Exceptions techniques, transferts de comptes, refacturations ponctuelles |
| S | Accès remis à la mise en production, après paiement du solde |

## 9. Droits et confidentialité

| | Mention |
| --- | --- |
| S | Cession à titre exclusif des droits de reproduction, représentation et adaptation sur les créations finales retenues et livrées, droits sur le code spécifique compris. Destination : activité et communication du client, maintenance par le prestataire de son choix ; territoire : monde ; durée : durée légale ; prix inclus au forfait ; effet au paiement intégral |
| M | Précisions selon les livrables : logo (dépôt de marque éventuel par le client), code logiciel, supports imprimés |
| S | Éléments conservés par le prestataire (savoir-faire, outils, composants génériques) : droit d'utilisation non exclusif pour ceux qui sont intégrés aux livrables. Non cédés : propositions non retenues, explorations. Éléments tiers : selon leur propre licence |
| S | Droit de présentation des réalisations publiques dans le portfolio, sauf opposition ; projets non publics seulement avec autorisation écrite |
| M | Accord de confidentialité, si la mission le nécessite |
| M | Accord de sous-traitance (article 28 du RGPD), si la mission implique un traitement de données personnelles pour le client |

## 10. Missions de renfort UX/UI (contrat de mission ou devis dédié)

| | Mention |
| --- | --- |
| S | Rôle : **designer UX/UI**, pas de développement front-end |
| S | Objet et périmètre de la mission, interlocuteur côté client, outils utilisés |
| S | Tarif journalier ou à la demi-journée |
| S | Facturation mensuelle du temps réellement effectué, avec un relevé des jours ou demi-journées |
| S | Modalités définies ensemble (durée, rythme indicatif s'il y en a un, lieu, à distance ou sur site), sans engagement de disponibilité non convenu |
| S | Livrables et formats (Figma, spécifications) et droits sur ceux-ci |
| M | Accord de confidentialité, accord de sous-traitance des données |
| S | Fin de mission : préavis et décompte du temps effectué |

## 11. Acceptation

| | Mention |
| --- | --- |
| S | Mention « Bon pour accord », date, signature, ou modalité d'acceptation par e-mail |
| S | Mention « J'ai pris connaissance des CGV jointes et je les accepte » |
| M | Demande expresse d'exécution avant la fin du délai de rétractation, si l'article 16 s'applique |
