
import React from "react";
import { useNavigate } from "react-router-dom";

export default function VinlandSagaUI() {
  const navigate = useNavigate();

  const goToDetail = (slug = "vinland-saga") => {
    navigate(`/anime/${slug}`);
  };

  const resumeList = [
    { img: "/images/thumb_tsukimichi.jpg", title: "TSUKIMICHI", ep: "Épisode 5", slug: "tsukimichi" },
    { img: "/images/thumb_kaiju8.jpg", title: "Kaiju No. 8", ep: "Épisode 3", slug: "kaiju-8" },
  ];

  return (
    <div className="flex bg-black text-white h-screen overflow-y-auto">
      <style>
        {`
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
            transition: transform .14s cubic-bezier(.2,.9,.3,1), box-shadow .14s ease, background .12s ease;
            box-shadow: 0 6px 18px rgba(0,0,0,0.2);
            border: none;
          }
          .btn-secondary:hover {
            transform: translateY(-3px) scale(1.015);
            background: rgba(107,114,128,0.78);
            box-shadow: 0 14px 34px rgba(0,0,0,0.36);
          }

          .card-hover { transition: transform .14s cubic-bezier(.2,.9,.3,1); }
          .card-hover:hover { transform: translateY(-6px) scale(1.03); }

          .overlay-close {
            position: absolute;
            top: 6px;
            right: 6px;
            background: rgba(0,0,0,0.7);
            width: 20px;
            height: 20px;
            border-radius: 999px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            transition: background .12s ease, transform .12s ease;
            cursor: pointer;
          }
          .overlay-close:hover { background: #f97316; transform: scale(1.06); }
        `}
      </style>

      <div className="flex-1 flex flex-col bg-gradient-to-b from-gray-800 to-black">
        {}
        <div
          className="w-full flex flex-col min-h-[100vh] mb-32"
          style={{
  backgroundImage: `
    linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 15%, rgba(0,0,0,0) 40%),
    linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 25%, rgba(0,0,0,0) 60%),
    linear-gradient(to bottom, rgba(0,0,0,0) 20%, rgba(0,0,0,1) 100%),

    url('/images/hero_vinland_saga.jpg')
  `,
  backgroundSize: "100%",
  backgroundPosition: "center 100%",
  backgroundRepeat: "no-repeat",
}}

        >
          <div className="p-10 pt-40"> {}
            <img src="/images/vinland_logo.png" alt="Vinland Saga Logo" className="w-[500px] mb-6" />

            <p className="max-w-xl text-gray-300 mb-6">
              Depuis qu'Askeladd, un chef de guerre fourbe et sans honneur, a tué son père lorsqu'il était enfant,
              Thorfinn le suit partout dans le but de se venger. Mais bien qu'il soit devenu un guerrier fort,
              il ne parvient toujours pas à le vaincre.
            </p>

            <div className="flex space-x-4 mb-10">
              <button
                onClick={() => goToDetail("vinland-saga")}
                className="btn-primary"
              >
                Regarder
              </button>
              <button
                onClick={() => goToDetail("vinland-saga")}
                className="btn-secondary"
              >
                Plus d'info
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold">Reprendre votre lecture</h2>
              <div className="flex space-x-4">
                {resumeList.map((anime, i) => (
                  <div
                    key={i}
                    onClick={() => goToDetail(anime.slug)}
                    className="flex flex-col w-52 cursor-pointer card-hover"
                  >
                    <div className="relative bg-gray-700 rounded-lg overflow-hidden">
                      <img src={anime.img} alt={anime.title} className="w-full h-28 object-cover" />
                      <div className="overlay-close" onClick={(e) => e.stopPropagation()}>✕</div>
                    </div>
                    <div className="mt-2">
                      <p className="font-bold text-white">{anime.title}</p>
                      <p className="text-gray-400 text-sm">3 épisodes restants</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="p-10 space-y-10 bg-black">
          <Section title="Pour vous" onItemClick={goToDetail} />
          <Section title="En cours" onItemClick={goToDetail} />
          <Section title="Les pépites" onItemClick={goToDetail} />

          <div className="text-center mt-10 mb-10">
            <p className="text-gray-400 mb-4">Vous n'avez pas trouvé votre bonheur ?</p>
            <button className="btn-primary" onClick={() => console.log("Search clicked")}>
              Recherche
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, onItemClick = () => {} }) {
  const items = new Array(6).fill({
    img: "/images/cover_placeholder.jpg",
    title: "Uma Musume",
    slug: "uma-musume",
  });

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-6 gap-4">
        {items.map((it, i) => (
          <div
            key={i}
            onClick={() => onItemClick(it.slug)}
            className="flex flex-col w-40 cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="bg-gray-700 rounded-lg overflow-hidden">
              <img src={it.img} alt={it.title} className="w-full h-56 object-cover" />
            </div>
            <div className="mt-2">
              <p className="font-bold text-white">{it.title}</p>
              <p className="text-gray-400 text-sm">12 épisodes restants</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
