import React, { useState } from "react";

export default function ChangePasswordForm() {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validNew =
    newPass === confirmPass && oldPass.length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!oldPass || !newPass || !confirmPass) {
      setError("Tous les champs sont requis.");
      return;
    }

    if (newPass !== confirmPass) {
      setError("Les nouveaux mots de passe ne correspondent pas.");
      return;
    }

    
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800)); 
      
      setSuccess("Mot de passe changé avec succès.");
      setOldPass("");
      setNewPass("");
      setConfirmPass("");
    } catch (err) {
      setError("Erreur lors du changement du mot de passe.");
    } finally {
      setLoading(false);
    }
  };

  const Eye = ({ open }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      {open ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7s-8.268-2.943-9.542-7z" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a10.05 10.05 0 012.223-3.764M3 3l18 18" />
      )}
    </svg>
  );

  return (
    <form onSubmit={handleSubmit} className="max-w-xl">
      {}
      <div className="bg-black rounded-md overflow-hidden">
        {}
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <label className="block text-xs text-gray-400 mb-1">Ancien mot de passe</label>
            <input
              type={showOld ? "text" : "password"}
              value={oldPass}
              onChange={(e) => setOldPass(e.target.value)}
              className="w-full bg-black text-gray-100 placeholder-gray-500 outline-none p-0"
              placeholder="Entrez votre ancien mot de passe"
            />
          </div>
          <button
            type="button"
            aria-label="Afficher/Masquer ancien mot de passe"
            onClick={() => setShowOld((s) => !s)}
            className="p-2 rounded hover:bg-neutral-900 transition"
          >
            <Eye open={showOld} />
          </button>
        </div>

        {}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }} />

        {}
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <label className="block text-xs text-gray-400 mb-1">Nouveau mot de passe</label>
            <input
              type={showNew ? "text" : "password"}
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full bg-black text-gray-100 placeholder-gray-500 outline-none p-0"
              placeholder="Entrez votre nouveau mot de passe"
            />
            <div className="text-[11px] text-gray-500 mt-1">
              {newPass.length > 0 ? `Longueur : ${newPass.length}` : ""}
            </div>
          </div>
          <button
            type="button"
            aria-label="Afficher/Masquer nouveau mot de passe"
            onClick={() => setShowNew((s) => !s)}
            className="p-2 rounded hover:bg-neutral-900 transition"
          >
            <Eye open={showNew} />
          </button>
        </div>

        {}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }} />

        {}
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <label className="block text-xs text-gray-400 mb-1">Confirmer le nouveau mot de passe</label>
            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className="w-full bg-black text-gray-100 placeholder-gray-500 outline-none p-0"
              placeholder="Retapez le nouveau mot de passe"
            />
            <div className="text-[11px] mt-1">
              {confirmPass && confirmPass !== newPass ? (
                <span className="text-rose-400">Les mots de passe ne correspondent pas.</span>
              ) : (
                <span className="text-gray-500">{confirmPass ? "Correspondance OK" : ""}</span>
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Afficher/Masquer confirmer nouveau mot de passe"
            onClick={() => setShowConfirm((s) => !s)}
            className="p-2 rounded hover:bg-neutral-900 transition"
          >
            <Eye open={showConfirm} />
          </button>
        </div>
      </div>

      {}
      <div className="mt-3">
        {error && <div className="text-sm text-rose-400 mb-2">{error}</div>}
        {success && <div className="text-sm text-green-400 mb-2">{success}</div>}
      </div>

      {}
      <div className="mt-4">
        <button
          type="submit"
          disabled={!validNew || loading}
          className={`px-4 py-2 rounded-md text-sm font-semibold ${validNew ? "bg-blue-600 hover:bg-blue-700 text-black" : "bg-neutral-800 text-gray-500 cursor-not-allowed"}`}
        >
          {loading ? "..." : "Changer le mot de passe"}
        </button>
      </div>
    </form>
  );
}
