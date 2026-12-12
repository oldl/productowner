---
title: "Les evals, critères d'acceptation des fonctionnalités IA"
description: "Une fonctionnalité fondée sur un modèle ne répond pas toujours pareil. On l'accepte sur un taux de réussite mesuré, pas sur une démonstration."
theme: produits-ia
date: 2026-12-10
avant: "Un critère d'acceptation est vrai ou faux."
apres: "Il devient un seuil de réussite mesuré sur un jeu de cas."
draft: true
---

Un bouton fonctionne ou non. Un assistant qui répond à des questions peut réussir neuf fois et échouer la dixième, sur la même intention formulée autrement. Une démonstration réussie ne démontre donc presque rien.

Une *eval* est un jeu de cas, une règle de notation et un seuil. C'est le prolongement direct du critère d'acceptation, et le Product Owner est bien placé pour l'écrire.

## Construire le premier jeu de cas

Commencez petit, avec trente à cinquante cas tirés de la réalité :

- les demandes les plus fréquentes ;
- les formulations maladroites, les fautes, le mélange de langues ;
- les questions hors sujet, auxquelles la bonne réponse est un renvoi ;
- les cas où une erreur coûte cher ;
- les tentatives de contournement.

Chaque échec constaté en production s'ajoute au jeu.

## Définir « réussi »

| Type de critère | Exemple | Qui note |
| --- | --- | --- |
| Vérifiable par code | La réponse cite un document existant | Test automatique |
| Jugement métier | La réponse est exacte et complète | Expert du domaine |
| Jugement répétable | Le ton respecte la charte | Modèle juge, contrôlé par sondage |

Un modèle qui note un autre modèle se trompe aussi. Comparez régulièrement ses notes à celles d'une personne.

## Un seuil par niveau de gravité

Un taux global masque l'essentiel. Fixez des exigences séparées :

```text
Erreurs graves (information fausse sur un droit ou un montant) : aucune
Questions fréquentes correctement traitées : 90 % au minimum
Renvoi vers un humain quand la réponse est inconnue : 95 % au minimum
```

Ces chiffres sont des exemples. Les vôtres viennent du risque, et se négocient avec le métier **avant** de voir les résultats.

## Rejouer à chaque changement

Une consigne modifiée, un nouveau modèle ou une base documentaire mise à jour peuvent dégrader des cas qui passaient. Le jeu se rejoue à chaque changement, comme une suite de tests de non-régression.

## La conséquence sur le sprint

« Terminé » inclut désormais le jeu de cas, la mesure et la conduite à tenir en cas d'échec. Cela se planifie. Une fonctionnalité sans eval est une démonstration en production.
