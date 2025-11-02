import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import favoritesService from "./services/favoritesService";
import animeService from "./services/animeService";

const publicBase = process.env.PUBLIC_URL || "";

// Données statiques hors du composant pour éviter les re-renders
const staticData = {
  id: 1,
  title: "VINLAND SAGA",
  slug: "vinland-saga",
  logo: `${publicBase}/images/vinland_logo.png`,
  hero: `${publicBase}/images/hero_vinland_saga.jpg`,
  description:
    "Depuis qu'Askeladd, un chef de guerre fourbe et sans honneur, a tué son père lorsqu'il était enfant, Thorfinn le suit partout dans le but de se venger. Mais bien qu'il soit devenu un guerrier redoutable, il ne parvient toujours pas à le vaincre.",
  genre: "Action",
  year: 2019,
  img: `${publicBase}/images/v1.jpg`,
  tags: ["Action", "Dark Fantasy", "Horreur", "+2"],
  
  episodes: [
    { id: 1, img: `${publicBase}/images/v1.jpg`, title: "Épisode 1", video: `${publicBase}/videos/v1.mp4` },
    { id: 2, img: `${publicBase}/images/v1.jpg`, title: "Épisode 2", video: `${publicBase}/videos/v2.mp4` },
    { id: 3, img: `${publicBase}/images/v1.jpg`, title: "Épisode 3", video: `${publicBase}/videos/v3.mp4` },
    { id: 4, img: `${publicBase}/images/v1.jpg`, title: "Épisode 4", video: `${publicBase}/videos/v4.mp4` },
  ],
};

