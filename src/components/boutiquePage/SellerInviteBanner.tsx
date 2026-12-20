"use client";

import { useEffect, useState } from "react";
import { setSource, track } from "@/lib/analytics";

/**
 * Arrivée depuis le badge d'un vendeur (…/boutique/Nom?sref=CODE) :
 * - le code vendeur est gardé (parrainage entre vendeurs) ;
 * - un bandeau discret invite les commerçants à ouvrir leur boutique avec ce code
 *   (app Ihambaobab Pro : le code suit l'installation via le lien Play Store).
 */
const PLAY_ID = "com.ihambaobab.seller";
const PORTAL = (process.env.NEXT_PUBLIC_SELLER_PORTAL_URL || "").replace(/\/+$/, "");

export default function SellerInviteBanner() {
  const [code, setCode] = useState("");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const c = String(q.get("sref") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
      if (!c) return;
      localStorage.setItem("ihamSellerRef", c);
      setSource("badge_vendeur");
      track("seller_ref_visit");
      setCode(c);
    } catch { /* stockage indisponible */ }
  }, []);

  if (!code || hidden) return null;

  const playUrl = `https://play.google.com/store/apps/details?id=${PLAY_ID}&referrer=${encodeURIComponent(`sref=${code}`)}`;

  return (
    <div className="bg-[#B2905F]/10 border-b border-[#B2905F]/30">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <p className="flex-1 min-w-[220px] text-gray-800">
          <span className="font-semibold">Vous êtes commerçant ?</span> Ouvrez votre boutique en 1 minute sur Ihambaobab avec le code{" "}
          <span className="font-bold tracking-wider text-[#B17236]">{code}</span>.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={playUrl}
            className="rounded-lg bg-[#30A08B] text-white px-3 py-1.5 font-semibold hover:bg-[#2a8c79]"
          >
            Ouvrir ma boutique
          </a>
          {PORTAL && (
            <a href={`${PORTAL}/SignUpStore?sref=${encodeURIComponent(code)}`} className="text-[#30A08B] font-medium hover:underline">
              Sur ordinateur
            </a>
          )}
          <button type="button" onClick={() => setHidden(true)} aria-label="Fermer" className="px-2 text-gray-500 hover:text-gray-800">
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
