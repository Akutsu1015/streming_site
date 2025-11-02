# 🎬 Système de Gestion des Favoris

## 📋 Fonctionnalités

### ✅ Backend API (Express)
- **Ajouter/Retirer des animes aux favoris**
- **Ajouter/Retirer des épisodes aux favoris**
- **Ajouter/Retirer des animes à "Regarder plus tard"**
- **Vérifier le statut des favoris**
- Stockage persistant dans un fichier JSON

### ✅ Frontend (React)
- Boutons interactifs sur les vignettes d'anime
- Indicateur visuel pour les favoris actifs (icône remplie + couleur rouge)
- Service API centralisé pour toutes les opérations

## 🚀 Installation

### 1. Installer les dépendances
```bash
npm install
```

Cela installera automatiquement :
- `cors` - Pour permettre les requêtes cross-origin
- `concurrently` - Pour lancer frontend et backend simultanément

### 2. Lancer le projet

#### Option A : Lancer frontend et backend ensemble (recommandé)
```bash
npm run dev
```

#### Option B : Lancer séparément

**Terminal 1 - Backend :**
```bash
npm run server
```
Le serveur backend démarre sur `http://localhost:5000`

**Terminal 2 - Frontend :**
```bash
npm start
```
Le frontend démarre sur `http://localhost:3001`

## 📁 Structure des fichiers

```
Streaming/
├── server/
│   ├── server.js           # Serveur Express avec API REST
│   └── data/
│       └── favorites.json  # Stockage des favoris (créé automatiquement)
├── src/
│   ├── services/
│   │   └── favoritesService.js  # Service frontend pour l'API
│   ├── SearchPage.jsx      # Page de recherche avec favoris intégrés
│   ├── AnimeDetail.jsx     # Page de détail d'anime
│   └── EpisodePlayer.jsx   # Lecteur d'épisode
└── package.json
```

## 🔌 API Endpoints

### Animes

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/favorites/:userId` | Récupérer tous les favoris |
| POST | `/api/favorites/:userId/anime` | Ajouter un anime aux favoris |
| DELETE | `/api/favorites/:userId/anime/:animeId` | Retirer un anime des favoris |
| GET | `/api/favorites/:userId/anime/:animeId/check` | Vérifier le statut |

### Épisodes

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/favorites/:userId/episode` | Ajouter un épisode aux favoris |
| DELETE | `/api/favorites/:userId/episode/:episodeId` | Retirer un épisode |
| GET | `/api/favorites/:userId/episode/:episodeId/check` | Vérifier le statut |

### Regarder plus tard

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/favorites/:userId/watch-later` | Ajouter à regarder plus tard |
| DELETE | `/api/favorites/:userId/watch-later/:animeId` | Retirer |

## 💡 Utilisation dans le code

### Ajouter un anime aux favoris
```javascript
import favoritesService from './services/favoritesService';

const animeData = {
  animeId: 1,
  title: "VINLAND SAGA",
  slug: "vinland-saga",
  img: "/images/v1.jpg",
  genre: "Action",
  year: 2019
};

const result = await favoritesService.addAnimeToFavorites(animeData);
```

### Toggle favoris (ajouter ou retirer automatiquement)
```javascript
const result = await favoritesService.toggleAnimeFavorite(animeData);
```

### Ajouter un épisode aux favoris
```javascript
const episodeData = {
  episodeId: "vinland-saga-ep1",
  animeId: 1,
  animeTitle: "VINLAND SAGA",
  episodeNumber: 1,
  episodeTitle: "Épisode 1",
  img: "/images/v1.jpg"
};

const result = await favoritesService.addEpisodeToFavorites(episodeData);
```

## 🎨 Indicateurs visuels

- **Icône vide** = Non ajouté aux favoris
- **Icône remplie + rouge** = Ajouté aux favoris
- **Hover bleu** = Survol du bouton

## 📝 TODO - Prochaines étapes

1. ✅ Intégrer les favoris dans `AnimeDetail.jsx`
2. ✅ Intégrer les favoris d'épisodes dans `EpisodePlayer.jsx`
3. ⏳ Créer une page dédiée pour afficher tous les favoris
4. ⏳ Ajouter un système d'authentification utilisateur
5. ⏳ Migrer vers une vraie base de données (MongoDB, PostgreSQL)

## 🐛 Dépannage

### Le backend ne démarre pas
- Vérifiez que le port 5000 n'est pas déjà utilisé
- Vérifiez que `cors` est installé : `npm install cors`

### Les favoris ne se sauvegardent pas
- Vérifiez que le dossier `server/data/` existe
- Vérifiez les permissions d'écriture

### Erreur CORS
- Assurez-vous que le backend est lancé
- Vérifiez que `cors` est bien configuré dans `server.js`
