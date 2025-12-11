# E03 FAQ

**1. ```PATCH``` est-il plus optimisé que ```PUT```?**

*Non*

**2. Comment s'assurer que l'utilisateur envoi bien des propriétés unique quand c'est le cas en bdd ?**

*Le mieux serait de laisser la bdd renvoyer une erreur puis de la traiter ensuite avec l'API*

**3. Quel est le mieux entre ```401 Unauthorized``` ou ``` 403 Forbidden``` pour une connexion échouée pour faute d'identifiants erroné ?**

```401 Unauthorized```

**4. Est-il possible de n'ajouter qu'une seule propriété a joi au lieu de mettre ```min``` et ```max``` ?**
Oui, il s'agit de ```length```