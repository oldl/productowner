---
title: "Spécifier pour des agents de code"
description: "Un agent exécute ce qui est écrit et comble les trous avec des suppositions. La qualité de la spécification redevient visible."
theme: delivery
date: 2026-12-10
avant: "La user story ouvre une conversation qui complète ce qui manque."
apres: "Ce qui n'est pas écrit risque d'être inventé par l'agent."
draft: true
---

La user story courte repose sur une équipe qui pose des questions. Un agent de code en pose parfois, mais il avance souvent avec une hypothèse plausible. Le résultat compile, passe pour correct et répond à une question voisine de la vôtre.

La conversation reste nécessaire. Sa conclusion doit maintenant être écrite quelque part.

## Ce qu'une spécification exploitable contient

1. **Le problème**, en deux phrases, avec la personne concernée.
2. **Le comportement attendu**, y compris les erreurs et les cas vides.
3. **Les exemples** : entrées et sorties réelles, anonymisées.
4. **Les limites** : ce qu'il ne faut pas modifier, ce qui est hors périmètre.
5. **La preuve** : le test ou la manipulation qui montre que c'est fait.

## Avant et après

Version pour une équipe habituée au domaine :

> En tant qu'assuré, je veux réinitialiser mon mot de passe pour retrouver l'accès à mon compte.

Version exploitable par un agent, et plus claire pour tout le monde :

```text
Un utilisateur qui a oublié son mot de passe demande un lien par e-mail.
- Le message affiché est identique, que l'adresse existe ou non.
- Le lien expire après 30 minutes et ne sert qu'une fois.
- Trois demandes maximum par heure et par adresse.
- Ne pas modifier le parcours de connexion existant.
Fait quand : les tests couvrent lien expiré, lien réutilisé, quatrième demande.
```

## Qui écrit quoi

Le Product Owner n'a pas à choisir les bibliothèques ni l'architecture. Il apporte le comportement, les règles métier et les exemples. L'équipe apporte les contraintes techniques et relit le code. Si ces dernières vivent dans un fichier d'instructions du dépôt, l'agent les applique à chaque tâche.

## Un indicateur simple

Comptez les allers-retours dus à une règle métier absente. S'ils sont fréquents, le problème se situe avant l'agent. Les critères d'acceptation les plus rentables sont ceux qui tranchent un cas limite.
