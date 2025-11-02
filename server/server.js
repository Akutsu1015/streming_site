const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const AnimeScraper = require('./scraper');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - Configuration CORS pour accepter localhost:3000, 3001, 3002
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true
}));
app.use(bodyParser.json());

// Chemin vers le fichier de stockage des favoris
const FAVORITES_FILE = path.join(__dirname, 'data', 'favorites.json');

// Initialiser le fichier de favoris s'il n'existe pas
const initFavoritesFile = () => {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  if (!fs.existsSync(FAVORITES_FILE)) {
    const initialData = {
      users: {
        default: {
          favoriteAnimes: [],
          favoriteEpisodes: [],
          watchLater: []
        }
      }
    };
    fs.writeFileSync(FAVORITES_FILE, JSON.stringify(initialData, null, 2));
  }
};

// Lire les favoris
const readFavorites = () => {
  try {
    const data = fs.readFileSync(FAVORITES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading favorites:', error);
    return { users: { default: { favoriteAnimes: [], favoriteEpisodes: [], watchLater: [] } } };
  }
};

// Écrire les favoris
const writeFavorites = (data) => {
  try {
    fs.writeFileSync(FAVORITES_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing favorites:', error);
    return false;
  }
};

// ==================== ROUTES API ====================

// GET - Récupérer tous les favoris d'un utilisateur
app.get('/api/favorites/:userId', (req, res) => {
  const { userId = 'default' } = req.params;
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    favorites.users[userId] = {
      favoriteAnimes: [],
      favoriteEpisodes: [],
      watchLater: []
    };
  }
  
  res.json(favorites.users[userId]);
});

// POST - Ajouter un anime aux favoris
app.post('/api/favorites/:userId/anime', (req, res) => {
  const { userId = 'default' } = req.params;
  const { animeId, title, slug, img, genre, year } = req.body;
  
  if (!animeId) {
    return res.status(400).json({ error: 'animeId is required' });
  }
  
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    favorites.users[userId] = {
      favoriteAnimes: [],
      favoriteEpisodes: [],
      watchLater: []
    };
  }
  
  // Vérifier si l'anime est déjà dans les favoris
  const exists = favorites.users[userId].favoriteAnimes.find(a => a.animeId === animeId);
  
  if (exists) {
    return res.status(409).json({ message: 'Anime already in favorites', anime: exists });
  }
  
  const newFavorite = {
    animeId,
    title,
    slug,
    img,
    genre,
    year,
    addedAt: new Date().toISOString()
  };
  
  favorites.users[userId].favoriteAnimes.push(newFavorite);
  
  if (writeFavorites(favorites)) {
    res.status(201).json({ message: 'Anime added to favorites', anime: newFavorite });
  } else {
    res.status(500).json({ error: 'Failed to save favorites' });
  }
});

// DELETE - Retirer un anime des favoris
app.delete('/api/favorites/:userId/anime/:animeId', (req, res) => {
  const { userId = 'default', animeId } = req.params;
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const initialLength = favorites.users[userId].favoriteAnimes.length;
  favorites.users[userId].favoriteAnimes = favorites.users[userId].favoriteAnimes.filter(
    a => a.animeId !== parseInt(animeId) && a.animeId !== animeId
  );
  
  if (favorites.users[userId].favoriteAnimes.length === initialLength) {
    return res.status(404).json({ error: 'Anime not found in favorites' });
  }
  
  if (writeFavorites(favorites)) {
    res.json({ message: 'Anime removed from favorites' });
  } else {
    res.status(500).json({ error: 'Failed to save favorites' });
  }
});

// POST - Ajouter un épisode aux favoris
app.post('/api/favorites/:userId/episode', (req, res) => {
  const { userId = 'default' } = req.params;
  const { episodeId, animeId, animeTitle, episodeNumber, episodeTitle, img } = req.body;
  
  if (!episodeId || !animeId) {
    return res.status(400).json({ error: 'episodeId and animeId are required' });
  }
  
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    favorites.users[userId] = {
      favoriteAnimes: [],
      favoriteEpisodes: [],
      watchLater: []
    };
  }
  
  // Vérifier si l'épisode est déjà dans les favoris
  const exists = favorites.users[userId].favoriteEpisodes.find(e => e.episodeId === episodeId);
  
  if (exists) {
    return res.status(409).json({ message: 'Episode already in favorites', episode: exists });
  }
  
  const newFavorite = {
    episodeId,
    animeId,
    animeTitle,
    episodeNumber,
    episodeTitle,
    img,
    addedAt: new Date().toISOString()
  };
  
  favorites.users[userId].favoriteEpisodes.push(newFavorite);
  
  if (writeFavorites(favorites)) {
    res.status(201).json({ message: 'Episode added to favorites', episode: newFavorite });
  } else {
    res.status(500).json({ error: 'Failed to save favorites' });
  }
});

