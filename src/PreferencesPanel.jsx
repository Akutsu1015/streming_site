
import React, { useState, useEffect, useRef } from "react";



const SECTION_BAR = "border-t border-neutral-800 pt-6";
const SECTION_NOBAR = "pt-0";

export default function PreferencesPanel() {
  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = localStorage.getItem("prefs_v2");
      return raw
        ? JSON.parse(raw)
        : {
            videoLang: "Français",
            subtitleLang: "Français",
            quality: "Auto",
            autoplay: "Oui",
            friendsJoin: "Oui",
            recommendations: "Oui",
            matureWarning: "Oui",
            siteColor: "Défaut (bleu)",
          };
    } catch {
      return {
        videoLang: "Français",
        subtitleLang: "Français",
        quality: "Auto",
        autoplay: "Oui",
        friendsJoin: "Oui",
        recommendations: "Oui",
        matureWarning: "Oui",
        siteColor: "Défaut (bleu)",
      };
    }
  });

  useEffect(() => {
    localStorage.setItem("prefs_v2", JSON.stringify(prefs));
  }, [prefs]);

  const set = (k, v) => setPrefs((p) => ({ ...p, [k]: v }));

  return (
    <div className="w-full max-w-5xl mx-auto text-sm text-gray-200">
      {}
      <div className="mb-6">
        <div className="text-xs text-gray-400">Vos préférences :</div>
      </div>

      {}
      <div className="grid grid-cols-2 gap-10">
        {}
        <div className="space-y-6">
          {}
          <section className={SECTION_NOBAR}>
            <h3 className="text-sm text-gray-400 mb-4 font-medium">Langages :</h3>
            <div className="grid grid-cols-2 gap-6">
              <FormField label="Langages vidéos">
                <OverlayDropdown
                  value={prefs.videoLang}
                  onChange={(v) => set("videoLang", v)}
                  options={["Français", "Anglais", "Japonais"]}
                />
              </FormField>

              <FormField label="Langages sous-titres/SME">
                <OverlayDropdown
                  value={prefs.subtitleLang}
                  onChange={(v) => set("subtitleLang", v)}
                  options={["Français", "Anglais"]}
                />
              </FormField>
            </div>
          </section>

          {}
          <section className={SECTION_BAR}>
            <h3 className="text-sm text-gray-400 mb-4 font-medium">Optimisation :</h3>
            <div className="grid grid-cols-2 gap-6">
              <FormField label="Qualité vidéo">
                <OverlayDropdown
                  value={prefs.quality}
                  onChange={(v) => set("quality", v)}
                  options={["Auto", "1080p", "720p", "480p"]}
                />
              </FormField>

              <FormField label="Lecture automatique">
                <OverlayDropdown
                  value={prefs.autoplay}
                  onChange={(v) => set("autoplay", v)}
                  options={["Oui", "Non"]}
                />
              </FormField>
            </div>
          </section>

          {}
          <section className={SECTION_BAR}>
            <h3 className="text-sm text-gray-400 mb-4 font-medium">Avertissement :</h3>
            <div className="grid grid-cols-2 gap-6">
              <FormField label="Public averti">
                <OverlayDropdown
                  value={prefs.matureWarning}
                  onChange={(v) => set("matureWarning", v)}
                  options={["Oui", "Non"]}
                />
              </FormField>

              <FormField label="Doublage non disponible">
                <OverlayDropdown
                  value={"Oui"}
                  onChange={() => {}}
                  options={["Oui", "Non"]}
                />
              </FormField>
            </div>
          </section>
        </div>

        {}
        <div className="space-y-6">
          {}
          <section className={SECTION_NOBAR}>
            <h3 className="text-sm text-gray-400 mb-4 font-medium">Vie privé :</h3>
            <div className="grid grid-cols-2 gap-6">
              <FormField label="Vous accordez le droit à vos amis">
                <OverlayDropdown
                  value={prefs.friendsJoin}
                  onChange={(v) => set("friendsJoin", v)}
                  options={["Oui", "Non"]}
                />
              </FormField>

              <FormField label="Recommandations">
                <OverlayDropdown
                  value={prefs.recommendations}
                  onChange={(v) => set("recommendations", v)}
                  options={["Oui", "Non"]}
                />
              </FormField>
            </div>
          </section>

          {}
          <section className={SECTION_BAR}>
            <h3 className="text-sm text-gray-400 mb-4 font-medium">Recommandations :</h3>
            <div className="grid grid-cols-2 gap-6">
              <FormField label="Autoriser le suivi d'activité">
                <OverlayDropdown
                  value={prefs.recommendations}
                  onChange={(v) => set("recommendations", v)}
                  options={["Oui", "Non"]}
                />
              </FormField>

              <FormField label="Couleur du site">
                <OverlayDropdown
                  value={prefs.siteColor}
                  onChange={(v) => set("siteColor", v)}
                  options={["Défaut (bleu)", "Orange", "Rouge", "Violet"]}
                />
              </FormField>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}



function FormField({ label, children }) {
  return (
    <div>
      <label className="block text-xs text-gray-400 mb-2">{label}</label>
      {children}
    </div>
  );
}



function OverlayDropdown({ value, onChange, options = [] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  
  useEffect(() => {
    function handleDoc(e) {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleDoc);
    return () => document.removeEventListener("mousedown", handleDoc);
  }, []);

  
  useEffect(() => {
    function onKey(e) {
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full">
      {}
      <div className="flex items-center bg-black rounded px-3 py-2 text-sm border border-transparent">
        {}
        <div className="flex-1 text-gray-100 font-semibold">{value}</div>

        {}
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((s) => !s);
          }}
          className="ml-3 flex items-center justify-center w-8 h-8 rounded hover:bg-neutral-900 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {}
      {open && (
        <div
          role="listbox"
          aria-activedescendant={value}
          className="absolute left-0 top-full mt-2 w-full bg-black rounded-md shadow-lg z-50 border border-neutral-700"
          style={{ boxShadow: "0 6px 20px rgba(0,0,0,0.6)" }}
        >
          {options.map((o, i) => (
            <div key={o} className="">
              {}
              {i !== 0 && <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />}

              <button
                type="button"
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-sm text-gray-100 hover:bg-neutral-900 focus:bg-neutral-900 flex items-center justify-between"
              >
                <span className="font-medium">{o}</span>
                {o === value && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
