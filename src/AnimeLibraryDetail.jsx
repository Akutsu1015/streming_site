import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from 'react-toastify';
import favoritesService from "./services/favoritesService";
import animeService from "./services/animeService";

const publicBase = process.env.PUBLIC_URL || "";

export default function AnimeLibraryDetail() {
  const { animeSlug } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);
  const [loadingFavorite, setLoadingFavorite] = useState(false);
  const [loadingWatchLater, setLoadingWatchLater] = useState(false);

  // Mapper les slugs vers les données d'animes
  const animeSlugMap = {
    'attack-on-titan': 'attack-on-titan',
    'attackontitan': 'attack-on-titan',
    'demon-slayer': 'demon-slayer',
    'demonslayer': 'demon-slayer',
    'jujutsu-kaisen': 'jujutsu-kaisen',
    'jujutsukaisen': 'jujutsu-kaisen',
    'berserk': 'berserk',
    'kingdom': 'kingdom',
    'golden-kamuy': 'golden-kamuy',
    'goldenkamuy': 'golden-kamuy'
  };

  const animeDatabase = {
    'attack-on-titan': {
      id: 1,
      title: "Attack on Titan",
      image: "https://images4.alphacoders.com/101/101735.jpg",
      heroImage: "https://images4.alphacoders.com/101/101735.jpg",
      description: "L'humanité vit dans des villes fortifiées pour se protéger des Titans, des géants qui dévorent les humains sans raison apparente. Eren, Mikasa et Armin rejoignent l'armée pour combattre les Titans après que leur ville natale soit détruite. Ils découvrent progressivement les mystères derrière l'origine des Titans et le monde extérieur.",
      rating: "9.0",
      episodesCount: "87 épisodes",
      genre: "Action",
      year: 2013,
      studio: "Wit Studio / MAPPA",
      status: "Terminé",
      type: "Série TV",
      duration: "24 min par épisode",
      seasons: 4,
      tags: ["Action", "Dark Fantasy", "Post-apocalyptique", "Drame"],
      trailer: "https://www.youtube.com/embed/MgA1u2Cqks8",
      characters: [
        { name: "Eren Yeager", role: "Protagoniste", image: "https://images6.alphacoders.com/736/736991.jpg" },
        { name: "Mikasa Ackerman", role: "Soldate d'élite", image: "https://images4.alphacoders.com/736/736992.jpg" },
        { name: "Armin Arlert", role: "Stratège", image: "https://images2.alphacoders.com/736/736993.jpg" },
        { name: "Levi Ackerman", role: "Capitaine", image: "https://images5.alphacoders.com/736/736994.jpg" }
      ],
      episodesList: [
        { id: 1, title: "À toi, dans 2000 ans : Le chute de Shiganshina (1)", description: "La vie tranquille d'Eren est brisée par l'attaque d'un Titan colossal." },
        { id: 2, title: "Ce jour : Le chute de Shiganshina (2)", description: "L'armée se bat pour défendre la ville contre les Titans." },
        { id: 3, title: "Le soir de la dissolution : Le massacre dans le district", description: "Eren et ses amis s'entraînent pour devenir des soldats." },
        { id: 4, title: "Première bataille : Le combat des recrues", description: "Les nouvelles recrues font face à leur première véritable bataille." }
      ]
    },
    'demon-slayer': {
      id: 2,
      title: "Demon Slayer",
      image: "https://images5.alphacoders.com/111/1118982.jpg",
      heroImage: "https://images5.alphacoders.com/111/1118982.jpg",
      description: "Tanjiro Kamado, un jeune garçon gentil, devient un pourfendeur de démons après que sa famille soit massacrée et que sa sœur Nezuko soit transformée en démon. Il commence un voyage pour trouver un moyen de rendre sa sœur humaine tout en combattant d'innombrables démons et en découvrant les secrets de l'organisation des démons.",
      rating: "8.7",
      episodesCount: "26 épisodes",
      genre: "Action",
      year: 2019,
      studio: "Ufotable",
      status: "En cours",
      type: "Série TV",
      duration: "24 min par épisode",
      seasons: 3,
      tags: ["Action", "Historique", "Surnaturel", "Drame"],
      trailer: "https://www.youtube.com/embed/VQGCKYvjr2U",
      characters: [
        { name: "Tanjiro Kamado", role: "Protagoniste", image: "https://images8.alphacoders.com/111/1118983.jpg" },
        { name: "Nezuko Kamado", role: "Démon", image: "https://images3.alphacoders.com/111/1118984.jpg" },
        { name: "Zenitsu Agatsuma", role: "Pourfendeur de démons", image: "https://images6.alphacoders.com/111/1118985.jpg" },
        { name: "Inosuke Hashibira", role: "Pourfendeur de démons", image: "https://images7.alphacoders.com/111/1118986.jpg" }
      ],
      episodesList: [
        { id: 1, title: "La Cruauté", description: "La famille Kamado est attaquée par des démons." },
        { id: 2, title: "Le Formateur Sakonji Urokodaki", description: "Tanjiro commence son entraînement." },
        { id: 3, title: "Le Sabre de la Rouille Sabito", description: "Tanjiro doit maîtriser sa respiration." },
        { id: 4, title: "Examen final de sélection", description: "L'examen pour devenir pourfendeur de démons." }
      ]
    },
    'jujutsu-kaisen': {
      id: 3,
      title: "Jujutsu Kaisen",
      image: "https://images7.alphacoders.com/111/1119961.jpg",
      heroImage: "https://images7.alphacoders.com/111/1119961.jpg",
      description: "Yuji Itadori rejoint une école secrète de sorciers pour combattre les malédictions après avoir avalé un doigt de Sukuna, le roi des démons. Il découvre un monde rempli de pouvoirs surnaturels et de dangers, tout en apprenant à maîtriser sa nouvelle force et à coopérer avec d'autres sorciers pour protéger l'humanité.",
      rating: "8.5",
      episodesCount: "24 épisodes",
      genre: "Action",
      year: 2020,
      studio: "MAPPA",
      status: "En cours",
      type: "Série TV",
      duration: "24 min par épisode",
      seasons: 2,
      tags: ["Action", "Surnaturel", "École", "Drame"],
      trailer: "https://www.youtube.com/embed/9_WJcIDxdq4",
      characters: [
        { name: "Yuji Itadori", role: "Protagoniste", image: "https://images4.alphacoders.com/111/1119962.jpg" },
        { name: "Megumi Fushiguro", role: "Sorcier", image: "https://images5.alphacoders.com/111/1119963.jpg" },
        { name: "Nobara Kugisaki", role: "Sorcière", image: "https://images6.alphacoders.com/111/1119964.jpg" },
        { name: "Satoru Gojo", role: "Professeur", image: "https://images7.alphacoders.com/111/1119965.jpg" }
      ],
      episodesList: [
        { id: 1, title: "Les Débutants", description: "Yuji découvre le monde des malédictions." },
        { id: 2, title: "Pour le fun", description: "Premier combat contre une malédiction." },
        { id: 3, title: "La Fille de la ferme", description: "Nouvelle mission pour les étudiants." },
        { id: 4, title: "Malédiction de l'enfer", description: "Une malédiction particulièrement puissante." }
      ]
    },
    'berserk': {
      id: 4,
      title: "Berserk",
      image: "https://images2.alphacoders.com/734/734970.jpg",
      heroImage: "https://images2.alphacoders.com/734/734970.jpg",
      description: "Guts, un mercenaire maudit portant une énorme épée, cherche vengeance dans un monde médiéval sombre rempli de démons et de violence. Son histoire est marquée par la trahison, la perte et une lutte incessante contre son destin et les forces obscures qui le poursuivent.",
      rating: "8.8",
      episodesCount: "25 épisodes",
      genre: "Action",
      year: 2016,
      studio: "GEMBA",
      status: "En cours",
      type: "Série TV",
      duration: "24 min par épisode",
      seasons: 2,
      tags: ["Action", "Dark Fantasy", "Horreur", "Drame"],
      trailer: "https://www.youtube.com/embed/_t2e2p4n9V8",
      characters: [
        { name: "Guts", role: "Épéiste noir", image: "https://images3.alphacoders.com/734/734971.jpg" },
        { name: "Casca", role: "Commandante", image: "https://images4.alphacoders.com/734/734972.jpg" },
        { name: "Griffith", role: "Chef des Bandits", image: "https://images5.alphacoders.com/734/734973.jpg" },
        { name: "Puck", role: "Esprit fée", image: "https://images6.alphacoders.com/734/734974.jpg" }
      ],
      episodesList: [
        { id: 1, title: "L'Épéiste noir", description: "Introduction de Guts et de sa quête." },
        { id: 2, title: "Le Bandit de l'or", description: "Rencontre avec Griffith et les Bandits." },
        { id: 3, title: "Le Baptême du feu", description: "Première bataille avec l'équipe." },
        { id: 4, title: "La Main du diable", description: "Un ennemi surnaturel apparaît." }
      ]
    },
    'kingdom': {
      id: 5,
      title: "Kingdom",
      image: "https://images8.alphacoders.com/852/852918.jpg",
      heroImage: "https://images8.alphacoders.com/852/852918.jpg",
      description: "L'histoire de guerriers ambitieux dans la Chine ancienne pendant la période des Royaumes combattants. Shin, un jeune esclave qui rêve de devenir le plus grand général du monde, se joint à l'armée et participe à des batailles épiques pour unifier la Chine sous un seul règne.",
      rating: "8.4",
      episodesCount: "78 épisodes",
      genre: "Action",
      year: 2012,
      studio: "Pierrot",
      status: "En cours",
      type: "Série TV",
      duration: "24 min par épisode",
      seasons: 4,
      tags: ["Action", "Historique", "Militaire", "Drame"],
      trailer: "https://www.youtube.com/embed/6xkF6hQkY8Q",
      characters: [
        { name: "Shin", role: "Protagoniste", image: "https://images3.alphacoders.com/852/852919.jpg" },
        { name: "Hyou", role: "Prince", image: "https://images4.alphacoders.com/852/852920.jpg" },
        { name: "Sei", role: "Empereur", image: "https://images5.alphacoders.com/852/852921.jpg" },
        { name: "Kyou Kai", role: "Guerrière", image: "https://images6.alphacoders.com/852/852922.jpg" }
      ],
      episodesList: [
        { id: 1, title: "Le Garçon sans destin", description: "Shin et Hyou rêvent de gloire." },
        { id: 2, title: "Un homme du monde", description: "Le voyage vers la capitale commence." },
        { id: 3, title: "Le Silence du roi", description: "Intrigues politiques à la cour." },
        { id: 4, title: "Première bataille", description: "Shin fait ses preuves au combat." }
      ]
    },
    'golden-kamuy': {
      id: 6,
      title: "Golden Kamuy",
      image: "https://images6.alphacoders.com/744/744993.jpg",
      heroImage: "https://images6.alphacoders.com/744/744993.jpg",
      description: "Une quête trépidante pour un trésor caché dans les terres sauvages de Hokkaido. Saichi Sugimoto, un vétéran de guerre, s'associe avec une jeune fille Ainu pour trouver un trésor légendaire tout en échappant à des criminels et des soldats qui les poursuivent.",
      rating: "8.3",
      episodesCount: "50 épisodes",
      genre: "Action",
      year: 2018,
      studio: "Geno Studio",
      status: "En cours",
      type: "Série TV",
      duration: "24 min par épisode",
      seasons: 4,
      tags: ["Action", "Aventure", "Historique", "Drame"],
      trailer: "https://www.youtube.com/embed/7F6h3l0hW8U",
      characters: [
        { name: "Saichi Sugimoto", role: "Vétéran", image: "https://images7.alphacoders.com/744/744994.jpg" },
        { name: "Asirpa", role: "Chasseuse Ainu", image: "https://images8.alphacoders.com/744/744995.jpg" },
        { name: "Genjirou Tanigaki", role: "Chasseur", image: "https://images3.alphacoders.com/744/744996.jpg" },
        { name: "Tokushirou Tsurumi", role: "Lieutenant", image: "https://images4.alphacoders.com/744/744997.jpg" }
      ],
      episodesList: [
        { id: 1, title: "Le survivant immortel", description: "Sugimoto entend parler du trésor." },
        { id: 2, title: "L'histoire de l'homme qui tua", description: "Rencontre avec Asirpa." },
        { id: 3, title: "Le Crapaud qui rêvait", description: "Premiers indices sur le trésor." },
        { id: 4, title: "Le Kamuy qui pleure", description: "Les dangers de Hokkaido." }
      ]
    }
  };

  useEffect(() => {
    const loadAnimeData = async () => {
      try {
        setLoading(true);
        
        // Utiliser le mapping pour trouver le bon slug
        const mappedSlug = animeSlugMap[animeSlug] || animeSlug;
        const animeData = animeDatabase[mappedSlug];
        
        if (!animeData) {
          console.log('Anime non trouvé pour le slug:', animeSlug, 'mappé vers:', mappedSlug);
          navigate('/'); // Rediriger si l'anime n'existe pas
          return;
        }

        setAnime(animeData);

        // Charger le statut des favoris
        const status = await favoritesService.checkAnimeFavoriteStatus(animeData.id);
        setIsFavorite(status.isFavorite);
        setIsWatchLater(status.isWatchLater);

      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        toast.error('Erreur lors du chargement de l\'anime');
      } finally {
        setLoading(false);
      }
    };

    loadAnimeData();
  }, [animeSlug, navigate]);

  const handleToggleFavorite = async () => {
    setLoadingFavorite(true);
    try {
      const animeData = {
        animeId: anime.id,
        title: anime.title,
        slug: animeSlug,
        img: anime.image,
        genre: anime.genre,
        year: anime.year
      };

      const result = await favoritesService.toggleAnimeFavorite(animeData);
      
      if (result.success) {
        const newFavoriteStatus = !isFavorite;
        setIsFavorite(newFavoriteStatus);
        
        if (newFavoriteStatus) {
          toast.success('❤️ Ajouté aux favoris !');
        } else {
          toast.info('💔 Retiré des favoris');
        }
        
        favoritesService.invalidateUserCache();
      } else {
        toast.error('❌ Erreur lors de la mise à jour des favoris');
      }
    } catch (error) {
      console.error('💥 Erreur favori anime:', error.message);
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setLoadingFavorite(false);
    }
  };

  const handleToggleWatchLater = async () => {
    setLoadingWatchLater(true);
    try {
      const animeData = {
        animeId: anime.id,
        title: anime.title,
        slug: animeSlug,
        img: anime.image,
        genre: anime.genre,
        year: anime.year
      };

      const result = await favoritesService.toggleWatchLater(animeData);
      
      if (result.success) {
        const newWatchLaterStatus = !isWatchLater;
        setIsWatchLater(newWatchLaterStatus);
        
        if (newWatchLaterStatus) {
          toast.success('🕒 Ajouté à "À regarder" !');
        } else {
          toast.info('⏰ Retiré de "À regarder"');
        }
        
        favoritesService.invalidateUserCache();
      } else {
        toast.error('❌ Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('💥 Erreur watch later:', error.message);
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setLoadingWatchLater(false);
    }
  };

  if (loading) {
    return (
      <div className="flex bg-black text-white h-screen items-center justify-center">
        <div className="text-center">
          <div className="text-2xl mb-4">🔄 Chargement...</div>
          <div className="text-gray-400">Chargement des détails de l'anime</div>
        </div>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="flex bg-black text-white h-screen items-center justify-center">
        <div className="text-center">
          <div className="text-2xl mb-4">❌ Anime non trouvé</div>
          <Link to="/" className="text-orange-500 hover:text-orange-400">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-black text-white min-h-screen">
      <style>{`
        ::-webkit-scrollbar { display: none; }
        html, body { scrollbar-width: none; -ms-overflow-style: none; }
        .hero-section {
          background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('${anime.heroImage}');
          background-size: cover;
          background-position: center;
          min-height: 60vh;
        }
        .info-card {
          background: rgba(20, 20, 20, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .character-card {
          background: rgba(30, 30, 30, 0.8);
          backdrop-filter: blur(5px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .character-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .episode-card {
          background: rgba(30, 30, 30, 0.6);
          backdrop-filter: blur(5px);
          transition: all 0.3s ease;
        }
        .episode-card:hover {
          background: rgba(50, 50, 50, 0.8);
          transform: translateX(5px);
        }
        .tag-badge {
          background: rgba(255, 165, 0, 0.2);
          border: 1px solid rgba(255, 165, 0, 0.5);
          transition: all 0.3s ease;
        }
        .tag-badge:hover {
          background: rgba(255, 165, 0, 0.3);
          transform: scale(1.05);
        }
      `}</style>

      {/* Hero Section */}
      <div className="hero-section flex items-end pb-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-8">
            <img 
              src={anime.image} 
              alt={anime.title}
              className="w-48 h-64 object-cover rounded-lg shadow-2xl"
              onError={(e) => { e.currentTarget.src = `${publicBase}/images/v1.jpg`; }}
            />
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-4">{anime.title}</h1>
              <div className="flex items-center gap-6 mb-4">
                <span className="text-2xl">⭐ {anime.rating}</span>
                <span className="text-lg text-gray-300">{anime.year}</span>
                <span className="text-lg text-gray-300">{anime.episodesCount}</span>
                <span className="px-3 py-1 bg-green-600 rounded-full text-sm">{anime.status}</span>
              </div>
              <div className="flex gap-4 mb-6">
                <button 
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    isFavorite 
                      ? 'bg-red-500 text-white hover:bg-red-600' 
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                  onClick={handleToggleFavorite}
                  disabled={loadingFavorite}
                >
                  {loadingFavorite ? "⏳" : (isFavorite ? "❤️ En favoris" : "🤍 Ajouter aux favoris")}
                </button>
                <button 
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    isWatchLater 
                      ? 'bg-blue-500 text-white hover:bg-blue-600' 
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                  onClick={handleToggleWatchLater}
                  disabled={loadingWatchLater}
                >
                  {loadingWatchLater ? "⏳" : (isWatchLater ? "🕒 À regarder" : "📅 Regarder plus tard")}
                </button>
                <button className="bg-orange-500 hover:bg-orange-600 text-black px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  ▶️ Commencer le visionnage
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {anime.tags.map((tag, index) => (
                  <span key={index} className="tag-badge px-3 py-1 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Synopsis */}
            <div className="info-card rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed">{anime.description}</p>
            </div>

            {/* Trailer */}
            <div className="info-card rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Bande-annonce</h2>
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src={anime.trailer}
                  title={`${anime.title} Trailer`}
                  className="w-full h-96 rounded-lg"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Episodes */}
            <div className="info-card rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Épisodes</h2>
              <div className="space-y-3">
                {anime.episodesList.map((episode) => (
                  <div key={episode.id} className="episode-card rounded-lg p-4 cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center font-bold">
                        {episode.id}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{episode.title}</h3>
                        <p className="text-sm text-gray-400">{episode.description}</p>
                      </div>
                      <button className="text-orange-500 hover:text-orange-400">
                        ▶️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Informations */}
            <div className="info-card rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Informations</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Studio</span>
                  <span className="text-white">{anime.studio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type</span>
                  <span className="text-white">{anime.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Durée</span>
                  <span className="text-white">{anime.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saisons</span>
                  <span className="text-white">{anime.seasons}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Statut</span>
                  <span className="text-white">{anime.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Genre</span>
                  <span className="text-white">{anime.genre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Note</span>
                  <span className="text-white">⭐ {anime.rating}/10</span>
                </div>
              </div>
            </div>

            {/* Personnages */}
            <div className="info-card rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Personnages principaux</h2>
              <div className="space-y-3">
                {anime.characters.map((character, index) => (
                  <div key={index} className="character-card rounded-lg p-3 flex items-center gap-3">
                    <img 
                      src={character.image} 
                      alt={character.name}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => { e.currentTarget.src = `${publicBase}/images/v1.jpg`; }}
                    />
                    <div>
                      <p className="font-semibold text-white">{character.name}</p>
                      <p className="text-xs text-gray-400">{character.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
