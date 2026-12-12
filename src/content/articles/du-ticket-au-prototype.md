---
title: "Du ticket au prototype : discuter sur quelque chose qui s'exécute"
description: "Un Product Owner peut montrer un parcours cliquable avant le raffinement. Utile, à condition de dire clairement ce que le prototype ne prouve pas."
theme: delivery
date: 2026-12-10
avant: "On décrit un écran en texte et chacun imagine le sien."
apres: "On montre un prototype et on discute de comportements observables."
draft: true
---

Une description écrite laisse chacun construire sa propre image. Les écarts apparaissent en revue de sprint, quand le travail est fait. Les outils de génération d'interface et de code permettent désormais de produire un parcours cliquable en une séance.

## Ce que le prototype apporte

- Les parties prenantes réagissent à un comportement, pas à une phrase.
- Les états oubliés se voient : liste vide, erreur, attente, droits insuffisants.
- Un test utilisateur devient possible avant d'avoir mobilisé l'équipe.

## Ce qu'il ne prouve pas

Un prototype généré fonctionne sur des données inventées, pour un utilisateur idéal. Il ne dit rien de la performance, de la sécurité, de l'accessibilité, de l'intégration avec l'existant ni du coût d'exploitation.

Le danger classique est la phrase « c'est presque fini » prononcée par quelqu'un qui a vu la démo. Annoncez la règle avant de la montrer : **ce code sera jeté**. Si l'équipe décide d'en garder une partie, c'est sa décision, après relecture.

## Un format d'une page pour l'accompagner

| Rubrique | Question |
| --- | --- |
| Hypothèse | Que cherche-t-on à vérifier ? |
| Seuil | Quel résultat nous ferait continuer ? Écrit avant le test. |
| Hors champ | Qu'est-ce qui est simulé ? |
| Écart | Que reste-t-il à faire pour une version exploitable ? |

La dernière ligne est la plus utile dans une discussion de budget.

## La place de l'équipe

Arriver avec une solution dessinée peut fermer la conversation. Présentez le prototype comme une question : voici comment j'ai compris le besoin, qu'est-ce qui ne tient pas ? Les développeurs et les designers voient des contraintes que l'outil ignore, et souvent une solution plus simple.

## Pour commencer

Choisissez une demande ambiguë du prochain raffinement. Passez une heure à la prototyper avec des données fictives. Comparez le nombre de questions ouvertes avec une demande de taille équivalente restée en texte.
