
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import VinlandSagaUI from "./VinlandSagaUI";
import AnimeDetail from "./AnimeDetail";
import AnimeLibraryDetail from "./AnimeLibraryDetail";
import ProfilePage from "./ProfilePage";
import EpisodePlayer from "./EpisodePlayer";
import SearchPage from "./SearchPage";
import FavoritesPage from "./FavoritesPage"; 


function ScrollWrapper({ children }) {
  const [alpha, setAlpha] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const notifCount = 3;

  useEffect(() => {
    
    setAlpha(0);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    let raf = null;
    const MAX_SCROLL = 160;
    const opts = { passive: true, capture: true };

    function handleScrollEvent(e) {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        let st = 0;
        try {
          const target = e?.target;
          if (target && target instanceof Element && typeof target.scrollTop === "number") {
            st = target === document || target === document.body || target === document.documentElement
              ? window.scrollY || document.documentElement.scrollTop
              : target.scrollTop;
          } else {
            st = window.scrollY || document.documentElement.scrollTop;
          }
        } catch {
          st = window.scrollY || document.documentElement.scrollTop;
        }

        const next = Math.max(0, Math.min(1, st / MAX_SCROLL));
        setAlpha(prev => (Math.abs(prev - next) < 0.01 ? prev : Math.round(next * 100) / 100));
        raf = null;
      });
    }

    window.addEventListener("scroll", handleScrollEvent, opts);
    document.addEventListener("scroll", handleScrollEvent, opts);
    handleScrollEvent({ target: document.scrollingElement || document.documentElement });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScrollEvent, opts);
      document.removeEventListener("scroll", handleScrollEvent, opts);
    };
  }, []);

  const blurClass = alpha > 0.02 ? "backdrop-blur-sm" : "";
  const overlayStyle = {
    background: alpha > 0
      ? `linear-gradient(to bottom, rgba(0,0,0,0.80), rgba(0,0,0,0)) , rgba(0,0,0,${alpha})`
      : "linear-gradient(to bottom, rgba(0,0,0,0.80), rgba(0,0,0,0))",
    pointerEvents: "none",
    transition: "background 160ms linear",
  };

  const navItems = [
    { label: "Accueil", to: "/" },
    { label: "❤️", to: "/favoris" },
    { label: "🔍", to: "/recherche" },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white ">
      
      <header className="fixed top-0 left-0 right-0 z-50 h-20">
        <div
          className={`absolute inset-0 transition-[backdrop-filter] duration-200 ease-linear ${blurClass}`}
          style={overlayStyle}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="flex items-center h-20 px-5 sm:px-8">
            <div className="flex items-center flex-shrink-0">
              <Link to="/" className="inline-flex items-center">
                <img src="/images/logo.png" alt="Logo" className="w-20 h-auto" />
              </Link>
            </div>

            
            <nav aria-label="Primary" className="hidden md:flex flex-1 justify-center items-center">
              <div className="flex space-x-8">
                {navItems.map(item => (
                  <NavLink key={item.label} to={item.to} end={item.to === "/"}>
                    {({ isActive }) => (
                      <div
                        className={`group relative inline-flex flex-col items-center px-6 py-3 text-[1.15rem] transition-colors duration-150 ${
                          isActive ? "text-white font-semibold" : "text-gray-200"
                        }`}
                        aria-label={item.label}
                      >
                        <span className="pointer-events-none">{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-1 bg-blue-500 rounded-full transition-all duration-250 ${
                            isActive ? "w-11/12" : "w-0 group-hover:w-11/12"
                          }`}
                        />
                      </div>
                    )}
                  </NavLink>
                ))}
              </div>
            </nav>

            
            <div className="ml-auto flex items-center space-x-4 pr-4 sm:pr-6">
              <button
                type="button"
                aria-label="Recherche"
                className="flex items-center p-3 rounded-md text-white hover:text-blue-400 hover:bg-blue-500/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition"
                onClick={() => navigate("/recherche")}
              >
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
                  />
                </svg>
              </button>

              <div className="relative">
                <button
                  type="button"
                  aria-label="Notifications"
                  className="hidden sm:inline-flex items-center p-3 rounded-full text-white hover:text-blue-400 hover:bg-blue-500/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition"
                >
                  <div className="relative">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      />
                    </svg>

                    {notifCount > 0 && (
                      <span
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-500 text-white text-[9px] font-semibold flex items-center justify-center leading-none"
                        aria-label={`${notifCount} nouvelles notifications`}
                      >
                        {notifCount > 99 ? "99+" : notifCount}
                      </span>
                    )}
                  </div>
                </button>
              </div>

              <Link
                to="/profil"
                className="inline-flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                aria-label="Profil"
              >
                <img
                  src="/images/avatar_profile.png"
                  alt="Profil"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </Link>
            </div>
          </div>
        </div>
      </header>

     
      <main>
        {children}
      </main>
      
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollWrapper>
        <Routes>
          <Route path="/" element={<VinlandSagaUI />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/recherche" element={<SearchPage />} />
          <Route path="/favoris" element={<FavoritesPage />} />
          <Route path="/anime/:slug" element={<AnimeDetail />} />
          <Route path="/anime/:slug/episode/:ep" element={<EpisodePlayer />} />
          <Route path="/anime-library/:animeSlug" element={<AnimeLibraryDetail />} />
        </Routes>
      </ScrollWrapper>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </Router>
  );
}
