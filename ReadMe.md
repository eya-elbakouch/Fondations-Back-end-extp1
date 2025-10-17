# compte rendu de tp1
### Travail realisé 

Dans ce TP, j’ai commencé par créer un nouveau projet Node.js nommé firstprojectnd.
 Après avoir initialisé le projet avec npm init -y, j’ai installé les dépendances nécessaires (express pour le serveur, nodemon pour le développement).
 J’ai ensuite créé un fichier index.js dans lequel j’ai mis en place un serveur Express avec plusieurs routes : une route d’accueil (/), une route de test (/api/test), une route GET pour ajouter un article (/api/articles), une route "à propos" (/about), une route d’utilisateurs fictifs (/api/users) et une route contact en POST (/contact).
 J’ai utilisé le middleware express.json() pour gérer les données JSON envoyées dans les requêtes POST. Enfin, j’ai testé toutes les routes à l’aide de l’extension Thunder Client dans VS Code, ce qui m’a permis de valider le bon fonctionnement de l’API.

 ### Travail pratique 
 Dans cet exercice, nous avons étendu le serveur Node.js à l’aide du framework Express afin d’ajouter plusieurs routes permettant de gérer différentes requêtes HTTP. 
Nous avons créé une route GET /about pour afficher des informations sur le serveur, une route GET /api/users qui renvoie un tableau JSON d’utilisateurs factices, et une route POST /contact permettant de recevoir un message et un email envoyés au format JSON.
 Les tests ont été effectués à l’aide de l’extension Thunder Client dans Visual Studio Code, afin de vérifier le bon fonctionnement des routes et des réponses du serveur. 
Cet exercice m’a permis de renforcer ma compréhension du routage et de la manipulation de données JSON avec Express.
Voici des captures d’écran de les résultats de cet exercice  :

![Texte alternatif](/screenshots/server.js.png)

![Texte alternatif](/screenshots/package.json.png)

![Texte alternatif](/screenshots/terminal.png)

![Texte alternatif](/screenshots/thunderclientgetabout.png)
**c'est la methode GET/about**

![Texte alternatif](/screenshots/thunderclientgetapi.png)
**c'est la methode GET/api/users**

![Texte alternatif](/screenshots/thunderclientpost.png)
**c'est la methode POST/contact**



