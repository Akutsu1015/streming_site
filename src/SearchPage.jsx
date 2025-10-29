import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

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

  const goToAnime = (slug) => {
    navigate(`/anime/${slug}`);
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
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.9, 0.3, 1);
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255,255,255,0.03);
        }
        .anime-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 50px rgba(0,0,0,0.6);
        }
        .anime-card img {
          transition: transform 0.3s ease;
        }
        .anime-card:hover img {
          transform: scale(1.1);
        }

        .search-icon {
          position: absolute;
          left: 24px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255,255,255,0.4);
        }
        .search-wrapper {
          position: relative;
        }
        .search-wrapper .search-input {
          padding-left: 60px;
        }
      `}</style>

      <div className="pt-28 px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Recherche
          </h1>
          <p className="text-gray-400 text-lg">Trouvez votre prochain anime préféré</p>
        </div>

        {/* Search Bar */}
        <div className="search-wrapper mb-8">
          <svg className="search-icon w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher un anime..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-btn ${activeFilter === filter.id ? "active" : ""}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">
            {searchQuery ? `Résultats pour "${searchQuery}"` : "Tous les animes"}
            <span className="text-gray-500 text-lg ml-3">({filteredAnimes.length})</span>
          </h2>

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
                  onClick={() => goToAnime(anime.slug)}
                  className="anime-card"
                >
                  <div className="relative overflow-hidden bg-gray-800">
                    <img
                      src={anime.img}
                      alt={anime.title}
                      className="w-full h-72 object-cover"
                      onError={(e) => { e.currentTarget.src = `${publicBase}/images/cover_placeholder.jpg`; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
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
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
