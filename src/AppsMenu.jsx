
import React, { useState, useEffect } from "react";



const SEP = { borderTop: "1px solid rgba(255,255,255,0.06)" };

const initialApps = [
  {
    id: "discord",
    name: "Discord",
    description:
      "En liant votre compte à Discord, vous partagerez votre activité et vos amis pourront vous rejoindre directement depuis votre profil.",
    connected: false,
    iconType: "discord",
    
  },
];

export default function ApplicationsConnectees({
  bannerUrl = "/images/banner.jpg", 
  bannerAsset = null,
  logoUrl = "/images/discord.jpg", 
  logoAsset = null,
  appsOverride = null,
}) {
  const [apps, setApps] = useState(appsOverride ?? initialApps);
  const [loadingId, setLoadingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmState, setConfirmState] = useState({ open: false, targetId: null, message: "" });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const simulateConnect = async (id) => {
    setLoadingId(id);
    await new Promise((r) => setTimeout(r, 800));
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, connected: true } : a)));
    setLoadingId(null);
    setToast("Connexion effectuée.");
  };

  const simulateDisconnect = async (id) => {
    setLoadingId(id);
    await new Promise((r) => setTimeout(r, 700));
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, connected: false } : a)));
    setLoadingId(null);
    setToast("Application déconnectée.");
  };

  const openConfirm = ({ id, message }) => setConfirmState({ open: true, targetId: id, message });
  const closeConfirm = () => setConfirmState({ open: false, targetId: null, message: "" });

  async function handleConfirmYes() {
    const id = confirmState.targetId;
    closeConfirm();
    if (!id) return;
    await simulateDisconnect(id);
  }

  
  const resolvedBanner = bannerAsset ?? bannerUrl;
  const bannerStyle = resolvedBanner
    ? { backgroundImage: `url(${resolvedBanner})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { background: "linear-gradient(90deg, rgba(17,17,17,1), rgba(34,34,34,1))" };

  const resolvedLogo = logoAsset ?? logoUrl;

  return (
    <div className="max-w-4xl">
      <h2 className="text-lg font-semibold mb-4">Applications connectées :</h2>

      <p className="text-sm text-gray-400 mb-6">
        Gérez les applications tierces connectées à votre compte. Si vous déconnectez une application,
        l’accès depuis celle-ci sera immédiatement révoqué.
      </p>

      {}
      <div className="bg-black rounded-md overflow-hidden border border-transparent">
        {apps.map((app, idx) => (
          <div key={app.id}>
            <div className="flex items-center gap-6 px-6 py-6">
              
              <div
                className={`w-[100px] h-[100px] rounded-full overflow-hidden flex-shrink-0 ${!(app.iconImage ?? resolvedLogo) ? "flex items-center justify-center bg-neutral-900" : ""}`}
                aria-hidden
              >
                {app.iconImage ? (
                  <img src={app.iconImage} alt={`${app.name} icon`} className="w-full h-full object-cover block" />
                ) : resolvedLogo ? (
                  
                  <img src={resolvedLogo} alt={`${app.name} logo`} className="w-full h-full object-cover block" />
                ) : (
                  
                  <div className="flex items-center justify-center w-full h-full">
                    <AppIcon type={app.iconType} />
                  </div>
                )}
              </div>

              {}
              <div className="flex-1 min-w-0">
                <div className="text-base font-semibold text-gray-100 truncate">{app.name}</div>
                <div className="text-sm text-gray-400 mt-2 max-w-2xl leading-tight">{app.description}</div>
              </div>

              {}
              <div className="flex-shrink-0">
                {app.connected ? (
                  <div className="flex flex-col items-end space-y-3">
                    <div className="text-sm text-green-400">Connecté</div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => openConfirm({ id: app.id, message: `Voulez-vous déconnecter ${app.name} ?` })}
                        disabled={loadingId === app.id}
                        className={`px-4 py-2 rounded-md text-sm ${
                          loadingId === app.id ? "bg-neutral-800 text-gray-400 cursor-not-allowed" : "bg-neutral-900 hover:bg-neutral-800 text-gray-100"
                        }`}
                      >
                        {loadingId === app.id ? "..." : "Déconnecter"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-end space-y-3">
                    <div className="text-sm text-gray-500">Non connecté</div>
                    <button
                      onClick={() => simulateConnect(app.id)}
                      disabled={loadingId === app.id}
                      className={`px-4 py-2 rounded-md text-sm font-medium ${
                        loadingId === app.id ? "bg-neutral-800 text-gray-400 cursor-not-allowed" : "bg-transparent border border-blue-600 text-blue-200 hover:bg-blue-600/5"
                      }`}
                    >
                      {loadingId === app.id ? "..." : "Connexion"}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {idx !== apps.length - 1 && <div style={SEP} />}
          </div>
        ))}
      </div>

      {}
      <div className="mt-8">
        <div className="w-full rounded-md border border-neutral-700 overflow-hidden flex items-stretch">
          <div className="flex-1 min-h-[140px] flex items-center justify-start p-6" style={bannerStyle}>
            {resolvedLogo ? (
              <div className="w-48 h-28 flex items-center justify-center bg-black/20 rounded overflow-hidden">
                <img src={resolvedLogo} alt="logo preview" className="object-contain w-full h-full" />
              </div>
            ) : (
              <div className="w-48 h-28 bg-neutral-800/40 rounded" />
            )}
          </div>

          <div className="w-96 bg-black/70 p-8 flex flex-col items-center justify-center border-l border-neutral-700">
            <div className="text-4xl font-bold text-white mb-3">A</div>
            <div className="text-sm text-gray-300 mb-4 text-center">Rejoignez-nous directement sur Discord</div>
            <button
              onClick={() => setToast("Redirection vers Discord (simulation)...")}
              className="px-4 py-2 rounded-md text-sm font-semibold bg-transparent border border-blue-600 text-blue-200 hover:bg-blue-600/5"
            >
              Rejoignez
            </button>
          </div>
        </div>
      </div>

      {}
      {confirmState.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60" onClick={closeConfirm} />
          <div className="relative max-w-md w-full bg-neutral-900 rounded-md border border-neutral-800 p-6 z-60">
            <h3 className="text-md font-semibold text-gray-100 mb-2">Confirmation</h3>
            <p className="text-sm text-gray-300 mb-6">{confirmState.message}</p>
            <div className="flex justify-end gap-3">
              <button onClick={closeConfirm} className="px-4 py-2 rounded-md text-sm text-gray-300 hover:bg-neutral-800">
                Annuler
              </button>
              <button onClick={handleConfirmYes} className="px-4 py-2 rounded-md text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white">
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {}
      {toast && <div className="fixed bottom-6 right-6 bg-neutral-900 text-gray-100 px-4 py-2 rounded shadow-lg z-60">{toast}</div>}
    </div>
  );
}



function AppIcon({ type }) {
  const baseProps = { className: "w-10 h-10 text-gray-300", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" };

  if (type === "discord") {
    return (
      <svg {...baseProps} fill="currentColor" aria-hidden>
        <path
          d="M20.317 4.369A19.791 19.791 0 0016.991 3c-.211.374-.447.86-.61 1.236-1.93-.289-3.874-.289-5.77 0-.163-.38-.413-.86-.624-1.237A19.736 19.736 0 003.68 4.37C.29 9.102-.666 13.71.088 18.23 4.363 20.544 8.07 21.5 11.904 21.5c3.81 0 7.526-.956 11.82-3.27.77-4.59-.296-9.2-3.41-13.86zM8.55 15.02c-1.14 0-2.05-1.03-2.05-2.3 0-1.267.92-2.3 2.05-2.3 1.16 0 2.06 1.03 2.03 2.3 0 1.27-.87 2.3-2.03 2.3zm6.9 0c-1.14 0-2.05-1.03-2.05-2.3 0-1.267.92-2.3 2.05-2.3 1.16 0 2.06 1.03 2.03 2.3 0 1.27-.87 2.3-2.03 2.3z"
          opacity="0.9"
        />
      </svg>
    );
  }

  return (
    <svg {...baseProps} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" fill="none" />
    </svg>
  );
}
