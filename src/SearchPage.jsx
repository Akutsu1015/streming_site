import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import favoritesService from "./services/favoritesService";

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [favoriteStatus, setFavoriteStatus] = useState({});
  const [watchLaterStatus, setWatchLaterStatus] = useState({});
  const [loadingStates, setLoadingStates] = useState({}); // État de chargement pour chaque anime

  const publicBase = process.env.PUBLIC_URL || "";

  // Mock data pour les résultats de recherche
  const allAnimes = [
    { id: 1, title: "VINLAND SAGA", slug: "vinland-saga", img: `${publicBase}/images/v1.jpg`, genre: "Action", year: 2019 },
    { id: 2, title: "TSUKIMICHI", slug: "tsukimichi", img: `${publicBase}/images/thumb_tsukimichi.jpg`, genre: "Fantasy", year: 2021 },
    { id: 3, title: "Kaiju No. 8", slug: "kaiju-8", img: `${publicBase}/images/thumb_kaiju8.jpg`, genre: "Action", year: 2024 },
    { id: 4, title: "Uma Musume", slug: "uma-musume", img: `${publicBase}/images/cover_placeholder.jpg`, genre: "Sports", year: 2018 },
    { id: 5, title: "Attack on Titan", slug: "attack-on-titan", img: `${publicBase}/images/cover_placeholder.jpg`, genre: "Action", year: 2013 },
    { id: 6, title: "Demon Slayer", slug: "demon-slayer", img: `${publicBase}/images/cover_placeholder.jpg`, genre: "Action", year: 2019 },
    { id: 7, title: "Jujutsu Kaisen", slug: "jujutsu-kaisen", img: `${publicBase}/images/cover_placeholder.jpg`, genre: "Action", year: 2020 },
    { id: 8, title: "My Hero Academia", slug: "my-hero-academia", img: `${publicBase}/images/cover_placeholder.jpg`, genre: "Action", year: 2016 },
  ];

  const filters = [
    { id: "all", label: "Tous" },
    { id: "action", label: "Action" },
    { id: "fantasy", label: "Fantasy" },
    { id: "sports", label: "Sports" },
  ];

  const filteredAnimes = allAnimes.filter((anime) => {
    const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || anime.genre.toLowerCase() === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // Charger le statut des favoris au montage
  useEffect(() => {
    loadFavoriteStatus();
  }, []);

  const loadFavoriteStatus = async () => {
    try {
      console.log('🔄 Chargement des favoris...');
      const favorites = await favoritesService.getFavorites();
      console.log('✅ Favoris chargés:', favorites);
      
      const favStatus = {};
      const watchStatus = {};
      
      favorites.favoriteAnimes.forEach(anime => {
        favStatus[anime.animeId] = true;
      });
      
      favorites.watchLater.forEach(anime => {
        watchStatus[anime.animeId] = true;
      });
      
      setFavoriteStatus(favStatus);
      setWatchLaterStatus(watchStatus);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des favoris:', error);
    }
  };

  const goToAnime = (slug) => {
    navigate(`/anime/${slug}`);
  };

  const handleFavorite = async (e, anime) => {
    e.stopPropagation();
    
    // Désactiver le bouton pendant le chargement
    setLoadingStates(prev => ({ ...prev, [anime.id]: { ...prev[anime.id], favorite: true } }));
    
    console.log('❤️ Clic sur favoris pour:', anime.title);
    
    const animeData = {
      animeId: anime.id,
      title: anime.title,
      slug: anime.slug,
      img: anime.img,
      genre: anime.genre,
      year: anime.year
    };
    
    console.log('📤 Envoi des données:', animeData);
    
    try {
      const result = await favoritesService.toggleAnimeFavorite(animeData);
      console.log('📥 Résultat:', result);
      
      // Réactiver le bouton après le chargement
      setLoadingStates(prev => ({ ...prev, [anime.id]: { ...prev[anime.id], favorite: false } }));
      
      if (result.success) {
        const newStatus = !favoriteStatus[anime.id];
        console.log(`✅ Favoris ${newStatus ? 'ajouté' : 'retiré'}`);
        setFavoriteStatus(prev => ({
          ...prev,
          [anime.id]: newStatus
        }));
      } else {
        console.error('❌ Échec:', result.error);
      }
    } catch (error) {
      console.error('💥 Erreur lors de la requête:', error);
      setLoadingStates(prev => ({ ...prev, [anime.id]: { ...prev[anime.id], favorite: false } }));
    }
  };

  const handleWatchLater = async (e, anime) => {
    e.stopPropagation();
    
    // Désactiver le bouton pendant le chargement
    setLoadingStates(prev => ({ ...prev, [anime.id]: { ...prev[anime.id], watchLater: true } }));
    
    console.log('🕒 Clic sur regarder plus tard pour:', anime.title);
    
    const animeData = {
      animeId: anime.id,
      title: anime.title,
      slug: anime.slug,
      img: anime.img,
      genre: anime.genre,
      year: anime.year
    };
    
    try {
      const result = await favoritesService.toggleWatchLater(animeData);
      console.log('📥 Résultat regarder plus tard:', result);
      
      // Réactiver le bouton après le chargement
      setLoadingStates(prev => ({ ...prev, [anime.id]: { ...prev[anime.id], watchLater: false } }));
      
      if (result.success) {
        const newStatus = !watchLaterStatus[anime.id];
        console.log(`✅ Regarder plus tard ${newStatus ? 'ajouté' : 'retiré'}`);
        setWatchLaterStatus(prev => ({
          ...prev,
          [anime.id]: newStatus
        }));
      } else {
        console.error('❌ Échec:', result.error);
      }
    } catch (error) {
      console.error('💥 Erreur lors de la requête watch later:', error);
      setLoadingStates(prev => ({ ...prev, [anime.id]: { ...prev[anime.id], watchLater: false } }));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        ::-webkit-scrollbar { display: none; }
        html, body { scrollbar-width: none; -ms-overflow-style: none; }

        .search-input {
          background: rgba(255,255,255,0.08);
          border: 2px solid rgba(255,255,255,0.12);
          border-radius: 16px;
          padding: 16px 24px;
          padding-right: 60px;
          font-size: 18px;
          color: white;
          width: 100%;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }
        .search-input:focus {
          outline: none;
          border-color: #3b82f6;
          background: rgba(255,255,255,0.12);
          box-shadow: 0 0 0 4px rgba(59,130,246,0.1);
        }
        .search-input::placeholder {
          color: rgba(255,255,255,0.4);
        }

        .filter-btn {
          padding: 10px 20px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          background: rgba(255,255,255,0.05);
          border: 2px solid transparent;
        }
        .filter-btn:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-2px);
        }
        .filter-btn.active {
          background: #3b82f6;
          border-color: #3b82f6;
          box-shadow: 0 4px 16px rgba(59,130,246,0.3);
        }

        .anime-card {
          position: relative;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.9, 0.3, 1);
          border-radius: 16px;
          overflow: visible;
          background: rgba(255,255,255,0.03);
        }
        .anime-card-inner {
          border-radius: 16px;
          overflow: hidden;
        }
        .anime-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 50px rgba(0,0,0,0.6);
        }
        .anime-card:hover .anime-actions {
          opacity: 1;
        }
        .anime-card img {
          transition: transform 0.3s ease;
        }
        .anime-card:hover img {
          transform: scale(1.1);
        }

        .anime-actions {
          position: absolute;
          top: 8px;
          right: 8px;
          display: flex;
          gap: 8px;
          opacity: 1;
          transition: opacity 0.3s ease;
          z-index: 100;
          pointer-events: auto;
        }

        .action-btn {
          background: rgba(0,0,0,0.9);
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: 3px solid white;
          font-size: 20px;
          transition: transform 0.2s ease;
        }
        .action-btn:hover {
          transform: scale(1.15);
          background: rgba(59,130,246,0.9);
        }
        .action-btn.active {
          background: rgba(239,68,68,0.9);
          border-color: #ef4444;
        }
        .action-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        .action-btn.loading {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .search-wrapper {
          position: relative;
        }

        .filter-modal-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(59,130,246,0.2);
          border: 2px solid #3b82f6;
          border-radius: 10px;
          padding: 8px 16px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .filter-modal-btn:hover {
          background: rgba(59,130,246,0.4);
          transform: translateY(-50%) scale(1.05);
        }

        .filter-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .filter-modal-content {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          border-radius: 20px;
          padding: 32px;
          max-width: 500px;
          width: 100%;
          border: 2px solid rgba(59,130,246,0.3);
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        }
      `}</style>

      <div className="pt-28 px-8 max-w-7xl mx-auto">
        {/* Header - Centré */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            {searchQuery ? `${filteredAnimes.length} animé${filteredAnimes.length > 1 ? 's' : ''} trouvé${filteredAnimes.length > 1 ? 's' : ''}` : `${allAnimes.length} animés au catalogue`}
          </h1>
          <p className="text-gray-400 text-lg">Trouvez votre prochain anime préféré</p>
        </div>

        {/* Search Bar avec bouton filtre */}
        <div className="search-wrapper mb-12">
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher un anime..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <button 
            className="filter-modal-btn"
            onClick={() => setShowFilterModal(true)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtres
          </button>
        </div>

        {/* Results */}
        <div className="mb-8">
          {filteredAnimes.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-400 text-xl">Aucun résultat trouvé</p>
              <p className="text-gray-500 mt-2">Essayez avec d'autres mots-clés</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredAnimes.map((anime) => (
                <div
                  key={anime.id}
                  className="anime-card"
                  onClick={() => goToAnime(anime.slug)}
                >
                  <div className="anime-card-inner">
                    <div className="relative overflow-hidden bg-gray-800">
                      <img
                        src={anime.img}
                        alt={anime.title}
                        className="w-full h-96 object-cover"
                        onError={(e) => { e.currentTarget.src = `${publicBase}/images/cover_placeholder.jpg`; }}
                      />
                      
                      {/* Boutons d'action DANS l'image */}
                      <div className="anime-actions">
                        <button 
                          className={`action-btn ${favoriteStatus[anime.id] ? 'active' : ''} ${loadingStates[anime.id]?.favorite ? 'loading' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('🔴 BOUTON FAVORI CLIQUÉ !', anime.title);
                            handleFavorite(e, anime);
                          }}
                          title={favoriteStatus[anime.id] ? "Retirer des favoris" : "Ajouter aux favoris"}
                          disabled={loadingStates[anime.id]?.favorite}
                        >
                          {loadingStates[anime.id]?.favorite ? '⏳' : '❤️'}
                        </button>
                        <button 
                          className={`action-btn ${watchLaterStatus[anime.id] ? 'active' : ''} ${loadingStates[anime.id]?.watchLater ? 'loading' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('🔴 BOUTON REGARDER PLUS TARD CLIQUÉ !', anime.title);
                            handleWatchLater(e, anime);
                          }}
                          title={watchLaterStatus[anime.id] ? "Retirer de regarder plus tard" : "Regarder plus tard"}
                          disabled={loadingStates[anime.id]?.watchLater}
                        >
                          {loadingStates[anime.id]?.watchLater ? '⏳' : '🕒'}
                        </button>
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4" style={{pointerEvents: 'none'}}>
                        <div>
                          <p className="text-sm text-blue-400 font-semibold">{anime.genre}</p>
                          <p className="text-xs text-gray-400">{anime.year}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-white mb-1 line-clamp-2">{anime.title}</h3>
                      <p className="text-gray-400 text-sm">{anime.genre} • {anime.year}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal de filtres */}
      {showFilterModal && (
        <div className="filter-modal" onClick={() => setShowFilterModal(false)}>
          <div className="filter-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Filtres</h2>
              <button 
                onClick={() => setShowFilterModal(false)}
                className="text-gray-400 hover:text-white transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm uppercase tracking-wide text-gray-400 mb-3">Genre</h3>
              <div className="flex flex-wrap gap-3">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => {
                      setActiveFilter(filter.id);
                      setShowFilterModal(false);
                    }}
                    className={`filter-btn ${activeFilter === filter.id ? "active" : ""}`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-700 flex gap-3">
              <button 
                onClick={() => {
                  setActiveFilter("all");
                  setShowFilterModal(false);
                }}
                className="flex-1 py-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition font-semibold"
              >
                Réinitialiser
              </button>
              <button 
                onClick={() => setShowFilterModal(false)}
                className="flex-1 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition font-semibold"
              >
                Appliquer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
