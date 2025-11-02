import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import favoritesService from "./services/favoritesService";

export default function FavoritesPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState({
    favoriteAnimes: [],
    favoriteEpisodes: [],
    watchLater: []
  });
  const [activeTab, setActiveTab] = useState("animes");
  const [loading, setLoading] = useState(true);
  const [removingStates, setRemovingStates] = useState({}); // État de chargement pour les suppressions

  const publicBase = process.env.PUBLIC_URL || "";

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    const data = await favoritesService.getFavorites();
    setFavorites(data);
    setLoading(false);
  };

  const handleRemoveAnime = async (animeId) => {
    setRemovingStates(prev => ({ ...prev, [animeId]: true }));
    const result = await favoritesService.removeAnimeFromFavorites(animeId);
    if (result.success) {
      loadFavorites();
    }
    setRemovingStates(prev => ({ ...prev, [animeId]: false }));
  };

  const handleRemoveEpisode = async (episodeId) => {
    setRemovingStates(prev => ({ ...prev, [episodeId]: true }));
    const result = await favoritesService.removeEpisodeFromFavorites(episodeId);
    if (result.success) {
      loadFavorites();
    }
    setRemovingStates(prev => ({ ...prev, [episodeId]: false }));
  };

  const handleRemoveWatchLater = async (animeId) => {
    setRemovingStates(prev => ({ ...prev, [animeId]: true }));
    const result = await favoritesService.removeFromWatchLater(animeId);
    if (result.success) {
      loadFavorites();
    }
    setRemovingStates(prev => ({ ...prev, [animeId]: false }));
  };

  const goToAnime = (slug) => {
    navigate(`/anime/${slug}`);
  };

  const goToEpisode = (slug, episodeNumber) => {
    navigate(`/anime/${slug}/episode/${episodeNumber}`);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        ::-webkit-scrollbar { display: none; }
        html, body { scrollbar-width: none; -ms-overflow-style: none; }

        .tab-btn {
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          background: rgba(255,255,255,0.05);
          border: 2px solid transparent;
        }
        .tab-btn:hover {
          background: rgba(255,255,255,0.1);
        }
        .tab-btn.active {
          background: #3b82f6;
          border-color: #3b82f6;
          box-shadow: 0 4px 16px rgba(59,130,246,0.3);
        }

        .fav-card {
          position: relative;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.9, 0.3, 1);
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255,255,255,0.03);
        }
        .fav-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 50px rgba(0,0,0,0.6);
        }
        .fav-card img {
          transition: transform 0.3s ease;
        }
        .fav-card:hover img {
          transform: scale(1.1);
        }

        .remove-btn {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(239,68,68,0.9);
          backdrop-filter: blur(10px);
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 2px solid #ef4444;
          opacity: 0;
          z-index: 10;
        }
        .fav-card:hover .remove-btn {
          opacity: 1;
        }
        .remove-btn:hover {
          background: rgba(220,38,38,1);
          transform: scale(1.1);
        }
        .remove-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        .remove-btn.loading {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
        }
      `}</style>

      <div className="pt-28 px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-red-400 to-pink-600 bg-clip-text text-transparent">
            ❤️ Mes Favoris
          </h1>
          <p className="text-gray-400 text-lg">Retrouvez toutes vos séries et épisodes préférés</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-12 justify-center flex-wrap">
          <button
            onClick={() => setActiveTab("animes")}
            className={`tab-btn ${activeTab === "animes" ? "active" : ""}`}
          >
            ❤️ Séries ({favorites.favoriteAnimes.length})
          </button>
          <button
            onClick={() => setActiveTab("episodes")}
            className={`tab-btn ${activeTab === "episodes" ? "active" : ""}`}
          >
            📺 Épisodes ({favorites.favoriteEpisodes.length})
          </button>
          <button
            onClick={() => setActiveTab("watchLater")}
            className={`tab-btn ${activeTab === "watchLater" ? "active" : ""}`}
          >
            🕒 À regarder ({favorites.watchLater.length})
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="empty-state">
            <div className="text-6xl mb-4">⏳</div>
            <p className="text-gray-400 text-xl">Chargement...</p>
          </div>
        ) : (
          <>
            {/* Animes favoris */}
            {activeTab === "animes" && (
              <>
                {favorites.favoriteAnimes.length === 0 ? (
                  <div className="empty-state">
                    <div className="text-6xl mb-4">💔</div>
                    <p className="text-gray-400 text-xl">Aucune série en favoris</p>
                    <p className="text-gray-500 mt-2">Ajoutez des séries depuis la page de recherche</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {favorites.favoriteAnimes.map((anime) => (
                      <div
                        key={anime.animeId}
                        onClick={() => goToAnime(anime.slug)}
                        className="fav-card"
                      >
                        <button
                          className="remove-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveAnime(anime.animeId);
                          }}
                          title="Retirer des favoris"
                          disabled={removingStates[anime.animeId]}
                        >
                          {removingStates[anime.animeId] ? (
                            <span className="loading">⏳</span>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </button>

                        <div className="relative overflow-hidden bg-gray-800">
                          <img
                            src={anime.img}
                            alt={anime.title}
                            className="w-full h-96 object-cover"
                            onError={(e) => { e.currentTarget.src = `${publicBase}/images/cover_placeholder.jpg`; }}
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-white mb-1 line-clamp-2">{anime.title}</h3>
                          <p className="text-gray-400 text-sm">{anime.genre} • {anime.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Épisodes favoris */}
            {activeTab === "episodes" && (
              <>
                {favorites.favoriteEpisodes.length === 0 ? (
                  <div className="empty-state">
                    <div className="text-6xl mb-4">📺</div>
                    <p className="text-gray-400 text-xl">Aucun épisode en favoris</p>
                    <p className="text-gray-500 mt-2">Ajoutez des épisodes depuis le lecteur vidéo</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {favorites.favoriteEpisodes.map((episode) => (
                      <div
                        key={episode.episodeId}
                        onClick={() => goToEpisode(episode.animeId, episode.episodeNumber)}
                        className="fav-card"
                      >
                        <button
                          className="remove-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveEpisode(episode.episodeId);
                          }}
                          title="Retirer des favoris"
                          disabled={removingStates[episode.episodeId]}
                        >
                          {removingStates[episode.episodeId] ? (
                            <span className="loading">⏳</span>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </button>

                        <div className="relative overflow-hidden bg-gray-800">
                          <img
                            src={episode.img}
                            alt={episode.episodeTitle}
                            className="w-full h-48 object-cover"
                            onError={(e) => { e.currentTarget.src = `${publicBase}/images/v1.jpg`; }}
                          />
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-blue-400 font-semibold mb-1">{episode.animeTitle}</p>
                          <h3 className="font-bold text-white mb-1">{episode.episodeTitle}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* À regarder plus tard */}
            {activeTab === "watchLater" && (
              <>
                {favorites.watchLater.length === 0 ? (
                  <div className="empty-state">
                    <div className="text-6xl mb-4">🕒</div>
                    <p className="text-gray-400 text-xl">Aucune série à regarder plus tard</p>
                    <p className="text-gray-500 mt-2">Ajoutez des séries depuis la page de recherche</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {favorites.watchLater.map((anime) => (
                      <div
                        key={anime.animeId}
                        onClick={() => goToAnime(anime.slug)}
                        className="fav-card"
                      >
                        <button
                          className="remove-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveWatchLater(anime.animeId);
                          }}
                          title="Retirer de la liste"
                          disabled={removingStates[anime.animeId]}
                        >
                          {removingStates[anime.animeId] ? (
                            <span className="loading">⏳</span>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </button>

                        <div className="relative overflow-hidden bg-gray-800">
                          <img
                            src={anime.img}
                            alt={anime.title}
                            className="w-full h-96 object-cover"
                            onError={(e) => { e.currentTarget.src = `${publicBase}/images/cover_placeholder.jpg`; }}
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-white mb-1 line-clamp-2">{anime.title}</h3>
                          <p className="text-gray-400 text-sm">{anime.genre} • {anime.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
