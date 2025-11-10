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

---------------------------------------------------------------------------------------------------------

### Unit Tests

The project uses Jest to run unit tests. 
These tests help verify critical API functionalities, such as order and user management.

## Installation
If Jest is not yet installed, run:

npm install --save-dev jest
To run the tests:

npm test

## What is tested

OrderController

addTreeToOrderById: checks that the API correctly returns a 404 if the order does not exist.

getTreesForOrderById: checks that the API returns a 404 if the order does not exist.

UserController

deleteById: checks that deleting a non-existent user correctly returns a 404 error.

## Expected Results

If everything works correctly, you should see:

Test Suites: 2 passed, 2 total  
Tests:       3 passed, 3 total
