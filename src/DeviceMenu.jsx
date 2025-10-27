
import React, { useState, useEffect } from "react";



const SEP = { borderTop: "1px solid rgba(255,255,255,0.06)" };

const sampleDevices = [
  {
    id: "d1",
    title: "iphone 16",
    subtitle: "Iphone 16 de s_o",
    location: "Iowa, Altoona, United States",
    activatedAt: "2025-07-16",
    lastUsed: "2025-11-10",
    type: "phone",
  },
  {
    id: "d2",
    title: "Playstation 5",
    subtitle: "PS5-483",
    location: "Iowa, Altoona, United States",
    activatedAt: "2025-07-16",
    lastUsed: "2025-11-13",
    type: "gamepad",
  },
  {
    id: "d3",
    title: "Chrome on Windows",
    subtitle: "PC",
    location: "Iowa, Altoona, United States",
    activatedAt: "2025-07-16",
    lastUsed: "2025-11-13",
    type: "desktop",
  },
];

export default function DeviceMenu() {
  const [devices, setDevices] = useState(sampleDevices);
  const [processing, setProcessing] = useState(null); 
  const [toast, setToast] = useState(null);

  
  const [confirmState, setConfirmState] = useState({
    open: false,
    mode: null, 
    targetId: null,
    message: "",
  });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const openConfirm = ({ mode, targetId = null, message }) =>
    setConfirmState({ open: true, mode, targetId, message });

  const closeConfirm = () =>
    setConfirmState({ open: false, mode: null, targetId: null, message: "" });

  async function disconnectDevice(id) {
    setProcessing(id);
    
    await new Promise((r) => setTimeout(r, 700));
    setDevices((d) => d.filter((x) => x.id !== id));
    setProcessing(null);
    setToast("Appareil déconnecté.");
  }

  async function disconnectAll() {
    setProcessing("all");
    await new Promise((r) => setTimeout(r, 900));
    setDevices([]);
    setProcessing(null);
    setToast("Tous les appareils ont été déconnectés.");
  }

  
  const handleConfirmYes = async () => {
    if (confirmState.mode === "single" && confirmState.targetId) {
      const id = confirmState.targetId;
      closeConfirm();
      await disconnectDevice(id);
    } else if (confirmState.mode === "all") {
      closeConfirm();
      await disconnectAll();
    } else {
      closeConfirm();
    }
  };

  const handleConfirmNo = () => {
    closeConfirm();
  };

  const handleOverlayClick = () => {
    closeConfirm();
  };

  return (
    <div className="max-w-4xl">
      {}
      <h2 className="text-lg font-semibold mb-4">Appareils connectés :</h2>

      <div className="flex items-start gap-4 mb-6">
        <div className="text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 17h.01" />
          </svg>
        </div>
        <div className="text-xs text-gray-400 leading-tight">
          <strong className="text-gray-200">Remarque :</strong> Si un appareil apparaît ci-dessous et vous ne le connaissez pas, veuillez changer de mot de passe immédiatement !
        </div>
      </div>

      {}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-gray-400">
          {devices.length > 0 ? `${devices.length} appareil(s) connecté(s)` : "Aucun appareil connecté"}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              openConfirm({
                mode: "all",
                message: "Voulez-vous vraiment déconnecter tous les appareils ?",
              })
            }
            disabled={devices.length === 0 || processing === "all"}
            className={`px-3 py-2 rounded-md text-sm font-medium ${devices.length > 0 ? "bg-neutral-800 hover:bg-neutral-700 text-gray-100" : "bg-neutral-900 text-gray-500 cursor-not-allowed"}`}
          >
            {processing === "all" ? "..." : "Déconnecter tout"}
          </button>
        </div>
      </div>

      {}
      <div className="bg-black rounded-md overflow-hidden">
        {devices.map((dev, idx) => (
          <div key={dev.id} className="">
            {}
            <div className="flex items-center px-4 py-6">
              {}
              <div className="flex-1">
                <div className="text-xs text-gray-400">{dev.title}</div>
                <div className="text-lg text-gray-100 font-semibold mb-2">{dev.subtitle}</div>

                <div className="text-sm text-gray-400">
                  <div className="mb-1"><span className="text-gray-500">Localisation :</span> <span className="text-gray-100">{dev.location}</span></div>
                  <div className="mb-1"><span className="text-gray-500">Date d'activation :</span> <span className="text-gray-100">{formatDate(dev.activatedAt)}</span></div>
                  <div><span className="text-gray-500">Dernière utilisation :</span> <span className="text-gray-100">{formatDate(dev.lastUsed)}</span></div>
                </div>
              </div>

              {}
              <div className="flex flex-col items-end ml-6 space-y-3">
                <DeviceIcon type={dev.type} />
                <button
                  onClick={() =>
                    openConfirm({
                      mode: "single",
                      targetId: dev.id,
                      message: `Déconnecter ${dev.subtitle} ?`,
                    })
                  }
                  disabled={processing === dev.id}
                  className={`px-3 py-2 rounded-md text-sm ${processing === dev.id ? "bg-neutral-800 text-gray-400 cursor-not-allowed" : "bg-neutral-900 hover:bg-neutral-800 text-gray-100"}`}
                >
                  {processing === dev.id ? "..." : "Déconnecter"}
                </button>
              </div>
            </div>

            {}
            {idx !== devices.length - 1 && <div style={SEP} />}
          </div>
        ))}

        {}
        {devices.length === 0 && (
          <div className="px-4 py-8 text-center text-gray-500">
            Aucun appareil enregistré pour ce compte.
          </div>
        )}
      </div>

      {}
      {confirmState.open && (
        <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60" onClick={handleOverlayClick} />

          <div className="relative max-w-md w-full bg-neutral-900 rounded-md border border-neutral-800 p-6 z-70">
            <h3 className="text-md font-semibold text-gray-100 mb-2">Confirmation</h3>
            <p className="text-sm text-gray-300 mb-6">{confirmState.message}</p>

            <div className="flex justify-end gap-3">
              <button
                onClick={handleConfirmNo}
                className="px-4 py-2 rounded-md text-sm text-gray-300 hover:bg-neutral-800"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmYes}
                className="px-4 py-2 rounded-md text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-neutral-900 text-gray-100 px-4 py-2 rounded shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}



function formatDate(d) {
  try {
    const dt = new Date(d);
    return dt.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch {
    return d;
  }
}

function DeviceIcon({ type }) {
  const commonProps = { className: "w-12 h-12 text-gray-400", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5 };
  if (type === "phone") {
    return (
      <svg {...commonProps} xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="2.5" width="12" height="19" rx="2" />
        <circle cx="12" cy="18" r="0.6" fill="currentColor" />
      </svg>
    );
  }
  if (type === "gamepad") {
    return (
      <svg {...commonProps} xmlns="http://www.w3.org/2000/svg">
        <path d="M3 10c0 3 1.5 6 4 6h10c2.5 0 4-3 4-6 0-3-2-5-4.5-5H7.5C5 5 3 7 3 10z" />
        <circle cx="8.5" cy="11" r="0.8" fill="currentColor" />
        <circle cx="15.5" cy="11" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg {...commonProps} xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="14" height="10" rx="1.2" />
      <rect x="19" y="8" width="2.5" height="6" rx="0.6" />
      <path d="M7 18h6" />
    </svg>
  );
}
