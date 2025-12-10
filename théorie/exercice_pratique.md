**Exercice**

- Créer une route post qui renverra un message en réponse au format json
- La route sera avec le chemin: ```/login```
- Cette route devrait prendre en paramètre un identifiant et un mot de passe :
```json
{
	"Identifiant": "string"
	"Password": "quelque chose"
}
```

- Créez un middleware qui vérifiera que :
L'identifiant est bien une chaine de caractère
L'identifiant est bien présent
Le mot de passe n'ai pas moins de 8 caractères ou plus de 30 caractères
Le mot de passe est bien une chaine de caractère
Le mot de passe est présent

- Pour cette route, pas de connexion à la base de donnée, juste un message qui est retourné au format json. Ca veut dire, gestion des erreurs en utilisant StatusCode du module http-status-codes

- Utilisateur connecté > Information sur le .env

- Il y aura un identifiant et un mot de passe qui fonctionneront, tout le reste ne fonctionnera. Par exemple, impossible d'envoyer un message de connexion réussi si on rentre ```superutilisateur``` alors que l'utilisateur accepté est ```admin```