// DELETE - Retirer un épisode des favoris
app.delete('/api/favorites/:userId/episode/:episodeId', (req, res) => {
  const { userId = 'default', episodeId } = req.params;
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const initialLength = favorites.users[userId].favoriteEpisodes.length;
  favorites.users[userId].favoriteEpisodes = favorites.users[userId].favoriteEpisodes.filter(
    e => e.episodeId !== parseInt(episodeId) && e.episodeId !== episodeId
  );
  
  if (favorites.users[userId].favoriteEpisodes.length === initialLength) {
    return res.status(404).json({ error: 'Episode not found in favorites' });
  }
  
  if (writeFavorites(favorites)) {
    res.json({ message: 'Episode removed from favorites' });
  } else {
    res.status(500).json({ error: 'Failed to save favorites' });
  }
});

// POST - Ajouter à "Regarder plus tard"
app.post('/api/favorites/:userId/watch-later', (req, res) => {
  const { userId = 'default' } = req.params;
  const { animeId, title, slug, img, genre, year } = req.body;
  
  if (!animeId) {
    return res.status(400).json({ error: 'animeId is required' });
  }
  
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    favorites.users[userId] = {
      favoriteAnimes: [],
      favoriteEpisodes: [],
      watchLater: []
    };
  }
  
  const exists = favorites.users[userId].watchLater.find(a => a.animeId === animeId);
  
  if (exists) {
    return res.status(409).json({ message: 'Anime already in watch later', anime: exists });
  }
  
  const newItem = {
    animeId,
    title,
    slug,
    img,
    genre,
    year,
    addedAt: new Date().toISOString()
  };
  
  favorites.users[userId].watchLater.push(newItem);
  
  if (writeFavorites(favorites)) {
    res.status(201).json({ message: 'Anime added to watch later', anime: newItem });
  } else {
    res.status(500).json({ error: 'Failed to save watch later' });
  }
});

// DELETE - Retirer de "Regarder plus tard"
app.delete('/api/favorites/:userId/watch-later/:animeId', (req, res) => {
  const { userId = 'default', animeId } = req.params;
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const initialLength = favorites.users[userId].watchLater.length;
  favorites.users[userId].watchLater = favorites.users[userId].watchLater.filter(
    a => a.animeId !== parseInt(animeId) && a.animeId !== animeId
  );
  
  if (favorites.users[userId].watchLater.length === initialLength) {
    return res.status(404).json({ error: 'Anime not found in watch later' });
  }
  
  if (writeFavorites(favorites)) {
    res.json({ message: 'Anime removed from watch later' });
  } else {
    res.status(500).json({ error: 'Failed to save watch later' });
  }
});

// GET - Vérifier si un anime est dans les favoris
app.get('/api/favorites/:userId/anime/:animeId/check', (req, res) => {
  const { userId = 'default', animeId } = req.params;
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    return res.json({ isFavorite: false, isWatchLater: false });
  }
  
  const isFavorite = favorites.users[userId].favoriteAnimes.some(
    a => a.animeId === parseInt(animeId) || a.animeId === animeId
  );
  
  const isWatchLater = favorites.users[userId].watchLater.some(
    a => a.animeId === parseInt(animeId) || a.animeId === animeId
  );
  
  res.json({ isFavorite, isWatchLater });
});

// GET - Vérifier si un épisode est dans les favoris
app.get('/api/favorites/:userId/episode/:episodeId/check', (req, res) => {
  const { userId = 'default', episodeId } = req.params;
  const favorites = readFavorites();
  
  if (!favorites.users[userId]) {
    return res.json({ isFavorite: false });
  }
  
  const isFavorite = favorites.users[userId].favoriteEpisodes.some(
    e => e.episodeId === parseInt(episodeId) || e.episodeId === episodeId
  );
  
  res.json({ isFavorite });
});

// Initialiser le scraper
const scraper = new AnimeScraper();

// Routes API pour le scraping
app.get('/api/animes/popular', async (req, res) => {
  try {
    console.log('📡 Scraping des animes populaires...');
    const animes = await scraper.scrapePopularAnimes();
    console.log(`✅ ${animes.length} animes récupérés`);
    res.json({ success: true, data: animes });
  } catch (error) {
    console.error('❌ Erreur scraping popular:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/animes/similar/:genre', async (req, res) => {
  try {
    const { genre } = req.params;
    console.log(`📡 Scraping des animes similaires (${genre})...`);
    const animes = await scraper.scrapeSimilarAnimes(genre);
    console.log(`✅ ${animes.length} animes similaires récupérés`);
    res.json({ success: true, data: animes });
  } catch (error) {
    console.error('❌ Erreur scraping similar:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/animes/details', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) {
      return res.status(400).json({ success: false, error: 'URL requise' });
    }
    
    console.log(`📡 Scraping des détails de l'anime...`);
    const details = await scraper.scrapeAnimeDetails(url);
    console.log('✅ Détails de l\'anime récupérés');
    res.json({ success: true, data: details });
  } catch (error) {
    console.error('❌ Erreur scraping details:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Initialiser et démarrer le serveur
initFavoritesFile();

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Favorites stored in: ${FAVORITES_FILE}`);
});
