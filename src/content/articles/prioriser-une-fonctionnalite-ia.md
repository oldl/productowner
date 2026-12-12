---
title: "Prioriser une fonctionnalité IA : coût par usage, erreur, réversibilité"
description: "Les méthodes de priorisation habituelles oublient trois questions qui décident du sort d'une fonctionnalité IA."
theme: produits-ia
date: 2026-12-10
avant: "On compare la valeur à l'effort de développement."
apres: "On ajoute le coût de chaque usage, le coût d'une erreur et la possibilité de revenir en arrière."
draft: true
---

Un score de type valeur sur effort suppose que l'essentiel du coût se paie à la construction. Une fonctionnalité qui appelle un modèle paie aussi à chaque utilisation, et son succès augmente la facture.

## Le coût par usage

Estimez avant de prioriser :

```text
Coût mensuel = utilisateurs actifs × usages par utilisateur
               × coût moyen d'un usage
```

Le coût d'un usage dépend du modèle, de la longueur des documents transmis et du nombre d'étapes. Mesurez-le sur un prototype avec des cas réels. Refaites le calcul avec un usage dix fois supérieur : le modèle économique tient-il ?

## Le coût d'une erreur

Demandez ce qui arrive quand la réponse est fausse et que personne ne le remarque.

| Niveau | Exemple | Conséquence sur la conception |
| --- | --- | --- |
| Gênant | Un titre suggéré maladroit | L'utilisateur corrige |
| Coûteux | Un mauvais routage d'une demande | Contrôle et correction faciles |
| Grave | Une information fausse sur un remboursement | Validation humaine ou abandon |

## La réversibilité

Une suggestion qu'on peut ignorer est réversible. Un e-mail envoyé, un dossier modifié ou un paiement déclenché ne le sont pas. Plus l'action est difficile à annuler, plus la confirmation humaine doit rester dans le parcours.

## La question préalable

Une règle, un meilleur formulaire ou une recherche corrigée résolvent parfois le problème pour une fraction du coût, avec un comportement prévisible. Écrivez cette alternative à côté de la proposition IA. Si personne ne peut dire pourquoi elle ne suffit pas, commencez par elle.

## Une fiche à joindre à l'item du backlog

- Problème et volume concerné
- Alternative sans IA, et ce qui lui manque
- Coût par usage mesuré, et projection à dix fois
- Pire erreur plausible et personne qui la rattrape
- Actions irréversibles et point de confirmation
- Seuil de qualité requis pour mettre en ligne

Six lignes. Elles évitent la plupart des débats menés sur la seule impression laissée par une démo.
