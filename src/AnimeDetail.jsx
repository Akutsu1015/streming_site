import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AnimeDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("episodes");

  const publicBase = process.env.PUBLIC_URL || "";

  const data = {
    title: "VINLAND SAGA",
    logo: `${publicBase}/images/vinland_logo.png`,
    hero: `${publicBase}/images/hero_vinland_saga.jpg`,
    description:
      "Depuis qu'Askeladd, un chef de guerre fourbe et sans honneur, a tué son père lorsqu'il était enfant, Thorfinn le suit partout dans le but de se venger. Mais bien qu'il soit devenu un guerrier redoutable, il ne parvient toujours pas à le vaincre.",
    tags: ["Action", "Dark Fantasy", "Horreur", "+2"],
    
    episodes: [
      { id: 1, img: `${publicBase}/images/v1.jpg`, title: "Épisode 1", video: `${publicBase}/videos/v1.mp4` },
      { id: 2, img: `${publicBase}/images/v1.jpg`, title: "Épisode 2", video: `${publicBase}/videos/v2.mp4` },
      { id: 3, img: `${publicBase}/images/v1.jpg`, title: "Épisode 3", video: `${publicBase}/videos/v3.mp4` },
      { id: 4, img: `${publicBase}/images/v1.jpg`, title: "Épisode 4", video: `${publicBase}/videos/v4.mp4` },
    ],
  };

  const safeSlug = slug || "vinland-saga";

  const goToEpisode = (episodeId) => {
    navigate(`/anime/${safeSlug}/episode/${episodeId}`);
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
              <button className="btn-secondary">Favoris</button>
            </div>

            <div className="flex gap-8 pb-4 overflow-x-auto mb-6 max-w-full">
              {["episodes", "similaires", "avis"].map((tab) => (
                <div
                  key={tab}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveTab(tab)}
                  onKeyDown={(e) => e.key === "Enter" && setActiveTab(tab)}
                  className={`tab ${activeTab === tab ? "active text-white" : "text-gray-400"}`}
                >
                  {tab === "episodes" ? "Episodes" : tab === "similaires" ? "Titres similaires" : "Avis"}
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
                        className="episode-card w-64 flex-shrink-0 snap-start"
                        onClick={() => goToEpisode(ep.id)}
                      >
                        <div className="thumb h-40 rounded-lg">
                          <img
                            src={ep.img}
                            alt={ep.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.src = `${publicBase}/images/v1.jpg`; }}
                          />
                        </div>
                        <p className="ep-title">{ep.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "similaires" && (
                <div className="flex gap-6 overflow-x-auto pb-4 scroll-pl-8 snap-x">
                  <div className="flex gap-6 min-w-max">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="episode-card w-64 flex-shrink-0 snap-start">
                        <div className="thumb h-44 bg-gray-700 rounded-lg overflow-hidden cursor-pointer">
                          <img src={`${publicBase}/images/v1.jpg`} alt={`sim ${i}`} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-2">
                          <p className="card-title font-semibold text-white">Titre similaire {i}</p>
                        </div>
                      </div>
                    ))}
                  </div>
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
