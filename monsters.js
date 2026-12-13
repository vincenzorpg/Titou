// Illustrations SVG badass des Boss (100% hors-ligne, ultra net sur mobile & PC)

const BossArt = (() => {
  const SVGS = {
    creeper: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Creeper Géométrique">
        <defs><radialGradient id="bgC" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#22c55e" stop-opacity="0.45"/><stop offset="100%" stop-color="#0b0f19" stop-opacity="0"/></radialGradient></defs>
        <circle cx="50" cy="50" r="46" fill="url(#bgC)"/>
        <rect x="18" y="18" width="64" height="64" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
        <rect x="18" y="18" width="16" height="16" fill="#4ade80" opacity="0.6"/>
        <rect x="66" y="18" width="16" height="16" fill="#16a34a" opacity="0.7"/>
        <rect x="34" y="66" width="32" height="16" fill="#16a34a" opacity="0.5"/>
        <!-- Yeux + bouche Creeper -->
        <rect x="28" y="32" width="16" height="16" fill="#090d16"/>
        <rect x="56" y="32" width="16" height="16" fill="#090d16"/>
        <rect x="34" y="38" width="5" height="5" fill="#ef4444"/>
        <rect x="61" y="38" width="5" height="5" fill="#ef4444"/>
        <rect x="44" y="48" width="12" height="18" fill="#090d16"/>
        <rect x="36" y="56" width="8" height="18" fill="#090d16"/>
        <rect x="56" y="56" width="8" height="18" fill="#090d16"/>
      </svg>`,

    enderman: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Enderman">
        <circle cx="50" cy="50" r="46" fill="#a855f7" opacity="0.22"/>
        <rect x="20" y="18" width="60" height="64" rx="8" fill="#111827" stroke="#7e22ce" stroke-width="3.5"/>
        <!-- Yeux violets brillants -->
        <rect x="24" y="42" width="22" height="10" rx="2" fill="#e879f9"/>
        <rect x="32" y="44" width="8" height="6" fill="#ffffff"/>
        <rect x="54" y="42" width="22" height="10" rx="2" fill="#e879f9"/>
        <rect x="60" y="44" width="8" height="6" fill="#ffffff"/>
        <!-- Particules Ender -->
        <rect x="10" y="24" width="7" height="7" fill="#c084fc"/>
        <rect x="82" y="68" width="8" height="8" fill="#e879f9"/>
        <rect x="80" y="20" width="6" height="6" fill="#a855f7"/>
      </svg>`,

    enderdragon: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Ender Dragon">
        <circle cx="50" cy="50" r="46" fill="#9333ea" opacity="0.28"/>
        <!-- Cornes -->
        <polygon points="22,30 12,8 36,24" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        <polygon points="78,30 88,8 64,24" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        <!-- Tête de dragon -->
        <polygon points="22,26 78,26 84,66 64,84 36,84 16,66" fill="#1e1b4b" stroke="#c084fc" stroke-width="3"/>
        <polygon points="32,64 68,64 62,82 38,82" fill="#0f172a"/>
        <!-- Yeux fluorescents -->
        <polygon points="26,44 44,48 40,56 26,52" fill="#f0abfc"/>
        <polygon points="74,44 56,48 60,56 74,52" fill="#f0abfc"/>
        <!-- Crocs -->
        <polygon points="38,64 42,74 46,64" fill="#f8fafc"/>
        <polygon points="54,64 58,74 62,64" fill="#f8fafc"/>
      </svg>`,

    apostle: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Apôtre des Signes">
        <circle cx="50" cy="50" r="45" fill="#dc2626" opacity="0.26"/>
        <path d="M22,38 Q10,14 28,12 Q30,24 38,28 Z" fill="#991b1b" stroke="#0f172a" stroke-width="2"/>
        <path d="M78,38 Q90,14 72,12 Q70,24 62,28 Z" fill="#991b1b" stroke="#0f172a" stroke-width="2"/>
        <path d="M22,36 Q50,18 78,36 L74,74 Q50,90 26,74 Z" fill="#450a0a" stroke="#ef4444" stroke-width="3"/>
        <polygon points="30,46 46,52 32,56" fill="#facc15"/>
        <polygon points="70,46 54,52 68,56" fill="#facc15"/>
        <path d="M36,70 L42,64 L48,70 L54,64 L60,70 L64,66" fill="none" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

    zodd: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Zodd l'Immortel">
        <circle cx="50" cy="50" r="46" fill="#7f1d1d" opacity="0.35"/>
        <!-- Grandes cornes courbées -->
        <path d="M26,34 Q4,20 14,6 Q22,18 34,26 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M74,34 Q96,20 86,6 Q78,18 66,26 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Crinière sombre -->
        <polygon points="18,32 50,16 82,32 88,68 50,90 12,68" fill="#1f2937" stroke="#ef4444" stroke-width="3"/>
        <!-- Yeux rouges -->
        <polygon points="28,46 46,52 30,56" fill="#ef4444"/>
        <polygon points="72,46 54,52 70,56" fill="#ef4444"/>
        <!-- Crocs -->
        <polygon points="34,68 39,80 44,68" fill="#ffffff"/>
        <polygon points="56,68 61,80 66,68" fill="#ffffff"/>
      </svg>`,

    eclipse: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Chevalier de l'Éclipse">
        <circle cx="50" cy="50" r="44" fill="#090d16" stroke="#ef4444" stroke-width="4"/>
        <circle cx="50" cy="50" r="36" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="5 4"/>
        <!-- Casque faucon noir -->
        <path d="M28,74 L26,38 Q50,14 74,38 L72,74 L50,86 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>
        <polygon points="32,48 48,54 34,58" fill="#38bdf8"/>
        <polygon points="68,48 52,54 66,58" fill="#38bdf8"/>
        <line x1="50" y1="22" x2="50" y2="82" stroke="#64748b" stroke-width="2"/>
      </svg>`,

    rocket: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Team Rocket">
        <circle cx="50" cy="50" r="45" fill="#1e293b" stroke="#ef4444" stroke-width="4"/>
        <text x="50" y="70" text-anchor="middle" fill="#ef4444" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="900">R</text>
        <polygon points="74,16 66,34 76,34 68,50 86,28 76,28" fill="#facc15"/>
      </svg>`,

    mewtwo: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Mewtwo">
        <circle cx="50" cy="50" r="46" fill="#a855f7" opacity="0.32"/>
        <!-- Oreilles / cornes -->
        <polygon points="28,36 22,12 42,26" fill="#e2e8f0" stroke="#7e22ce" stroke-width="2.5"/>
        <polygon points="72,36 78,12 58,26" fill="#e2e8f0" stroke="#7e22ce" stroke-width="2.5"/>
        <!-- Tête -->
        <path d="M24,40 Q50,22 76,40 L70,74 Q50,88 30,74 Z" fill="#f1f5f9" stroke="#9333ea" stroke-width="3"/>
        <!-- Yeux psychiques violets -->
        <polygon points="30,48 46,54 34,58" fill="#a855f7"/>
        <polygon points="70,48 54,54 66,58" fill="#a855f7"/>
        <circle cx="38" cy="53" r="2.2" fill="#fff"/>
        <circle cx="62" cy="53" r="2.2" fill="#fff"/>
        <path d="M40,70 Q50,66 60,70" fill="none" stroke="#6b21a8" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,

    charizard: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Dracaufeu Noir">
        <circle cx="50" cy="50" r="46" fill="#f97316" opacity="0.28"/>
        <polygon points="26,32 16,10 40,26" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
        <polygon points="74,32 84,10 60,26" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
        <path d="M22,38 Q50,20 78,38 L74,72 Q50,88 26,72 Z" fill="#0f172a" stroke="#f97316" stroke-width="3"/>
        <polygon points="30,48 46,53 32,57" fill="#38bdf8"/>
        <polygon points="70,48 54,53 68,57" fill="#38bdf8"/>
        <!-- Flamme bleue -->
        <path d="M36,72 Q50,62 64,72 Q50,86 36,72 Z" fill="#38bdf8"/>
      </svg>`,

    bowser: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Bowser Smash">
        <circle cx="50" cy="50" r="46" fill="#f97316" opacity="0.28"/>
        <!-- Crinière rouge feu -->
        <polygon points="34,26 42,8 50,22 58,8 66,26" fill="#ef4444" stroke="#0f172a" stroke-width="2"/>
        <!-- Cornes -->
        <path d="M24,36 Q8,24 14,12 Q24,20 34,28 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M76,36 Q92,24 86,12 Q76,20 66,28 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Tête verte/jaune -->
        <path d="M22,38 Q50,22 78,38 L76,72 Q50,86 24,72 Z" fill="#16a34a" stroke="#facc15" stroke-width="3"/>
        <path d="M26,56 Q50,48 74,56 L72,74 Q50,84 28,74 Z" fill="#fde047"/>
        <!-- Yeux rouges -->
        <polygon points="28,44 45,50 32,54" fill="#ef4444"/>
        <polygon points="72,44 55,50 68,54" fill="#ef4444"/>
        <!-- Crocs -->
        <polygon points="36,64 41,74 46,64" fill="#fff"/>
        <polygon points="54,64 59,74 64,64" fill="#fff"/>
      </svg>`,

    ganondorf: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Ganondorf">
        <circle cx="50" cy="50" r="46" fill="#7e22ce" opacity="0.32"/>
        <path d="M22,42 Q26,12 50,14 Q74,12 78,42 Z" fill="#b91c1c"/>
        <path d="M26,38 Q50,26 74,38 L70,78 Q50,88 30,78 Z" fill="#3f6212" stroke="#a855f7" stroke-width="3"/>
        <!-- Gemme frontale dorée -->
        <polygon points="50,28 56,36 50,44 44,36" fill="#facc15" stroke="#fff" stroke-width="1.5"/>
        <!-- Yeux dorés -->
        <polygon points="32,50 46,54 34,58" fill="#facc15"/>
        <polygon points="68,50 54,54 66,58" fill="#facc15"/>
      </svg>`,

    masterhand: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Créa-Main Smash">
        <circle cx="50" cy="50" r="45" fill="#38bdf8" opacity="0.22"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="8 4"/>
        <!-- Gant géant stylisé -->
        <path d="M30,82 L28,48 L22,34 Q24,26 32,30 L38,44 L38,20 Q42,14 48,20 L48,42 L54,18 Q60,14 64,22 L62,44 L70,26 Q76,24 78,32 L72,54 L68,82 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <line x1="36" y1="74" x2="64" y2="74" stroke="#38bdf8" stroke-width="3"/>
      </svg>`,

    seaking: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Roi des Profondeurs">
        <circle cx="50" cy="50" r="46" fill="#06b6d4" opacity="0.28"/>
        <!-- Couronne -->
        <polygon points="30,28 36,10 50,22 64,10 70,28" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
        <path d="M22,36 Q50,22 78,36 L74,76 Q50,88 26,76 Z" fill="#0e7490" stroke="#22d3ee" stroke-width="3"/>
        <polygon points="28,46 46,52 30,56" fill="#facc15"/>
        <polygon points="72,46 54,52 70,56" fill="#facc15"/>
        <path d="M32,68 L40,74 L48,66 L56,74 L68,68" fill="none" stroke="#fff" stroke-width="3"/>
      </svg>`,

    garou: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Garou le Chasseur">
        <circle cx="50" cy="50" r="46" fill="#ef4444" opacity="0.28"/>
        <!-- Cheveux argentés pointus -->
        <polygon points="18,48 10,16 34,26 50,6 66,26 90,16 82,48" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M28,44 Q50,36 72,44 L68,76 Q50,86 32,76 Z" fill="#fde6c4" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="33,52 46,56 35,60" fill="#ef4444"/>
        <polygon points="67,52 54,56 65,60" fill="#ef4444"/>
        <path d="M40,70 Q50,65 60,70" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      </svg>`,

    boros: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Seigneur Boros">
        <circle cx="50" cy="50" r="46" fill="#38bdf8" opacity="0.32"/>
        <!-- Cheveux d'énergie rose/violet -->
        <polygon points="16,44 10,16 32,26 50,4 68,26 90,16 84,44" fill="#f472b6" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M24,40 Q50,30 76,40 L72,76 Q50,88 28,76 Z" fill="#1e3a8a" stroke="#facc15" stroke-width="3"/>
        <!-- Grand œil cyclopéen lumineux -->
        <ellipse cx="50" cy="54" rx="16" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="50" cy="54" r="7" fill="#38bdf8"/>
        <circle cx="50" cy="54" r="3" fill="#0f172a"/>
      </svg>`,

    freezer: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Freezer Forme Finale">
        <circle cx="50" cy="50" r="46" fill="#a855f7" opacity="0.28"/>
        <ellipse cx="50" cy="52" rx="28" ry="34" fill="#f8fafc" stroke="#9333ea" stroke-width="3"/>
        <ellipse cx="50" cy="30" rx="16" ry="11" fill="#7e22ce"/>
        <polygon points="30,48 46,54 32,57" fill="#ef4444"/>
        <polygon points="70,48 54,54 68,57" fill="#ef4444"/>
        <line x1="34" y1="60" x2="34" y2="72" stroke="#9333ea" stroke-width="2"/>
        <line x1="66" y1="60" x2="66" y2="72" stroke="#9333ea" stroke-width="2"/>
        <path d="M40,72 Q50,68 60,72" fill="none" stroke="#581c87" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,

    cell: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Cell Parfait">
        <circle cx="50" cy="50" r="46" fill="#22c55e" opacity="0.26"/>
        <!-- Crête noire/verte -->
        <polygon points="22,42 16,12 40,26 50,20 60,26 84,12 78,42" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
        <path d="M28,42 Q50,32 72,42 L68,78 Q50,88 32,78 Z" fill="#e2e8f0" stroke="#16a34a" stroke-width="3"/>
        <path d="M28,42 L34,74 M72,42 L66,74" stroke="#7e22ce" stroke-width="3"/>
        <polygon points="34,50 47,54 35,58" fill="#f43f5e"/>
        <polygon points="66,50 53,54 65,58" fill="#f43f5e"/>
        <path d="M41,70 Q50,74 59,69" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      </svg>`,

    buu: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Kid Buu">
        <circle cx="50" cy="50" r="46" fill="#ec4899" opacity="0.32"/>
        <!-- Antenne Buu -->
        <path d="M50,24 Q68,4 82,18 Q68,20 56,30 Z" fill="#f472b6" stroke="#831843" stroke-width="2.5"/>
        <circle cx="50" cy="56" r="30" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
        <polygon points="30,48 46,54 32,58" fill="#0f172a"/>
        <circle cx="38" cy="53" r="3" fill="#ef4444"/>
        <polygon points="70,48 54,54 68,58" fill="#0f172a"/>
        <circle cx="62" cy="53" r="3" fill="#ef4444"/>
        <path d="M34,68 Q50,82 66,68 Q50,72 34,68 Z" fill="#0f172a"/>
      </svg>`,

    sukuna: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Sukuna">
        <circle cx="50" cy="50" r="46" fill="#ef4444" opacity="0.28"/>
        <polygon points="18,46 12,18 34,26 50,8 66,26 88,18 82,46" fill="#fda4af" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M28,42 Q50,34 72,42 L68,78 Q50,88 32,78 Z" fill="#fde6c4" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Marques maudites -->
        <path d="M32,44 L44,48 M68,44 L56,48 M34,62 L44,60 M66,62 L56,60" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
        <polygon points="33,51 45,54 35,57" fill="#dc2626"/>
        <polygon points="67,51 55,54 65,57" fill="#dc2626"/>
        <path d="M38,70 Q50,78 62,70" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      </svg>`,

    madara: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Madara">
        <circle cx="50" cy="50" r="46" fill="#991b1b" opacity="0.32"/>
        <polygon points="14,56 10,20 34,28 50,8 66,28 90,20 86,56 76,84 24,84" fill="#0f172a" stroke="#ef4444" stroke-width="2.5"/>
        <path d="M30,44 Q50,36 70,44 L66,76 Q50,84 34,76 Z" fill="#fde6c4" stroke="#0f172a" stroke-width="2"/>
        <!-- Yeux Sharingan rouges -->
        <circle cx="40" cy="54" r="5" fill="#ef4444" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="40" cy="54" r="2" fill="#0f172a"/>
        <circle cx="60" cy="54" r="5" fill="#ef4444" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="60" cy="54" r="2" fill="#0f172a"/>
      </svg>`,

    doflamingo: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Doflamingo">
        <circle cx="50" cy="50" r="46" fill="#ec4899" opacity="0.28"/>
        <polygon points="22,42 16,18 38,24 50,12 62,24 84,18 78,42" fill="#fde047" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M28,42 Q50,36 72,42 L68,78 Q50,86 32,78 Z" fill="#fde6c4" stroke="#ec4899" stroke-width="3"/>
        <!-- Lunettes pointues roses -->
        <polygon points="22,50 48,46 46,58 26,58" fill="#ec4899" stroke="#f8fafc" stroke-width="2"/>
        <polygon points="78,50 52,46 54,58 74,58" fill="#ec4899" stroke="#f8fafc" stroke-width="2"/>
        <path d="M36,68 Q50,76 64,68" fill="none" stroke="#0f172a" stroke-width="3"/>
      </svg>`,

    kaido: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Kaido">
        <circle cx="50" cy="50" r="46" fill="#7c3aed" opacity="0.32"/>
        <path d="M24,36 Q6,20 14,6 Q24,18 34,26 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M76,36 Q94,20 86,6 Q76,18 66,26 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M20,38 Q50,20 80,38 L76,78 Q50,90 24,78 Z" fill="#1e293b" stroke="#a855f7" stroke-width="3"/>
        <polygon points="30,48 46,53 32,57" fill="#facc15"/>
        <polygon points="70,48 54,53 68,57" fill="#facc15"/>
        <!-- Moustache longue -->
        <path d="M34,68 Q20,76 14,88 M66,68 Q80,76 86,88" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
      </svg>`,

    muzan: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Muzan">
        <circle cx="50" cy="50" r="46" fill="#be123c" opacity="0.3"/>
        <!-- Chapeau blanc + cheveux noirs -->
        <ellipse cx="50" cy="24" rx="34" ry="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="10" width="40" height="14" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <path d="M28,34 Q50,28 72,34 L68,78 Q50,88 32,78 Z" fill="#f8fafc" stroke="#be123c" stroke-width="2.5"/>
        <!-- Yeux cramoisis fendus -->
        <ellipse cx="40" cy="54" rx="6" ry="3.5" fill="#e11d48"/>
        <line x1="40" y1="51" x2="40" y2="57" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="60" cy="54" rx="6" ry="3.5" fill="#e11d48"/>
        <line x1="60" y1="51" x2="60" y2="57" stroke="#0f172a" stroke-width="2"/>
      </svg>`,

    voltbot: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Méga-Volt">
        <circle cx="50" cy="50" r="46" fill="#facc15" opacity="0.28"/>
        <rect x="22" y="24" width="56" height="52" rx="14" fill="#1e293b" stroke="#facc15" stroke-width="3.5"/>
        <polygon points="54,8 40,34 52,34 44,54 66,26 54,26" fill="#facc15"/>
        <circle cx="36" cy="54" r="7" fill="#38bdf8"/>
        <circle cx="64" cy="54" r="7" fill="#38bdf8"/>
        <line x1="36" y1="68" x2="64" y2="68" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

    alchemist: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Golem d'Alchimie">
        <circle cx="50" cy="50" r="46" fill="#22c55e" opacity="0.28"/>
        <!-- Fiole / Cercle alchimique -->
        <circle cx="50" cy="50" r="38" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3"/>
        <polygon points="36,16 64,16 60,34 80,76 20,76 40,34" fill="#14532d" stroke="#4ade80" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="28,62 72,62 78,76 22,76" fill="#22c55e" opacity="0.8"/>
        <circle cx="40" cy="52" r="5" fill="#fde047"/>
        <circle cx="60" cy="52" r="5" fill="#fde047"/>
      </svg>`,

    cosmic: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Trou Noir Cosmique">
        <circle cx="50" cy="50" r="46" fill="#38bdf8" opacity="0.25"/>
        <ellipse cx="50" cy="50" rx="44" ry="16" fill="none" stroke="#f97316" stroke-width="4" transform="rotate(-20 50 50)"/>
        <circle cx="50" cy="50" r="24" fill="#090d16" stroke="#38bdf8" stroke-width="3"/>
        <polygon points="38,46 48,50 40,54" fill="#facc15"/>
        <polygon points="62,46 52,50 60,54" fill="#facc15"/>
      </svg>`,

    stormtrooper: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Stormtrooper">
        <circle cx="50" cy="50" r="46" fill="#94a3b8" opacity="0.22"/>
        <path d="M24,42 Q50,12 76,42 L80,74 Q50,88 20,74 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>
        <rect x="24" y="40" width="52" height="5" fill="#0f172a"/>
        <!-- Visière noire -->
        <polygon points="28,48 47,50 44,58 30,56" fill="#0f172a"/>
        <polygon points="72,48 53,50 56,58 70,56" fill="#0f172a"/>
        <!-- Grille bouche -->
        <polygon points="38,72 50,62 62,72" fill="#0f172a"/>
        <circle cx="28" cy="72" r="4" fill="#334155"/>
        <circle cx="72" cy="72" r="4" fill="#334155"/>
      </svg>`,

    darthmaul: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Dark Maul">
        <circle cx="50" cy="50" r="46" fill="#dc2626" opacity="0.3"/>
        <!-- Cornes -->
        <polygon points="30,26 24,10 38,22" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
        <polygon points="50,20 50,4 56,20" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
        <polygon points="70,26 76,10 62,22" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="50" cy="54" rx="28" ry="34" fill="#dc2626" stroke="#0f172a" stroke-width="3"/>
        <!-- Tatouages noirs -->
        <path d="M26,44 L74,44 M34,26 L44,54 M66,26 L56,54 M34,74 L66,74" stroke="#0f172a" stroke-width="4"/>
        <!-- Yeux Sith jaunes -->
        <polygon points="32,48 46,52 34,56" fill="#facc15"/>
        <polygon points="68,48 54,52 66,56" fill="#facc15"/>
      </svg>`,

    darthvader: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Dark Vador">
        <circle cx="50" cy="50" r="46" fill="#ef4444" opacity="0.26"/>
        <!-- Casque emblématique noir -->
        <path d="M28,36 Q50,10 72,36 L84,78 L66,86 L50,82 L34,86 L16,78 Z" fill="#111827" stroke="#ef4444" stroke-width="3"/>
        <line x1="50" y1="16" x2="50" y2="54" stroke="#475569" stroke-width="3"/>
        <!-- Lentilles sombres -->
        <polygon points="28,46 47,50 44,58 30,56" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="72,46 53,50 56,58 70,56" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
        <!-- Respirateur triangulaire -->
        <polygon points="36,78 50,60 64,78" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <line x1="42" y1="74" x2="58" y2="74" stroke="#94a3b8" stroke-width="2"/>
        <line x1="45" y1="69" x2="55" y2="69" stroke="#94a3b8" stroke-width="2"/>
      </svg>`,

    bokoblin: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Bokoblin">
        <circle cx="50" cy="50" r="46" fill="#ef4444" opacity="0.24"/>
        <!-- Grandes oreilles pointues + corne -->
        <polygon points="24,42 4,24 28,58" fill="#dc2626" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="76,42 96,24 72,58" fill="#dc2626" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="44,24 50,4 56,24" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="50" cy="54" rx="28" ry="26" fill="#dc2626" stroke="#0f172a" stroke-width="3"/>
        <circle cx="38" cy="48" r="6" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
        <circle cx="38" cy="48" r="2.5" fill="#0f172a"/>
        <circle cx="62" cy="48" r="6" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
        <circle cx="62" cy="48" r="2.5" fill="#0f172a"/>
        <ellipse cx="50" cy="60" rx="8" ry="5" fill="#991b1b"/>
        <path d="M36,70 L42,66 L50,71 L58,66 L64,70" fill="none" stroke="#fff" stroke-width="2.5"/>
      </svg>`,

    lynel: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Lynel d'Argent">
        <circle cx="50" cy="50" r="46" fill="#a855f7" opacity="0.28"/>
        <!-- Cornes courbées + crinière blanche -->
        <path d="M26,34 Q6,18 14,6 Q24,18 34,26 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M74,34 Q94,18 86,6 Q76,18 66,26 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/>
        <polygon points="16,38 50,16 84,38 86,74 50,90 14,74" fill="#e2e8f0" stroke="#7c3aed" stroke-width="3"/>
        <path d="M28,40 Q50,30 72,40 L68,74 Q50,84 32,74 Z" fill="#475569" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="32,48 46,53 34,57" fill="#facc15"/>
        <polygon points="68,48 54,53 66,57" fill="#facc15"/>
        <polygon points="36,68 41,78 46,68" fill="#fff"/>
        <polygon points="54,68 59,78 64,68" fill="#fff"/>
      </svg>`,

    ganon: `
      <svg viewBox="0 0 100 100" role="img" aria-label="Ganon Calamité">
        <circle cx="50" cy="50" r="46" fill="#ec4899" opacity="0.32"/>
        <!-- Flammes de Malice -->
        <polygon points="14,50 8,16 32,26 50,4 68,26 92,16 86,50" fill="#be185d" stroke="#f43f5e" stroke-width="2"/>
        <path d="M22,38 Q50,24 78,38 L74,78 Q50,90 26,78 Z" fill="#1e1b4b" stroke="#f43f5e" stroke-width="3"/>
        <!-- Défenses + yeux brillants -->
        <polygon points="30,48 46,54 32,58" fill="#fde047"/>
        <polygon points="70,48 54,54 68,58" fill="#fde047"/>
        <polygon points="28,74 36,62 42,76" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
        <polygon points="72,74 64,62 58,76" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
      </svg>`
  };

  function damageOverlay(hpPct) {
    if (hpPct > 75) return '';

    // Stade 4 : K.O. total (0% PV) — yeux en X X + étoiles qui tournent + pansement
    if (hpPct <= 0) {
      return `
        <g class="boss-dmg-overlay">
          <!-- Yeux K.O. en X X -->
          <path d="M30,45 L46,59 M46,45 L30,59" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M54,45 L70,59 M70,45 L54,59" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Pansement croisé -->
          <rect x="40" y="22" width="20" height="7" rx="2" fill="#fde68a" stroke="#92400e" stroke-width="1.5" transform="rotate(-18 50 25)"/>
          <rect x="40" y="22" width="20" height="7" rx="2" fill="#fde68a" stroke="#92400e" stroke-width="1.5" transform="rotate(18 50 25)"/>
          <!-- Étoiles K.O. -->
          <text x="20" y="20" fill="#facc15" font-size="14" font-weight="900">★</text>
          <text x="72" y="18" fill="#fde047" font-size="13" font-weight="900">✦</text>
          <text x="46" y="13" fill="#facc15" font-size="12" font-weight="900">★</text>
        </g>`;
    }

    let parts = '';
    // Stade 1 (≤ 75%) : Égratignures + goutte de sueur manga
    parts += `
      <path d="M26,62 L36,68 M28,67 L37,72" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M80,26 Q84,34 80,38 Q76,34 80,26 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
    `;

    // Stade 2 (≤ 50%) : Pansement sur le front + contusion + éraflures
    if (hpPct <= 50) {
      parts += `
        <rect x="40" y="23" width="20" height="7" rx="2" fill="#fde68a" stroke="#92400e" stroke-width="1.4" transform="rotate(-14 50 26)"/>
        <circle cx="64" cy="64" r="6" fill="#7e22ce" opacity="0.55"/>
        <path d="M60,60 L72,68 M63,57 L74,64" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>
      `;
    }

    // Stade 3 (≤ 25%) : Critique ! Double pansement, balafre + fumée/étincelles
    if (hpPct <= 25) {
      parts += `
        <rect x="40" y="23" width="20" height="7" rx="2" fill="#fde68a" stroke="#92400e" stroke-width="1.4" transform="rotate(22 50 26)"/>
        <path d="M24,36 L44,74" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 3"/>
        <circle cx="18" cy="30" r="5" fill="#94a3b8" opacity="0.7"/>
        <circle cx="13" cy="22" r="4" fill="#cbd5e1" opacity="0.55"/>
        <path d="M74,38 L86,32 M78,46 L89,44" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>
      `;
    }

    return `<g class="boss-dmg-overlay">${parts}</g>`;
  }

  function get(key, hpPct = 100) {
    const base = SVGS[key] || SVGS.creeper;
    const overlay = damageOverlay(hpPct);
    if (!overlay) return base;
    return base.replace('</svg>', `${overlay}</svg>`);
  }

  return { get };
})();
