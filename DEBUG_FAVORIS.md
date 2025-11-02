# 🐛 Guide de Débogage des Favoris

## ✅ Modifications effectuées

1. ❤️ Emoji cœur seul (sans texte) dans :
   - Navbar (lien vers /favoris)
   - Bouton dans AnimeDetail.jsx

2. 📝 Logs de débogage ajoutés dans SearchPage.jsx

## 🔍 Comment déboguer

### Étape 1 : Ouvrir la Console du Navigateur
1. Va sur http://localhost:3001/recherche
2. Appuie sur **F12** (ou Ctrl+Shift+I)
3. Va dans l'onglet **Console**

### Étape 2 : Tester les favoris
1. Survole une vignette d'anime
2. Clique sur le bouton ❤️ (cœur)
3. Regarde dans la console, tu devrais voir :

```
🔄 Chargement des favoris...
✅ Favoris chargés: {favoriteAnimes: [], favoriteEpisodes: [], watchLater: []}
❤️ Clic sur favoris pour: VINLAND SAGA
📤 Envoi des données: {animeId: 1, title: "VINLAND SAGA", ...}
📥 Résultat: {success: true, data: {...}}
✅ Favoris ajouté
```

### Étape 3 : Vérifier les erreurs possibles

#### ❌ Erreur : "Failed to fetch"
**Cause :** Le backend n'est pas lancé

**Solution :**
```bash
npm run server
```

Vérifie que tu vois :
```
🚀 Server running on http://localhost:5000
```

#### ❌ Erreur : "CORS policy"
**Cause :** Le backend ne permet pas les requêtes depuis localhost:3001

**Solution :** Vérifie que `cors` est installé :
```bash
npm install cors
```

Puis relance le backend.

#### ❌ Erreur : "Cannot read property 'forEach' of undefined"
**Cause :** L'API ne retourne pas le bon format

**Solution :** Teste l'API directement dans le navigateur :
```
http://localhost:5000/api/favorites/default
```

Tu devrais voir :
```json
{
  "favoriteAnimes": [],
  "favoriteEpisodes": [],
  "watchLater": []
}
```

#### ❌ Aucun log dans la console
**Cause :** Le code ne s'exécute pas

**Solutions possibles :**
1. Recharge la page (Ctrl+R ou F5)
2. Vide le cache (Ctrl+Shift+R)
3. Vérifie qu'il n'y a pas d'erreur JavaScript qui bloque tout

### Étape 4 : Vérifier que les données sont sauvegardées

1. Ajoute un anime aux favoris
2. Ouvre le fichier : `server/data/favorites.json`
3. Tu devrais voir :

```json
{
  "users": {
    "default": {
      "favoriteAnimes": [
        {
          "animeId": 1,
          "title": "VINLAND SAGA",
          "slug": "vinland-saga",
          "img": "/images/v1.jpg",
          "genre": "Action",
          "year": 2019,
          "addedAt": "2025-10-29T21:46:00.000Z"
        }
      ],
      "favoriteEpisodes": [],
      "watchLater": []
    }
  }
}
```

### Étape 5 : Vérifier visuellement

Après avoir cliqué sur ❤️ :
- L'icône devrait se **remplir** (passer de vide à plein)
- La couleur devrait devenir **rouge**
- Au survol, le titre devrait changer de "Ajouter aux favoris" à "Retirer des favoris"

## 🎯 Checklist complète

- [ ] Backend lancé (port 5000)
- [ ] Frontend lancé (port 3001)
- [ ] Console ouverte (F12)
- [ ] Aucune erreur rouge dans la console
- [ ] Les logs apparaissent quand je clique
- [ ] Le fichier `favorites.json` se crée
- [ ] L'icône change visuellement
- [ ] La page /favoris affiche les animes ajoutés

## 📞 Si rien ne fonctionne

Envoie-moi une capture d'écran de :
1. La console du navigateur (F12 → Console)
2. Le terminal où tourne le backend
3. Le contenu du fichier `server/data/favorites.json`
