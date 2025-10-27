import React, { useState, useRef } from "react";
import PreferencesPanel from "./PreferencesPanel";
import ChangePasswordform from "./ChangePassword";
import ChangeEmailForm from "./ChangeMail";
import DeviceManagement from "./DeviceMenu";
import ApplicationsConnectees from "./AppsMenu";
export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Profil");
  const bannerInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  const handleBannerClick = () => bannerInputRef.current.click();
  const handleAvatarClick = () => avatarInputRef.current.click();

  const tabs = [
    "Profil",
    "Préférences",
    "Changer le mot de passe",
    "Changer l'adresse e-mail",
    "Gestion des appareils",
    "Applications connectées",
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Profil":
        return (
          <div className="space-y-6">
            
            <div>
              <label className="block text-xs text-gray-400 mb-2">
                Nom d'affichage
              </label>
              <input
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-gray-100"
                value="Salt4y ⭐"
                readOnly
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-2">
                Nom d'utilisateur
              </label>
              <input
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-gray-100"
                value="salt4y"
                readOnly
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-2">À propos</label>
              <textarea
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-gray-100 h-40 resize-none"
                defaultValue="cc je suis le best"
              />
            </div>
          </div>
        );
      
        case "Préférences":
  return <PreferencesPanel />;


      case "Changer le mot de passe":
        return <ChangePasswordform />;
      case "Changer l'adresse e-mail":
        return <ChangeEmailForm />;
      case "Gestion des appareils":
        return <DeviceManagement />;
      case "Applications connectées":
        return <ApplicationsConnectees />;
      default:
        return <p className="text-gray-400">Contenu à venir.</p>;
    }
  };

  return (
  <>
    {}
    <style>
      {`
        ::-webkit-scrollbar {
          display: none;
        }
        html, body {
          scrollbar-width: none; 
          -ms-overflow-style: none; 
        }
      `}
    </style>
    <div className="flex-1 bg-black text-white min-h-screen flex flex-col">
        
      {}
      <div className="relative w-full rounded-2xl overflow-visible">
        <div className="relative w-full h-[300px] overflow-hidden">
          <img
            src="/images/hero_vinland_saga.jpg"
            alt="Bannière"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/0 hover:bg-black/40 transition">
            <button
              onClick={handleBannerClick}
              className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition"
              title="Changer la bannière"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full border border-neutral-700 bg-neutral-900/70 hover:bg-neutral-800/70">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-gray-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12V3m0 0l-3 3m3-3 3 3"
                  />
                </svg>
              </div>
            </button>
          </div>
          <input
            type="file"
            accept="image/*"
            ref={bannerInputRef}
            className="hidden"
            onChange={(e) =>
              console.log("Nouvelle bannière :", e.target.files[0])
            }
          />
        </div>

        {}
        <div className="absolute -bottom-[95px] left-[250px] flex items-center gap-5">
          <button
            onClick={handleAvatarClick}
            className="relative w-[150px] h-[150px] rounded-full border-4 border-black bg-neutral-900 shadow-lg flex items-center justify-center overflow-hidden"
            title="Changer l’avatar"
          >
            <img
              src="/images/avatar_profile.png"
              alt="Avatar"
              className="w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12V3m0 0l-3 3m3-3 3 3"
                />
              </svg>
            </div>
          </button>
          <input
            type="file"
            accept="image/*"
            ref={avatarInputRef}
            className="hidden"
            onChange={(e) => console.log("Nouvel avatar :", e.target.files[0])}
          />
          <h1 className="text-2xl font-semibold">Salt4y ⭐</h1>
        </div>
      </div>

      {}
      <div className="flex flex-1 mt-28 px-16 pb-16">
        {}
        <aside className="w-64">
          <nav className="pr-8">
            <ul className="space-y-1">
              {tabs.map((item) => (
                <li key={item} className="relative group">
                  <button
                    onClick={() => setActiveTab(item)}
                    className={`w-full text-left text-sm py-3 px-2 transition relative
                      ${
                        activeTab === item
                          ? "text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                  >
                    {item}
                    <span
                      className={`absolute left-0 bottom-0 h-[2px] bg-blue-500 transition-all duration-300 ${
                        activeTab === item
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {}
        <main className="flex-1 ml-12">
          <div className="mt-6 max-w-3xl">{renderContent()}</div>
        </main>

        {}
        <aside className="w-44">
          <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800 mt-3 shadow-md shadow-black/40">
            <h3 className="text-xs font-medium mb-2 border-b border-neutral-800 pb-1 text-gray-100">
              Statistique
            </h3>
            <div className="text-[11px] text-gray-400 space-y-2">
              <div>
                <span>Contenu visionné</span>
                <div className="text-gray-100 font-medium mt-0.5 text-sm">
                  124
                </div>
              </div>
              <div>
                <span>Contenu apprécié</span>
                <div className="text-gray-100 font-medium mt-0.5 text-sm">
                  35
                </div>
              </div>
              <div>
                <span>Collection</span> 
                <div className="text-gray-100 font-medium mt-0.5 text-sm">
                  3
                </div>
              </div>
              <div className="border-t border-neutral-800 pt-2 mt-2">
                <span className="text-gray-400">Membre depuis</span>
                <div className="text-gray-100 font-medium mt-0.5 text-sm">
                  Il y a 3 ans
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
    </>
  );
}
