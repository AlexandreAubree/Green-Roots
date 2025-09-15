### Tests unitaires

Le projet utilise Jest pour exécuter les tests unitaires.
Ces tests permettent de vérifier certaines fonctionnalités critiques de l’API, comme la gestion des commandes et des utilisateurs.

## Installation

Si Jest n’est pas encore installé, exécuter :

npm install --save-dev jest

Lancer les tests
npm test

## Ce qui est testé

OrderController

addTreeToOrderById : vérifie que l’API retourne bien un 404 si la commande n’existe pas.

getTreesForOrderById : vérifie que l’API retourne un 404 si la commande n’existe pas.

UserController

deleteById : vérifie que la suppression d’un utilisateur inexistant renvoie bien une erreur 404.

# Résultats attendus

Si tout fonctionne correctement, vous devriez voir :

Test Suites: 2 passed, 2 total
Tests:       3 passed, 3 total