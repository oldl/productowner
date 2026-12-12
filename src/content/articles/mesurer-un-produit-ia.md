---
title: "Mesurer un produit IA au-delà de l'adoption"
description: "Un assistant très utilisé peut ne rien résoudre. Quatre familles d'indicateurs à suivre ensemble."
theme: mesure
date: 2026-12-10
avant: "On suit l'adoption et l'usage de la fonctionnalité."
apres: "On vérifie que le problème est résolu, à quel niveau de qualité et à quel prix."
draft: true
---

Le nombre de conversations avec un assistant monte au lancement. Il peut aussi monter parce que les gens reformulent trois fois la même question. L'usage seul ne dit pas de quel cas il s'agit.

## Quatre familles d'indicateurs

| Famille | Question | Exemples |
| --- | --- | --- |
| Résultat | Le problème est-il résolu ? | Tâche terminée, pas de recontact dans les 7 jours |
| Qualité | La réponse est-elle bonne ? | Score des evals, corrections par l'utilisateur |
| Coût | À quel prix ? | Coût par tâche réussie, temps de relecture |
| Risque | Qu'est-ce qui dérape ? | Erreurs graves, plaintes, demandes d'un humain |

Le **coût par tâche réussie** est plus parlant que le coût par appel : il inclut les échecs et les nouvelles tentatives.

## Un indicateur principal et des garde-fous

Choisissez une mesure de résultat, puis ce qui ne doit pas se dégrader pour l'obtenir. Un exemple pour un assistant de support :

- Objectif : demandes résolues sans recontact.
- Garde-fous : satisfaction, erreurs graves, délai d'accès à un conseiller.

Sans garde-fou, on peut réduire les contacts en rendant le conseiller introuvable.

## Mesurer avant de lancer

La valeur d'une automatisation se juge contre la situation de départ. Relevez le taux d'échec, le délai et le coût actuels avant la mise en ligne. Après, il sera trop tard pour les reconstituer proprement.

## Le temps gagné, avec prudence

Un temps déclaré dans un sondage reste une impression. Mesurez le délai réel de bout en bout, relecture et correction comprises. Et demandez ce que le temps libéré a permis : sans réponse, le gain reste théorique.

## Instrumenter dès la story

Les événements nécessaires font partie de la définition de terminé : réponse affichée, acceptée, modifiée, rejetée, transfert à un humain. Prévoyez aussi le consentement et la durée de conservation, car les conversations contiennent souvent des données personnelles.
