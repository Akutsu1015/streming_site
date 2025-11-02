
import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import favoritesService from "./services/favoritesService";

export default function EpisodePlayer() {
  const { slug, ep = "1" } = useParams();
  const navigate = useNavigate();
  const publicBase = process.env.PUBLIC_URL || "";

  const show = {
    title: "VINLAND SAGA",
    poster: `${publicBase}/images/v1.jpg`,
    episodes: [
      { id: 1, title: "Épisode 1", img: `${publicBase}/images/v1.jpg`, qualities: [{ label: "720p", src: `${publicBase}/videos/v1_720.mp4` }, { label: "480p", src: `${publicBase}/videos/v1_480.mp4` }] },
      { id: 2, title: "Épisode 2", img: `${publicBase}/images/v1.jpg`, qualities: [{ label: "720p", src: `${publicBase}/videos/v2_720.mp4` }, { label: "480p", src: `${publicBase}/videos/v2_480.mp4` }] },
      { id: 3, title: "Épisode 3", img: `${publicBase}/images/v1.jpg`, qualities: [{ label: "720p", src: `${publicBase}/videos/v3_720.mp4` }, { label: "480p", src: `${publicBase}/videos/v3_480.mp4` }] },
    ],
  };

  const epNum = Math.max(1, Math.floor(Number(ep) || 1));
  const epIndex = Math.max(0, Math.min(show.episodes.length - 1, epNum - 1));
  const episode = show.episodes[epIndex];

  const videoRef = useRef(null);
  const progressRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [quality, setQuality] = useState(episode.qualities[0]);
  const [theater, setTheater] = useState(false);
  const [isEpisodeFavorite, setIsEpisodeFavorite] = useState(false);
  const [loadingFavorite, setLoadingFavorite] = useState(false);

  useEffect(() => {
    const defaultQuality = episode?.qualities?.[0] ?? null;
    if (defaultQuality) setQuality(defaultQuality);
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.src = defaultQuality?.src || "";
    v.load();
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    v.play().then(() => setPlaying(true)).catch(() => {});
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug, ep]);

  // Charger le statut de favori de l'épisode
  useEffect(() => {
    const loadEpisodeFavoriteStatus = async () => {
      try {
        const status = await favoritesService.checkEpisodeFavoriteStatus(episode.id);
        setIsEpisodeFavorite(status.isFavorite);
      } catch (error) {
        console.error('Error loading episode favorite status:', error);
      }
    };
    loadEpisodeFavoriteStatus();
  }, [episode.id]);

  // Fonction pour toggler le favori de l'épisode
  const handleToggleEpisodeFavorite = async () => {
    setLoadingFavorite(true);
    try {
      const episodeData = {
        episodeId: episode.id,
        animeId: 1, // ID de l'anime (à adapter)
        animeTitle: show.title,
        episodeNumber: epNum,
        episodeTitle: episode.title,
        img: episode.img
      };
      
      const result = await favoritesService.toggleEpisodeFavorite(episodeData);
      if (result.success) {
        setIsEpisodeFavorite(!isEpisodeFavorite);
      }
    } catch (error) {
      console.error('Error toggling episode favorite:', error);
    } finally {
      setLoadingFavorite(false);
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setCurrentTime(v.currentTime);
    const onMeta = () => setDuration(v.duration || 0);
    const onEnd = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("ended", onEnd);
    };
  }, [videoRef, quality]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const onVolumeChange = (val) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    setVolume(val);
    setMuted(val === 0);
  };

  const onSeek = (e) => {
    if (!progressRef.current || !videoRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    videoRef.current.currentTime = pct * (duration || 1);
    setCurrentTime(videoRef.current.currentTime);
  };

  const formatTime = (s) => {
    if (!s || isNaN(s)) return "0:00";
    const mm = Math.floor(s / 60);
    const ss = Math.floor(s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const changeQuality = (q) => {
    const v = videoRef.current;
    if (!v || !q) return;
    const wasPlaying = !v.paused;
    const current = v.currentTime;
    v.pause();
    v.src = q.src;
    setQuality(q);
    v.load();
    v.onloadedmetadata = () => {
      v.currentTime = Math.max(0, current - 0.5);
      if (wasPlaying) v.play().then(() => setPlaying(true)).catch(() => {});
    };
  };

  const toggleFullscreen = async () => {
    const el = document.getElementById("video-wrapper");
    if (!el) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await el.requestFullscreen?.();
  };

  const goToEpisode = (id) => navigate(`/anime/${slug}/episode/${id}`);

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white flex flex-col items-center">
      <style>{`
        ::-webkit-scrollbar { display: none; }
        html, body { scrollbar-width: none; }

        .player-btn {
          background: rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 6px 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all .2s ease;
          backdrop-filter: blur(8px);
        }
        .player-btn:hover { background: rgba(255,255,255,0.18); transform: translateY(-1px); }

        .progress-bar { height: 6px; border-radius: 999px; background: rgba(255,255,255,0.1); cursor: pointer; }
        .progress-filled { height: 100%; border-radius: 999px; background: linear-gradient(90deg,#f97316,#eab308); }

        .episode-thumb { transition: all .18s ease; }
        .episode-thumb:hover { transform: scale(1.04); box-shadow: 0 8px 24px rgba(255,255,255,0.08); }

        .quality-select { background: rgba(255,255,255,0.1); border: none; backdrop-filter: blur(6px); border-radius: 8px; padding: 4px 8px; }
      `}</style>

      <div className="w-full max-w-6xl px-6 pt-24 pb-12">
        <h2 className="text-4xl font-extrabold tracking-tight mb-6">{show.title}</h2>

        <div className={`grid ${theater ? "grid-cols-1" : "grid-cols-3"} gap-8`}>
          {}
          <div id="video-wrapper" className={`${theater ? "col-span-1" : "col-span-2"} relative rounded-2xl overflow-hidden shadow-2xl bg-black`}>
            <video
              ref={videoRef}
              key={quality.src}
              src={quality.src}
              poster={episode.img}
              className="w-full h-[60vh] object-cover"
              playsInline
              preload="metadata"
              onClick={togglePlay}
            />

            {}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4">
              <div className="flex items-center gap-4">
                <button className="player-btn" onClick={togglePlay}>
                  {playing ? "⏸" : "▶️"}
                </button>

                <div className="flex-1">
                  <div ref={progressRef} className="progress-bar" onClick={onSeek}>
                    <div className="progress-filled" style={{ width: `${(currentTime / Math.max(1, duration)) * 100}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <button className="player-btn" onClick={toggleMute}>
                  {muted || volume === 0 ? "🔇" : "🔊"}
                </button>

                <button 
                  className={`player-btn ${isEpisodeFavorite ? 'text-red-500' : 'text-white'}`}
                  onClick={handleToggleEpisodeFavorite}
                  disabled={loadingFavorite}
                  title={isEpisodeFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                >
                  {loadingFavorite ? "⏳" : (isEpisodeFavorite ? "❤️" : "🤍")}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  className="w-20 accent-orange-500"
                />

                <select
                  value={quality.label}
                  onChange={(e) => {
                    const q = episode.qualities.find(q => q.label === e.target.value);
                    if (q) changeQuality(q);
                  }}
                  className="quality-select text-sm"
                >
                  {episode.qualities.map((q) => <option key={q.label}>{q.label}</option>)}
                </select>

                <button className="player-btn" onClick={() => setTheater(!theater)}>🖥️</button>
                <button className="player-btn" onClick={toggleFullscreen}>⛶</button>
              </div>
            </div>
          </div>

          {}
          {!theater && (
            <aside className="col-span-1 space-y-6">
              <div>
                <h3 className="text-sm uppercase tracking-wide text-gray-400 mb-3">Épisodes</h3>
                <div className="flex flex-col gap-3">
                  {show.episodes.map((e, i) => (
                    <button
                      key={e.id}
                      onClick={() => goToEpisode(e.id)}
                      className={`flex gap-3 items-center p-2 rounded-lg transition-all ${i === epIndex ? "bg-white/10" : "hover:bg-white/5"}`}
                    >
                      <div className="w-24 h-14 overflow-hidden rounded-md episode-thumb">
                        <img src={e.img} alt={e.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-sm font-semibold">{e.title}</div>
                        <div className="text-xs text-gray-400">24m</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-400 mb-2">Commentaires</h4>
                <p className="text-gray-500 text-sm">blabla</p>
              </div>
            </aside>
          )}
        </div>

        {}
        <div className="mt-8 border-t border-white/10 pt-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Saison 1 • {episode.title}</p>
            <p className="text-gray-200 font-medium">blabla</p>
          </div>
          
        </div>
      </div>
    </div>
  );
}
