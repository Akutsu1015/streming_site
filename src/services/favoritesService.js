import { toast } from 'react-toastify';

const API_URL = 'http://localhost:5000/api';
const DEFAULT_USER_ID = 'default';

class FavoritesService {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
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
    const cached = this.cache.get(cacheKey);
    return cached ? cached.data : null;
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
   * Invalider le cache pour un utilisateur spécifique
   */
  invalidateUserCache(userId = DEFAULT_USER_ID) {
    const keysToDelete = [];
    for (const key of this.cache.keys()) {
      if (key.includes(userId)) {
        keysToDelete.push(key);
      }
    }
    keysToDelete.forEach(key => this.cache.delete(key));
  }
  /**
   * Récupérer tous les favoris d'un utilisateur
   */
  async getFavorites(userId = DEFAULT_USER_ID) {
    const cacheKey = `favorites_${userId}`;
    
    // Vérifier si les données sont en cache et valides
    if (this.isCacheValid(cacheKey)) {
      const cachedData = this.getCachedData(cacheKey);
      if (cachedData) {
        console.log('📦 Données récupérées depuis le cache');
        return cachedData;
      }
    }
    
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch favorites');
      const data = await response.json();
      
      // Mettre les données en cache
      this.setCachedData(cacheKey, data);
      console.log('🌐 Données récupérées depuis le serveur et mises en cache');
      
      return data;
    } catch (error) {
      console.error('Error fetching favorites:', error);
      if (error.message === 'Failed to fetch') {
        toast.error('Erreur de réseau. Veuillez vérifier votre connexion internet.');
      } else {
        toast.error('Erreur lors de la récupération des favoris.');
      }
      return { favoriteAnimes: [], favoriteEpisodes: [], watchLater: [] };
    }
  }

  /**
   * Ajouter un anime aux favoris
   */
  async addAnimeToFavorites(animeData, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/anime`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(animeData)
      });
      const data = await response.json();
      if (response.status === 409) {
        return { success: true, alreadyExists: true, message: data.message };
      }
      if (!response.ok) throw new Error(data.error || 'Failed to add anime');
      
      // Invalider le cache après ajout
      this.invalidateUserCache(userId);
      
      return { success: true, data: data.anime };
    } catch (error) {
      console.error('Error adding anime to favorites:', error);
      toast.error('Erreur lors de l\'ajout de l\'anime aux favoris.');
      return { success: false, error: error.message };
    }
  }

  /**
   * Retirer un anime des favoris
   */
  async removeAnimeFromFavorites(animeId, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/anime/${animeId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to remove anime');
      }
      
      // Invalider le cache après suppression
      this.invalidateUserCache(userId);
      
      return { success: true };
    } catch (error) {
      console.error('Error removing anime from favorites:', error);
      toast.error('Erreur lors de la suppression de l\'anime des favoris.');
      return { success: false, error: error.message };
    }
  }

  /**
   * Ajouter un épisode aux favoris
   */
  async addEpisodeToFavorites(episodeData, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/episode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(episodeData)
      });
      const data = await response.json();
      if (response.status === 409) {
        return { success: true, alreadyExists: true, message: data.message };
      }
      if (!response.ok) throw new Error(data.error || 'Failed to add episode');
      
      // Invalider le cache après ajout
      this.invalidateUserCache(userId);
      
      return { success: true, data: data.episode };
    } catch (error) {
      console.error('Error adding episode to favorites:', error);
      toast.error('Erreur lors de l\'ajout de l\'épisode aux favoris.');
      return { success: false, error: error.message };
    }
  }

  /**
   * Retirer un épisode des favoris
   */
  async removeEpisodeFromFavorites(episodeId, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/episode/${episodeId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to remove episode');
      }
      
      // Invalider le cache après suppression
      this.invalidateUserCache(userId);
      
      return { success: true };
    } catch (error) {
      console.error('Error removing episode from favorites:', error);
      toast.error('Erreur lors de la suppression de l\'épisode des favoris.');
      return { success: false, error: error.message };
    }
  }

  /**
   * Ajouter un anime à "Regarder plus tard"
   */
  async addToWatchLater(animeData, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/watch-later`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(animeData)
      });
      const data = await response.json();
      if (response.status === 409) {
        return { success: true, alreadyExists: true, message: data.message };
      }
      if (!response.ok) throw new Error(data.error || 'Failed to add to watch later');
      
      // Invalider le cache après ajout
      this.invalidateUserCache(userId);
      
      return { success: true, data: data.anime };
    } catch (error) {
      console.error('Error adding to watch later:', error);
      toast.error('Erreur lors de l\'ajout à "Regarder plus tard".');
      return { success: false, error: error.message };
    }
  }

  /**
   * Retirer un anime de "Regarder plus tard"
   */
  async removeFromWatchLater(animeId, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/watch-later/${animeId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to remove from watch later');
      }
      
      // Invalider le cache après suppression
      this.invalidateUserCache(userId);
      
      return { success: true };
    } catch (error) {
      console.error('Error removing from watch later:', error);
      toast.error('Erreur lors de la suppression de "Regarder plus tard".');
      return { success: false, error: error.message };
    }
  }

  /**
   * Vérifier si un anime est dans les favoris
   */
  async checkAnimeFavoriteStatus(animeId, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/anime/${animeId}/check`);
      if (!response.ok) throw new Error('Failed to check favorite status');
      return await response.json();
    } catch (error) {
      console.error('Error checking anime favorite status:', error);
      if (error.message === 'Failed to fetch') {
        toast.error('Erreur de connexion au serveur. Veuillez réessayer.');
      } else {
        toast.error('Erreur lors de la vérification des favoris.');
      }
      return { isFavorite: false, isWatchLater: false };
    }
  }

  /**
   * Vérifier si un épisode est dans les favoris
   */
  async checkEpisodeFavoriteStatus(episodeId, userId = DEFAULT_USER_ID) {
    try {
      const response = await fetch(`${API_URL}/favorites/${userId}/episode/${episodeId}/check`);
      if (!response.ok) throw new Error('Failed to check episode favorite status');
      return await response.json();
    } catch (error) {
      console.error('Error checking episode favorite status:', error);
      if (error.message === 'Failed to fetch') {
        toast.error('Erreur de connexion au serveur. Veuillez réessayer.');
      } else {
        toast.error('Erreur lors de la vérification des favoris.');
      }
      return { isFavorite: false };
    }
  }

  /**
   * Toggle anime favorite (ajouter ou retirer)
   */
  async toggleAnimeFavorite(animeData, userId = DEFAULT_USER_ID) {
    const status = await this.checkAnimeFavoriteStatus(animeData.animeId, userId);
    if (status.isFavorite) {
      return await this.removeAnimeFromFavorites(animeData.animeId, userId);
    } else {
      return await this.addAnimeToFavorites(animeData, userId);
    }
  }

  /**
   * Toggle episode favorite (ajouter ou retirer)
   */
  async toggleEpisodeFavorite(episodeData, userId = DEFAULT_USER_ID) {
    const status = await this.checkEpisodeFavoriteStatus(episodeData.episodeId, userId);
    if (status.isFavorite) {
      return await this.removeEpisodeFromFavorites(episodeData.episodeId, userId);
    } else {
      return await this.addEpisodeToFavorites(episodeData, userId);
    }
  }

  /**
   * Toggle watch later (ajouter ou retirer)
   */
  async toggleWatchLater(animeData, userId = DEFAULT_USER_ID) {
    const status = await this.checkAnimeFavoriteStatus(animeData.animeId, userId);
    if (status.isWatchLater) {
      return await this.removeFromWatchLater(animeData.animeId, userId);
    } else {
      return await this.addToWatchLater(animeData, userId);
    }
  }
}

const favoritesServiceInstance = new FavoritesService();
export default favoritesServiceInstance;
