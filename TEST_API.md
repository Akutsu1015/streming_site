# 🧪 Test de l'API Favoris

## Vérifier que le backend fonctionne

Ouvre ton navigateur et va sur ces URLs pour tester l'API :

### 1. Récupérer les favoris (devrait retourner un JSON vide au début)
```
http://localhost:5000/api/favorites/default
```

**Résultat attendu :**
```json
{
  "favoriteAnimes": [],
  "favoriteEpisodes": [],
  "watchLater": []
}
```

### 2. Tester avec curl ou Postman

#### Ajouter un anime aux favoris
```bash
curl -X POST http://localhost:5000/api/favorites/default/anime \
  -H "Content-Type: application/json" \
  -d '{
    "animeId": 1,
    "title": "VINLAND SAGA",
    "slug": "vinland-saga",
    "img": "/images/v1.jpg",
    "genre": "Action",
    "year": 2019
  }'
```

#### Vérifier que l'anime a été ajouté
```
http://localhost:5000/api/favorites/default
```

## 🔍 Diagnostic si les favoris ne fonctionnent pas

### Problème 1 : CORS Error dans la console
**Symptôme :** `Access to fetch at 'http://localhost:5000/...' from origin 'http://localhost:3001' has been blocked by CORS policy`

**Solution :** Le backend doit être lancé. Vérifie que tu vois :
```
🚀 Server running on http://localhost:5000
```

### Problème 2 : Network Error
**Symptôme :** `Failed to fetch` ou `Network request failed`

**Solution :** 
1. Vérifie que le backend tourne sur le port 5000
2. Ouvre http://localhost:5000/api/favorites/default dans ton navigateur
3. Si ça ne charge pas, relance le backend : `npm run server`

### Problème 3 : Les favoris ne persistent pas
**Symptôme :** Les favoris disparaissent au rechargement

**Solution :** Vérifie que le fichier `server/data/favorites.json` existe et contient des données

## ✅ Checklist de vérification

- [ ] Le backend tourne sur http://localhost:5000
- [ ] Le frontend tourne sur http://localhost:3001
- [ ] http://localhost:5000/api/favorites/default retourne un JSON
- [ ] Le fichier `server/data/favorites.json` existe
- [ ] Pas d'erreur CORS dans la console du navigateur
- [ ] Les boutons ❤️ et 🕒 apparaissent au survol des vignettes
- [ ] Cliquer sur ❤️ remplit l'icône et la rend rouge

## 🎯 Test complet dans l'application

1. Va sur http://localhost:3001/recherche
2. Survole une vignette d'anime
3. Clique sur le bouton ❤️ (cœur)
4. L'icône devrait se remplir et devenir rouge
5. Va sur http://localhost:3001/favoris
6. Tu devrais voir l'anime que tu viens d'ajouter
7. Clique sur le X rouge pour le retirer
8. L'anime devrait disparaître de la liste
