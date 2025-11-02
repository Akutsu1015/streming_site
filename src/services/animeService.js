const API_URL = 'http://localhost:5000/api';

class AnimeService {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 10 * 60 * 1000; // 10 minutes pour le scraping
  }

  /**
   * Vérifier si le cache est valide
   */
  isCacheValid(cacheKey) {
    const cached = this.cache.get(cacheKey);
    if (!cached) return false;
    return Date.now() - cached.timestamp < this.cacheTimeout;
  }

  /**
   * Obtenir les données du cache
   */
  getCachedData(cacheKey) {
    return this.cache.get(cacheKey)?.data;
  }

  /**
   * Mettre en cache les données
   */
  setCachedData(cacheKey, data) {
    this.cache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
  }

  /**
   * Invalider le cache
   */
  invalidateCache(cacheKey) {
    this.cache.delete(cacheKey);
  }

  /**
   * Récupérer les animes populaires
   */
  async getPopularAnimes() {
    const cacheKey = 'popular_animes';
    
    if (this.isCacheValid(cacheKey)) {
      console.log('📦 Utilisation du cache pour les animes populaires');
      return this.getCachedData(cacheKey);
    }

    try {
      console.log('🌐 Récupération des animes populaires depuis l\'API...');
      const response = await fetch(`${API_URL}/animes/popular`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        this.setCachedData(cacheKey, result.data);
        console.log(`✅ ${result.data.length} animes populaires récupérés`);
        return result.data;
      } else {
        throw new Error(result.error || 'Erreur lors de la récupération');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la récupération des animes populaires:', error);
      // Retourner les données de secours
      return this.getFallbackAnimes();
    }
  }

  /**
   * Récupérer les animes similaires par genre
   */
  async getSimilarAnimes(genre = 'action') {
    const cacheKey = `similar_animes_${genre}`;
    
    if (this.isCacheValid(cacheKey)) {
      console.log(`📦 Utilisation du cache pour les animes similaires (${genre})`);
      return this.getCachedData(cacheKey);
    }

    try {
      console.log(`🌐 Récupération des animes similaires (${genre}) depuis l'API...`);
      const response = await fetch(`${API_URL}/animes/similar/${genre}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        this.setCachedData(cacheKey, result.data);
        console.log(`✅ ${result.data.length} animes similaires récupérés`);
        return result.data;
      } else {
        throw new Error(result.error || 'Erreur lors de la récupération');
      }
    } catch (error) {
      console.error(`❌ Erreur lors de la récupération des animes similaires (${genre}):`, error);
      // Retourner les données de secours
      return this.getFallbackSimilarAnimes();
    }
  }

  /**
   * Récupérer les détails d'un anime
   */
  async getAnimeDetails(url) {
    try {
      console.log('🌐 Récupération des détails de l\'anime depuis l\'API...');
      const response = await fetch(`${API_URL}/animes/details?url=${encodeURIComponent(url)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Détails de l\'anime récupérés');
        return result.data;
      } else {
        throw new Error(result.error || 'Erreur lors de la récupération');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la récupération des détails de l\'anime:', error);
      return null;
    }
  }

  /**
   * Données de secours pour les animes populaires
   */
  getFallbackAnimes() {
    return [
      {
        id: 1,
        title: "Attack on Titan",
        image: "https://cdn.myanimelist.net/images/anime/1141/108551.jpg",
        description: "L'humanité vit dans des villes fortifiées pour se protéger des Titans, des géants qui dévorent les humains.",
        rating: "9.0",
        episodes: "87 épisodes",
        genre: "Action",
        year: 2013,
        link: "/anime/attack-on-titan"
      },
      {
        id: 2,
        title: "Demon Slayer",
        image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
        description: "Tanjiro commence un voyage pour devenir un pourfendeur de démons après que sa famille soit massacrée.",
        rating: "8.7",
        episodes: "26 épisodes",
        genre: "Action",
        year: 2019,
        link: "/anime/demon-slayer"
      },
      {
        id: 3,
        title: "Jujutsu Kaisen",
        image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        description: "Yuji Itadori rejoint une école secrète de sorciers pour combattre les malédictions.",
        rating: "8.5",
        episodes: "24 épisodes",
        genre: "Action",
        year: 2020,
        link: "/anime/jujutsu-kaisen"
      },
      {
        id: 4,
        title: "Berserk",
        image: "https://cdn.myanimelist.net/images/anime/1384/119449.jpg",
        description: "Guts, un mercenaire maudit, cherche vengeance dans un monde médiéval sombre.",
        rating: "8.8",
        episodes: "25 épisodes",
        genre: "Action",
        year: 2016,
        link: "/anime/berserk"
      },
      {
        id: 5,
        title: "Kingdom",
        image: "https://cdn.myanimelist.net/images/anime/1566/120361.jpg",
        description: "L'histoire de guerriers dans la Chine ancienne pendant la période des Royaumes combattants.",
        rating: "8.4",
        episodes: "78 épisodes",
        genre: "Action",
        year: 2012,
        link: "/anime/kingdom"
      },
      {
        id: 6,
        title: "Golden Kamuy",
        image: "https://cdn.myanimelist.net/images/anime/1465/120361.jpg",
        description: "Une quête trépidante pour un trésor caché dans les terres froides de Hokkaido.",
        rating: "8.3",
        episodes: "50 épisodes",
        genre: "Action",
        year: 2018,
        link: "/anime/golden-kamuy"
      }
    ];
  }

  /**
   * Données de secours pour les animes similaires
   */
  getFallbackSimilarAnimes() {
    return [
      { id: 1, title: "Attack on Titan", image: "https://cdn.myanimelist.net/images/anime/1141/108551.jpg", rating: "9.0", episodes: "87 épisodes" },
      { id: 2, title: "Demon Slayer", image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", rating: "8.7", episodes: "26 épisodes" },
      { id: 3, title: "Jujutsu Kaisen", image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg", rating: "8.5", episodes: "24 épisodes" },
      { id: 4, title: "Berserk", image: "https://cdn.myanimelist.net/images/anime/1384/119449.jpg", rating: "8.8", episodes: "25 épisodes" },
      { id: 5, title: "Kingdom", image: "https://cdn.myanimelist.net/images/anime/1566/120361.jpg", rating: "8.4", episodes: "78 épisodes" },
      { id: 6, title: "Golden Kamuy", image: "https://cdn.myanimelist.net/images/anime/1465/120361.jpg", rating: "8.3", episodes: "50 épisodes" }
    ];
  }
}

export default new AnimeService();
