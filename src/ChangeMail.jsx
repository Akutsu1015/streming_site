import React, { useState } from "react";



export default function ChangeEmailForm({ currentEmail = "salt4y@example.com" }) {
  const [newEmail, setNewEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const emailIsValid = (e) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e).toLowerCase());

  const valid =
    emailIsValid(newEmail) && newEmail === confirmEmail && password.length > 0 && newEmail !== currentEmail;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!newEmail || !confirmEmail || !password) {
      setError("Tous les champs sont requis.");
      return;
    }
    if (!emailIsValid(newEmail)) {
      setError("Le nouvel email n'a pas le bon format.");
      return;
    }
    if (newEmail !== confirmEmail) {
      setError("Les emails ne correspondent pas.");
      return;
    }
    if (newEmail === currentEmail) {
      setError("Le nouvel email doit être différent de l'email actuel.");
      return;
    }

    setLoading(true);
    try {
      
      await new Promise((r) => setTimeout(r, 800));
      
      setSuccess("Adresse e-mail modifiée. Un e-mail de confirmation a été envoyé.");
      setNewEmail("");
      setConfirmEmail("");
      setPassword("");
    } catch (err) {
      setError("Erreur lors de la modification de l'email.");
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
        <div className="px-4 py-3">
          <label className="block text-xs text-gray-400 mb-1">Email actuel</label>
          <input
            readOnly
            value={currentEmail}
            className="w-full bg-black text-gray-400 placeholder-gray-600 outline-none p-0"
          />
        </div>

        {}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }} />

        {}
        <div className="px-4 py-3">
          <label className="block text-xs text-gray-400 mb-1">Nouvel email</label>
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="exemple@domaine.com"
            className="w-full bg-black text-gray-100 placeholder-gray-500 outline-none p-0"
          />
          <div className="text-[11px] text-gray-500 mt-1">
            {newEmail && !emailIsValid(newEmail) ? (
              <span className="text-rose-400">Format d'email invalide.</span>
            ) : null}
          </div>
        </div>

        {}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }} />

        {}
        <div className="px-4 py-3">
          <label className="block text-xs text-gray-400 mb-1">Confirmer le nouvel email</label>
          <input
            type="email"
            value={confirmEmail}
            onChange={(e) => setConfirmEmail(e.target.value)}
            placeholder="Retapez le nouvel email"
            className="w-full bg-black text-gray-100 placeholder-gray-500 outline-none p-0"
          />
          <div className="text-[11px] mt-1">
            {confirmEmail && confirmEmail !== newEmail ? (
              <span className="text-rose-400">Les emails ne correspondent pas.</span>
            ) : (
              confirmEmail && <span className="text-gray-500">Correspondance OK</span>
            )}
          </div>
        </div>

        {}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }} />

        {}
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <label className="block text-xs text-gray-400 mb-1">Mot de passe actuel</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              className="w-full bg-black text-gray-100 placeholder-gray-500 outline-none p-0"
            />
          </div>
          <button
            type="button"
            aria-label="Afficher/Masquer mot de passe"
            onClick={() => setShowPassword((s) => !s)}
            className="p-2 rounded hover:bg-neutral-900 transition"
          >
            <Eye open={showPassword} />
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
          disabled={!valid || loading}
          className={`px-4 py-2 rounded-md text-sm font-semibold ${valid ? "bg-blue-600 hover:bg-blue-700 text-black" : "bg-neutral-800 text-gray-500 cursor-not-allowed"}`}
        >
          {loading ? "..." : "Changer l'adresse e-mail"}
        </button>
      </div>
    </form>
  );
}