export default function AnimeDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("regarder");
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);
  const [loadingFavorite, setLoadingFavorite] = useState(false);
  const [loadingWatchLater, setLoadingWatchLater] = useState(false);
  const [episodeFavorites, setEpisodeFavorites] = useState({});
  const [episodeLoading, setEpisodeLoading] = useState({});
  const [similarAnimes, setSimilarAnimes] = useState([]);
  const [loadingSimilar, setLoadingSimilar] = useState(true);

  const safeSlug = slug || "vinland-saga";
  
  // Utiliser les données statiques
  const data = staticData;

  // Charger le statut des favoris au montage
  useEffect(() => {
    let isMounted = true;
    
    const loadFavoriteStatus = async () => {
      console.log('🚀 Chargement de la page de détail...');
      
      try {
        const status = await favoritesService.checkAnimeFavoriteStatus(data.id);
        if (!isMounted) return;
        
        console.log('📊 Statut des favoris chargé:', status);
        setIsFavorite(status.isFavorite);
        setIsWatchLater(status.isWatchLater);
        
        // Charger le statut des épisodes
        const episodeStatuses = {};
        for (const episode of data.episodes) {
          if (!isMounted) break;
          
          try {
            const epStatus = await favoritesService.checkEpisodeFavoriteStatus(episode.id);
            episodeStatuses[episode.id] = epStatus.isFavorite;
          } catch (error) {
            episodeStatuses[episode.id] = false;
          }
        }
        
        if (isMounted) {
          setEpisodeFavorites(episodeStatuses);
          console.log('📺 Statut des épisodes chargé:', episodeStatuses);
        }
      } catch (error) {
        console.error('Error loading favorite status:', error);
      }
    };
    
    // Charger les animes similaires
    const loadSimilarAnimes = async () => {
      try {
        console.log('🔍 Chargement des animes similaires...');
        const animes = await animeService.getSimilarAnimes('action');
        if (isMounted) {
          setSimilarAnimes(animes);
          console.log('✅ Animes similaires chargés:', animes.length);
        }
      } catch (error) {
        console.error('❌ Erreur chargement animes similaires:', error);
      } finally {
        if (isMounted) {
          setLoadingSimilar(false);
        }
      }
    };
    
    loadFavoriteStatus();
    loadSimilarAnimes();
    
    return () => {
      isMounted = false;
    };
  }, [data.id]); // Utiliser seulement data.id qui est stable

  // Fonction pour générer le slug correct pour un anime
  const getAnimeSlug = (title) => {
    const slugMap = {
      'Attack on Titan': 'attack-on-titan',
      'Demon Slayer': 'demon-slayer', 
      'Jujutsu Kaisen': 'jujutsu-kaisen',
      'Berserk': 'berserk',
      'Kingdom': 'kingdom',
      'Golden Kamuy': 'golden-kamuy'
    };
    return slugMap[title] || title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  const goToEpisode = (episodeId) => {
    navigate(`/anime/${safeSlug}/episode/${episodeId}`);
  };

  // Fonction pour toggler le favori
  const handleToggleFavorite = async () => {
    console.log('❤️ Click favori anime');
    
    setLoadingFavorite(true);
    try {
      const animeData = {
        animeId: data.id,
        title: data.title,
        slug: data.slug,
        img: data.img,
        genre: data.genre,
        year: data.year
      };
      
      const result = await favoritesService.toggleAnimeFavorite(animeData);
      
      if (result.success) {
        // Mise à jour immédiate de l'interface
        const newFavoriteStatus = !isFavorite;
        setIsFavorite(newFavoriteStatus);
        console.log('✅ Favori anime mis à jour:', newFavoriteStatus ? 'ajouté' : 'retiré');
        
        // Notification toast pour l'utilisateur
        if (newFavoriteStatus) {
          toast.success('❤️ Ajouté aux favoris !');
        } else {
          toast.info('💔 Retiré des favoris');
        }
        
        // Invalider le cache pour forcer la rechargement des données
        favoritesService.invalidateUserCache();
      } else {
        console.error('❌ Échec favori anime:', result.error);
        toast.error('❌ Erreur lors de la mise à jour des favoris');
      }
    } catch (error) {
      console.error('💥 Erreur favori anime:', error.message);
    } finally {
      setLoadingFavorite(false);
    }
  };

  // Fonction pour toggler "regarder plus tard"
  const handleToggleWatchLater = async () => {
    console.log('🔵 Bouton watch later cliqué !');
    setLoadingWatchLater(true);
    try {
      const animeData = {
        animeId: data.id,
        title: data.title,
        slug: data.slug,
        img: data.img,
        genre: data.genre,
        year: data.year
      };
      
      console.log('📤 Données watch later envoyées:', animeData);
      const result = await favoritesService.toggleWatchLater(animeData);
      console.log('📥 Résultat watch later reçu:', result);
      
      if (result.success) {
        // Mise à jour immédiate de l'interface
        const newWatchLaterStatus = !isWatchLater;
        setIsWatchLater(newWatchLaterStatus);
        console.log('✅ Watch later mis à jour:', newWatchLaterStatus ? 'ajouté' : 'retiré');
        
        // Notification toast pour l'utilisateur
        if (newWatchLaterStatus) {
          toast.success('🕒 Ajouté à "À regarder" !');
        } else {
          toast.info('⏰ Retiré de "À regarder"');
        }
        
        // Invalider le cache pour forcer la rechargement des données
        favoritesService.invalidateUserCache();
      } else {
        console.error('❌ Échec watch later:', result.error);
        toast.error('❌ Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('💥 Erreur lors du toggle watch later:', error);
    } finally {
      setLoadingWatchLater(false);
    }
  };

  // Fonction pour toggler le favori d'un épisode
  const handleToggleEpisodeFavorite = async (episode) => {
    console.log('❤️ Click favori épisode:', episode.title);
    setEpisodeLoading(prev => ({ ...prev, [episode.id]: true }));
    try {
      const episodeData = {
        episodeId: episode.id,
        animeId: data.id,
        animeTitle: data.title,
        episodeNumber: episode.id,
        episodeTitle: episode.title,
        img: episode.img
      };
      
      const result = await favoritesService.toggleEpisodeFavorite(episodeData);
      
      if (result.success) {
        // Mise à jour immédiate de l'interface
        const newFavoriteStatus = !episodeFavorites[episode.id];
        setEpisodeFavorites(prev => ({
          ...prev,
          [episode.id]: newFavoriteStatus
        }));
        console.log('✅ Favori épisode mis à jour:', newFavoriteStatus ? 'ajouté' : 'retiré');
        
        // Notification toast pour l'utilisateur
        if (newFavoriteStatus) {
          toast.success(`❤️ ${episode.title} ajouté aux favoris !`);
        } else {
          toast.info(`💔 ${episode.title} retiré des favoris`);
        }
        
        // Invalider le cache pour forcer la rechargement des données
        favoritesService.invalidateUserCache();
      } else {
        console.error('❌ Échec favori épisode:', result.error);
        toast.error('❌ Erreur lors de la mise à jour des favoris');
      }
    } catch (error) {
      console.error('💥 Erreur favori épisode:', error.message);
    } finally {
      setEpisodeLoading(prev => ({ ...prev, [episode.id]: false }));
    }
  };

  return (
    <div className="flex bg-black text-white h-screen overflow-y-auto">
      <style>{`
        ::-webkit-scrollbar { display: none; }
        html, body { scrollbar-width: none; -ms-overflow-style: none; }

        .btn-primary {
          background: #f97316;
          color: #000;
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform .14s cubic-bezier(.2,.9,.3,1), box-shadow .14s ease, opacity .12s ease;
          box-shadow: 0 6px 20px rgba(0,0,0,0.22);
          border: none;
        }
        .btn-primary:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 18px 40px rgba(0,0,0,0.45);
          opacity: 0.99;
        }
        .btn-secondary {
          background: rgba(107,114,128,0.6);
          color: #fff;
          padding: 10px 22px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform .14s cubic-bezier(.2,.9,.3,1), box-shadow .18s ease, background .12s ease;
          box-shadow: 0 6px 18px rgba(0,0,0,0.2);
          border: none;
        }
        .btn-secondary:hover {
          transform: translateY(-3px) scale(1.015);
          background: rgba(107,114,128,0.78);
          box-shadow: 0 14px 34px rgba(0,0,0,0.36);
        }

        .episode-card { display: block; }
        .thumb {
          position: relative;
          overflow: hidden;
          border-radius: 10px;
          transition: transform .18s ease, box-shadow .18s ease;
          will-change: transform;
          background: #2b2b2b;
          cursor: pointer;
        }
        .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .28s ease;
        }
        .thumb::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.28) 70%);
          opacity: 0;
          transition: opacity .22s ease;
        }
        .episode-card:hover .thumb,
        .episode-card:focus-within .thumb {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 18px 50px rgba(2,6,23,0.6);
        }
        .episode-card:hover .thumb img,
        .episode-card:focus-within .thumb img {
          transform: scale(1.08);
        }
        .episode-card:hover .thumb::after,
        .episode-card:focus-within .thumb::after {
          opacity: 1;
        }
        .ep-title {
          margin-top: 0.5rem;
          font-weight: 600;
          color: rgba(255,255,255,0.95);
          cursor: pointer;
          transition: color .12s ease, text-decoration .12s ease;
        }
        .ep-title:hover { color: #fff; text-decoration: underline; }

        .tab {
          position: relative;
          padding-bottom: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .tab::after {
          content: ''; 
          position: absolute;
          left: 0;
          bottom: 0;
          height: 2px;
          width: 0%;
          background-color: #3b82f6;
          transition: width 0.3s ease;
        }
        .tab:hover::after { width: 100%; }
        .tab.active::after { width: 100%; }

        .episode-link { display: block; color: inherit; text-decoration: none; }

      `}</style>

      <div className="flex-1 flex flex-col bg-gradient-to-b from-gray-800 to-black">
        <div
          className="w-full flex flex-col min-h-[100vh]"
          style={{
            backgroundImage: `
              linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 15%, rgba(0,0,0,0) 40%),
              linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 25%, rgba(0,0,0,0) 60%),
              linear-gradient(to bottom, rgba(0,0,0,0) 20%, rgba(0,0,0,1) 100%),
              url('${data.hero}')
            `,
            backgroundSize: "cover",
            backgroundPosition: "center 100%",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="p-10 pt-40">
            <img
              src={data.logo}
              alt={`${data.title} logo`}
              className="w-[500px] mb-6"
              onError={(e) => { e.currentTarget.src = `${publicBase}/images/vinland_logo.png`; }}
            />

            <div className="flex gap-2 mb-4">
              {data.tags.map((t, i) => (
                <span key={i} className="text-xs bg-white/10 px-3 py-1 rounded-full text-gray-200">{t}</span>
              ))}
            </div>

            <p className="max-w-2xl text-gray-300 mb-6">{data.description}</p>

            <div className="flex space-x-4 mb-6">
              <button
                className="btn-primary"
                onClick={() => goToEpisode(data.episodes[0].id)}
              >
                Regarder
              </button>
              <button 
                className={`btn-secondary transition-all duration-300 transform hover:scale-105 ${
                  isFavorite ? 'text-red-500 bg-red-500/20 border-red-500' : 'text-white hover:text-red-400'
                }`}
                onClick={handleToggleFavorite}
                disabled={loadingFavorite}
                title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
              >
                <span className="flex items-center gap-2">
                  {loadingFavorite ? "⏳" : (isFavorite ? "❤️" : "🤍")}
                  {isFavorite ? "En favoris" : "Favoris"}
                </span>
              </button>
              <button 
                className={`btn-secondary transition-all duration-300 transform hover:scale-105 ${
                  isWatchLater ? 'text-blue-500 bg-blue-500/20 border-blue-500' : 'text-white hover:text-blue-400'
                }`}
                onClick={handleToggleWatchLater}
                disabled={loadingWatchLater}
                title={isWatchLater ? "Retirer de regarder plus tard" : "Ajouter à regarder plus tard"}
              >
                <span className="flex items-center gap-2">
                  {loadingWatchLater ? "⏳" : "🕒"}
                  {isWatchLater ? "À regarder" : "Plus tard"}
                </span>
              </button>
            </div>

            <div className="flex gap-8 pb-4 overflow-x-auto mb-6 max-w-full">
              {["regarder", "episodes", "favoris", "similaires", "avis"].map((tab) => (
                <div
                  key={tab}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveTab(tab)}
                  onKeyDown={(e) => e.key === "Enter" && setActiveTab(tab)}
                  className={`tab ${activeTab === tab ? "active text-white" : "text-gray-400"}`}
                >
                  {tab === "regarder" ? "Regarder" : tab === "episodes" ? "Episodes" : tab === "favoris" ? "Favoris" : tab === "similaires" ? "Titres similaires" : "Avis"}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              {activeTab === "episodes" && (
                <div className="flex gap-6 overflow-x-auto pb-4 scroll-pl-8 snap-x">
                  <div className="flex gap-6 min-w-max">
                    {data.episodes.map((ep) => (
                      <div
                        key={ep.id}
                        className="episode-card w-64 flex-shrink-0 snap-start relative group"
                      >
                        <div 
                          className="thumb h-40 rounded-lg relative cursor-pointer overflow-hidden"
                          onClick={() => goToEpisode(ep.id)}
                        >
                          <img
                            src={ep.img}
                            alt={ep.title}
                            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                            onError={(e) => { e.currentTarget.src = `${publicBase}/images/v1.jpg`; }}
                          />
                          {/* Overlay au hover */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200"></div>
                          
                          {/* Bouton de favori de l'épisode */}
                          <button
                            className={`absolute top-2 right-2 w-10 h-10 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-black/90 shadow-lg z-20 ${
                              episodeFavorites[ep.id] ? 'text-red-500' : 'text-white hover:text-red-400'
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              handleToggleEpisodeFavorite(ep);
                            }}
                            disabled={episodeLoading[ep.id]}
                            title={episodeFavorites[ep.id] ? "Retirer des favoris" : "Ajouter aux favoris"}
                          >
                            <span className="text-lg pointer-events-none">
                              {episodeLoading[ep.id] ? "⏳" : (episodeFavorites[ep.id] ? "❤️" : "🤍")}
                            </span>
                          </button>
                        </div>
                        <p className="ep-title">{ep.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "regarder" && (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-white mb-4">📺 Regarder maintenant</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => goToEpisode(data.episodes[0].id)}
                      className="bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      ▶️ Commencer le premier épisode
                    </button>
                    <button
                      onClick={() => goToEpisode(data.episodes[data.episodes.length - 1].id)}
                      className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      ⏭️ Dernier épisode disponible
                    </button>
                  </div>
                  <div className="mt-6">
                    <p className="text-gray-300 mb-2">📊 Progression : {data.episodes.length} épisodes disponibles</p>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{width: '25%'}}></div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "favoris" && (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-white mb-4">❤️ Mes favoris</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">📺</span>
                        <div>
                          <p className="font-semibold text-white">{data.title}</p>
                          <p className="text-sm text-gray-400">Anime • {data.year}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm ${isFavorite ? 'bg-red-500 text-white' : 'bg-gray-600 text-gray-300'}`}>
                          {isFavorite ? 'En favoris' : 'Non favori'}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm ${isWatchLater ? 'bg-blue-500 text-white' : 'bg-gray-600 text-gray-300'}`}>
                          {isWatchLater ? 'À regarder' : 'Non listé'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="font-semibold text-white mb-3">Épisodes favoris</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {data.episodes.map((ep) => (
                          <div 
                            key={ep.id} 
                            className={`p-3 rounded-lg text-center cursor-pointer transition-all duration-200 hover:scale-105 ${
                              episodeFavorites[ep.id] 
                                ? 'bg-red-500/20 border border-red-500 hover:bg-red-500/30' 
                                : 'bg-gray-700 hover:bg-gray-600'
                            }`}
                            onClick={() => goToEpisode(ep.id)}
                            title={`Regarder ${ep.title}`}
                          >
                            <p className="text-sm font-medium text-white">{ep.title}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              {episodeFavorites[ep.id] ? '❤️ En favoris' : '🤍 Non favori'}
                            </p>
                            {episodeFavorites[ep.id] && (
                              <p className="text-xs text-red-400 mt-2">▶️ Cliquer pour regarder</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "similaires" && (
                <div className="flex flex-col gap-4">
                  {loadingSimilar ? (
                    <div className="flex justify-center items-center h-64">
                      <div className="text-gray-400">🔄 Chargement des animes similaires...</div>
                    </div>
                  ) : (
                    <div className="flex gap-6 overflow-x-auto pb-4 scroll-pl-8 snap-x">
                      <div className="flex gap-6 min-w-max">
                        {similarAnimes.map((anime) => (
                          <div key={anime.id} className="episode-card w-64 flex-shrink-0 snap-start">
                            <div className="thumb h-44 bg-gray-700 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200 relative">
                              <img 
                                src={anime.image} 
                                alt={anime.title} 
                                className="w-full h-full object-cover"
                                onError={(e) => { e.currentTarget.src = `${publicBase}/images/v1.jpg`; }}
                              />
                              <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-yellow-400">
                                ⭐ {anime.rating}
                              </div>
                            </div>
                            <div className="p-2">
                              <p className="card-title font-semibold text-white text-sm">{anime.title}</p>
                              <p className="text-xs text-gray-400 mt-1">{anime.episodes}</p>
                              {anime.description && (
                                <p className="text-xs text-gray-300 mt-2 line-clamp-2">{anime.description}</p>
                              )}
                              <button 
                                onClick={() => navigate(`/anime-library/${getAnimeSlug(anime.title)}`)}
                                className="mt-2 w-full bg-orange-500 hover:bg-orange-600 text-black text-sm py-1 px-2 rounded transition-colors duration-200"
                              >
                                Voir les détails
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "avis" && (
                <p className="text-gray-400">Aucun avis pour le moment — montre les avis utilisateurs ici.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
