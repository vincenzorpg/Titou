// Moteur pédagogique Physique-Chimie 4ème (Programme officiel)
// 3 Mondes : Électricité (pc_elec), Matière & Chimie (pc_chimie), Vitesse & Signaux (pc_mouv)
// Progression automatique Paliers 1 → 10 + Briefing pédagogique avant chaque palier

const PhysicsGen = (() => {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmt = (n) => String(Math.round(n * 100) / 100).replace('.', ',');

  function makeChoices(correct, distractors) {
    const set = new Set([String(correct)]);
    for (const d of distractors) {
      if (set.size >= 4) break;
      if (d !== undefined && d !== null && String(d) !== String(correct)) {
        set.add(String(d));
      }
    }
    return shuffle([...set]);
  }

  // ==================== BRIEFINGS PÉDAGOGIQUES AVANT CHAQUE PALIER ====================
  function getBriefing(world, level) {
    if (world === 'pc_elec') {
      if (level <= 3) {
        return {
          title: `⚡ Briefing Palier ${level}/10 : Grandeurs, Unités & Appareils`,
          bullets: [
            '<strong>Intensité (I)</strong> → unité : <code>Ampère (A)</code> → mesurée par un <strong>Ampèremètre en SÉRIE</strong>.',
            '<strong>Tension (U)</strong> → unité : <code>Volt (V)</code> → mesurée par un <strong>Voltmètre en DÉRIVATION</strong>.',
            '<strong>Résistance (R)</strong> → unité : <code>Ohm (Ω)</code> → mesurée par un <strong>Ohmmètre</strong> (hors circuit).'
          ],
          tip: '💡 Astuce mémo : V-D (Voltmètre en Dérivation) et A-S (Ampèremètre en Série) !'
        };
      }
      if (level <= 6) {
        return {
          title: `⚡ Briefing Palier ${level}/10 : Lois des circuits (Série vs Dérivation)`,
          bullets: [
            '<strong>Circuit en SÉRIE :</strong> même intensité partout (<code>I = I₁ = I₂</code>), mais les tensions s’additionnent (<code>U_gén = U₁ + U₂</code>).',
            '<strong>Circuit en DÉRIVATION :</strong> même tension partout (<code>U_gén = U₁ = U₂</code>), mais les intensités s’additionnent (<code>I_tot = I₁ + I₂</code>).',
            '<strong>Conversion :</strong> <code>1 A = 1 000 mA</code> (ex : <code>0,25 A = 250 mA</code>).'
          ],
          tip: '🎯 En série c’est U qui s’additionne ; en dérivation c’est I qui s’additionne !'
        };
      }
      return {
        title: `🔥 Briefing Expert (Palier ${level}/10) : La Loi d’Ohm !`,
        bullets: [
          '<strong>Formule reine de 4ème :</strong> <code>U = R × I</code> (U en Volts, R en Ohms, I en Ampères !).',
          'Pour trouver <strong>I</strong> : <code>I = U ÷ R</code> • Pour trouver <strong>R</strong> : <code>R = U ÷ I</code>.',
          '⚠️ <strong>Piège classique :</strong> si <code>I</code> est donné en <code>mA</code>, convertis toujours en <code>A</code> (<code>÷ 1000</code>) AVANT de calculer !'
        ],
        tip: '⚡ Utilise la calculatrice intégrée si besoin : U = R × I !'
      };
    }

    if (world === 'pc_chimie') {
      if (level <= 3) {
        return {
          title: `🧪 Briefing Palier ${level}/10 : Air, Atomes & Molécules`,
          bullets: [
            '<strong>Composition de l’air :</strong> environ <code>78 % de diazote (N₂)</code> et <code>21 % de dioxygène (O₂)</code> (et 1 % d’autres gaz).',
            '<strong>Atomes clés :</strong> <code>C</code> = Carbone (noir), <code>H</code> = Hydrogène (blanc), <code>O</code> = Oxygène (rouge), <code>N</code> = Azote (bleu).',
            '<strong>Molécules à connaître :</strong> Eau = <code>H₂O</code> • Dioxyde de carbone = <code>CO₂</code> • Méthane = <code>CH₄</code> • Dioxygène = <code>O₂</code>.'
          ],
          tip: '💡 Le petit chiffre en bas indique le nombre d’atomes juste à sa gauche (H₂O = 2 H et 1 O) !'
        };
      }
      if (level <= 6) {
        return {
          title: `🧪 Briefing Palier ${level}/10 : Combustions & Tests de reconnaissance`,
          bullets: [
            '<strong>Triangle du feu :</strong> il faut 3 éléments : un <strong>combustible</strong> + un <strong>comburant (O₂)</strong> + une <strong>source de chaleur</strong>.',
            '<strong>Tests magiques :</strong> <code>CO₂</code> trouble l’<strong>eau de chaux</strong> • <code>O₂</code> rallume une <strong>bûchette incandescente</strong> • <code>H₂O</code> fait <strong>bleuir</strong> le sulfate de cuivre anhydre.',
            '<strong>Conservation de la masse :</strong> <code>Masse des réactifs = Masse des produits</code> (rien ne se perd, rien ne se crée !).'
          ],
          tip: '🔥 Une combustion incomplète (manque de O₂) produit du monoxyde de carbone (CO), gaz mortel !'
        };
      }
      return {
        title: `🔥 Briefing Expert (Palier ${level}/10) : Équations & Masse volumique`,
        bullets: [
          '<strong>Équilibrer une équation :</strong> il doit y avoir exactement le <strong>même nombre de chaque atome</strong> avant et après la flèche `→` !',
          'Ex : <code>CH₄ + 2 O₂ → CO₂ + 2 H₂O</code> (1 C, 4 H et 4 O de chaque côté !).',
          '<strong>Masse volumique :</strong> <code>ρ = m ÷ V</code> (en g/cm³ ou kg/m³ ; eau = <code>1 g/cm³ = 1 kg/L</code>).'
        ],
        tip: '🧪 Vérifie toujours que les atomes sont conservés des deux côtés de la flèche !'
      };
    }

    // pc_mouv : Vitesse, Mouvement, Son & Lumière
    if (level <= 3) {
      return {
        title: `🚀 Briefing Palier ${level}/10 : Mouvements & Formule de la Vitesse`,
        bullets: [
          '<strong>Formule de la vitesse :</strong> <code>v = d ÷ t</code> (distance ÷ temps).',
          '<strong>Mouvement uniforme :</strong> vitesse constante • <strong>Accéléré :</strong> vitesse qui augmente • <strong>Ralenti :</strong> vitesse qui diminue.',
          '<strong>Unités :</strong> si <code>d</code> est en <code>km</code> et <code>t</code> en <code>h</code> → <code>v</code> en <code>km/h</code> (ou <code>m</code> et <code>s</code> → <code>m/s</code>).'
        ],
        tip: '🚀 Pense au triangle magique : d = v × t, v = d ÷ t, t = d ÷ v !'
      };
    }
    if (level <= 6) {
      return {
        title: `🚀 Briefing Palier ${level}/10 : Son & Lumière dans l’Univers`,
        bullets: [
          '<strong>Vitesse du son dans l’air :</strong> environ <code>340 m/s</code>. ⚠️ Le son <strong>ne se propage PAS dans le vide</strong> (dans l’espace, aucun bruit !).',
          '<strong>Vitesse de la lumière dans le vide :</strong> environ <code>300 000 km/s</code> (propagation en ligne droite).',
          '<strong>Année-lumière (a.l.) :</strong> c’est une unité de <strong>DISTANCE</strong> (la distance parcourue par la lumière en 1 an), pas de temps !'
        ],
        tip: '⚡ Orage : tu vois l’éclair tout de suite, puis le son met t secondes → distance = 340 × t !'
      };
    }
    return {
      title: `🔥 Briefing Expert (Palier ${level}/10) : Conversions km/h ↔ m/s & Écho`,
      bullets: [
        '<strong>Convertir km/h ↔ m/s :</strong> de <code>m/s → km/h</code> on <strong>multiplie par 3,6</strong> • de <code>km/h → m/s</code> on <strong>divise par 3,6</strong>.',
        '<strong>Calculer distance ou temps :</strong> <code>d = v × t</code> et <code>t = d ÷ v</code>.',
        '<strong>Piège Écho / Sonar :</strong> le son fait un <strong>aller-retour</strong> → <code>d = (v × t) ÷ 2</code> !'
      ],
      tip: '🌌 Utilise la calculatrice intégrée pour les conversions ×3,6 et ÷3,6 !'
    };
  }

  // ==================== 1. ÉLECTRICITÉ (pc_elec) ====================
  const ELEC_CONCEPTS_T1 = [
    { q: 'Quelle est l’unité de l’intensité du courant électrique (I) ?', a: 'L’Ampère (A)', d: ['Le Volt (V)', 'L’Ohm (Ω)', 'Le Watt (W)'], h: 'Son symbole est A, mesuré par un Ampèremètre.', e: 'L’intensité I se mesure en <strong>Ampères (A)</strong>.' },
    { q: 'Quelle est l’unité de la tension électrique (U) ?', a: 'Le Volt (V)', d: ['L’Ampère (A)', 'L’Ohm (Ω)', 'Le Joule (J)'], h: 'Pense aux piles de 1,5 V ou 9 V !', e: 'La tension U se mesure en <strong>Volts (V)</strong>.' },
    { q: 'Quelle est l’unité de la résistance électrique (R) ?', a: 'L’Ohm (Ω)', d: ['Le Volt (V)', 'L’Ampère (A)', 'Le Hertz (Hz)'], h: 'Elle porte le nom du physicien Georg Ohm (symbole Ω).', e: 'La résistance R se mesure en <strong>Ohms (Ω)</strong>.' },
    { q: 'Comment branche-t-on un AMPÈREMÈTRE dans un circuit ?', a: 'En série', d: ['En dérivation (parallèle)', 'Hors du circuit', 'Uniquement sur la pile'], h: 'Astuce : A-S (Ampèremètre en Série) !', e: 'Un ampèremètre se branche toujours <strong>en série</strong> dans la boucle.' },
    { q: 'Comment branche-t-on un VOLTMÈTRE aux bornes d’une lampe ?', a: 'En dérivation (parallèle)', d: ['En série', 'Hors du circuit', 'Entre deux fils coupés'], h: 'Astuce : V-D (Voltmètre en Dérivation) !', e: 'Un voltmètre se branche toujours <strong>en dérivation</strong> aux bornes du dipôle.' },
    { q: 'Quel appareil mesure la tension électrique ?', a: 'Le voltmètre', d: ['L’ampèremètre', 'L’ohmmètre', 'Le dynamomètre'], h: 'Tension en Volts → ...mètre !', e: 'La tension (en Volts) se mesure avec un <strong>voltmètre</strong>.' }
  ];

  function generateElec(level) {
    const roll = Math.random();

    // Paliers 1-3 : Grandeurs, unités, appareils + circuits simples
    if (level <= 3 && roll < 0.65) {
      const item = pick(ELEC_CONCEPTS_T1);
      return {
        topic: 'pc_elec',
        category: `⚡ Électricité • Bases (Palier ${level})`,
        story: '⚡ Le labo de Dr. Stone a besoin d’un électricien de 4ème !',
        prompt: item.q,
        visualHtml: '',
        hint: item.h,
        answer: item.a,
        choices: makeChoices(item.a, item.d),
        forceQcm: true,
        explain: item.e
      };
    }

    // Paliers 6-10 : Loi d'Ohm (U = R × I, I = U / R, R = U / I, y compris avec mA !)
    if (level >= 6 && roll < 0.60) {
      const subtype = randInt(1, 3);
      if (subtype === 1) {
        // Calculer U = R × I
        const R = pick([10, 20, 40, 50, 100, 150, 200]);
        const useMa = level >= 8;
        const I_A = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
        const U = Math.round(R * I_A * 100) / 100;
        const iTxt = useMa ? `${I_A * 1000} mA` : `${fmt(I_A)} A`;
        return {
          topic: 'pc_elec',
          category: `⚡ Électricité • Loi d’Ohm (Palier ${level})`,
          story: '⚡ Active le générateur en appliquant la Loi d’Ohm !',
          prompt: `Une résistance de ${R} Ω est traversée par un courant de ${iTxt}. Quelle est la tension U à ses bornes (en V) ?`,
          visualHtml: `<div class="math-display">R = ${R} Ω &nbsp;•&nbsp; I = ${iTxt} &nbsp;→&nbsp; U = ?</div>`,
          hint: useMa
            ? `Convertis d’abord ${I_A * 1000} mA en Ampères (= ${fmt(I_A)} A), puis fais <strong>U = R × I</strong> !`
            : `Applique la Loi d’Ohm : <strong>U = R × I</strong> !`,
          answer: `${fmt(U)} V`,
          choices: makeChoices(`${fmt(U)} V`, [`${fmt(R / I_A)} V`, `${fmt(U * 10)} V`, `${fmt(U + 5)} V`, `${fmt(Math.max(1, U - 3))} V`]),
          forceQcm: true,
          explain: `${useMa ? `Conversion : ${I_A * 1000} mA = <strong>${fmt(I_A)} A</strong>.<br>` : ''}Loi d’Ohm : U = R × I = ${R} × ${fmt(I_A)} = <strong>${fmt(U)} V</strong>.`
        };
      }
      if (subtype === 2) {
        // Calculer R = U / I
        const I_A = pick([0.2, 0.25, 0.5, 1, 2]);
        const R = pick([20, 30, 40, 50, 60, 100]);
        const U = Math.round(R * I_A * 100) / 100;
        return {
          topic: 'pc_elec',
          category: `⚡ Électricité • Loi d’Ohm (Palier ${level})`,
          story: '⚡ Mesure la résistance de ce composant inconnu !',
          prompt: `Aux bornes d’une résistance, U = ${fmt(U)} V et I = ${fmt(I_A)} A. Combien vaut sa résistance R (en Ω) ?`,
          visualHtml: `<div class="math-display">U = ${fmt(U)} V &nbsp;•&nbsp; I = ${fmt(I_A)} A &nbsp;→&nbsp; R = ?</div>`,
          hint: `Comme U = R × I, alors <strong>R = U ÷ I</strong> !`,
          answer: `${R} Ω`,
          choices: makeChoices(`${R} Ω`, [`${fmt(U * I_A)} Ω`, `${R + 10} Ω`, `${Math.max(5, R - 10)} Ω`]),
          forceQcm: true,
          explain: `R = U ÷ I = ${fmt(U)} ÷ ${fmt(I_A)} = <strong>${R} Ω</strong>.`
        };
      }
      // Subtype 3 : Calculer I = U / R
      const R = pick([10, 20, 25, 40, 50, 100]);
      const I_A = pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6]);
      const U = Math.round(R * I_A * 100) / 100;
      return {
        topic: 'pc_elec',
        category: `⚡ Électricité • Loi d’Ohm (Palier ${level})`,
        story: '⚡ Calcule le courant qui traverse le circuit !',
        prompt: `Une tension de ${fmt(U)} V est appliquée à une résistance de ${R} Ω. Quelle est l’intensité I (en A) ?`,
        visualHtml: `<div class="math-display">U = ${fmt(U)} V &nbsp;•&nbsp; R = ${R} Ω &nbsp;→&nbsp; I = ?</div>`,
        hint: `Comme U = R × I, alors <strong>I = U ÷ R</strong> !`,
        answer: `${fmt(I_A)} A`,
        choices: makeChoices(`${fmt(I_A)} A`, [`${fmt(U * R)} A`, `${fmt(I_A * 2)} A`, `${fmt(I_A + 0.3)} A`]),
        forceQcm: true,
        explain: `I = U ÷ R = ${fmt(U)} ÷ ${R} = <strong>${fmt(I_A)} A</strong>.`
      };
    }

    // Lois des circuits (Série & Dérivation)
    const lawType = randInt(1, 4);
    if (lawType === 1) {
      // Série : additivité des tensions U_gen = U1 + U2
      const u1 = randInt(2, 8);
      const u2 = randInt(2, 7);
      const uGen = u1 + u2;
      const askMissing = level >= 4;
      if (askMissing) {
        return {
          topic: 'pc_elec',
          category: `⚡ Électricité • Circuit en série (Palier ${level})`,
          story: '💡 Deux lampes L₁ et L₂ sont branchées en SÉRIE sur un générateur.',
          prompt: `Le générateur fournit ${uGen} V et la lampe L₁ reçoit ${u1} V. Quelle est la tension aux bornes de L₂ ?`,
          visualHtml: `<div class="math-display">SÉRIE : U_gén = ${uGen} V &nbsp;•&nbsp; U₁ = ${u1} V &nbsp;→&nbsp; U₂ = ?</div>`,
          hint: `En série, les tensions s’additionnent : U_gén = U₁ + U₂, donc <strong>U₂ = U_gén − U₁</strong> !`,
          answer: `${u2} V`,
          choices: makeChoices(`${u2} V`, [`${uGen} V`, `${uGen + u1} V`, `${u2 + 2} V`]),
          forceQcm: true,
          explain: `Loi d’additivité des tensions en série : U₂ = ${uGen} − ${u1} = <strong>${u2} V</strong>.`
        };
      }
      return {
        topic: 'pc_elec',
        category: `⚡ Électricité • Circuit en série (Palier ${level})`,
        story: '💡 Deux lampes L₁ et L₂ sont branchées en SÉRIE.',
        prompt: `On mesure U₁ = ${u1} V et U₂ = ${u2} V. Quelle est la tension du générateur ?`,
        visualHtml: `<div class="math-display">SÉRIE : U₁ = ${u1} V &nbsp;•&nbsp; U₂ = ${u2} V &nbsp;→&nbsp; U_gén = ?</div>`,
        hint: `Dans un circuit en série, les tensions s’additionnent : U_gén = U₁ + U₂ !`,
        answer: `${uGen} V`,
        choices: makeChoices(`${uGen} V`, [`${Math.abs(u1 - u2)} V`, `${u1} V`, `${uGen + 2} V`]),
        forceQcm: true,
        explain: `En série : U_gén = U₁ + U₂ = ${u1} + ${u2} = <strong>${uGen} V</strong>.`
      };
    }
    if (lawType === 2) {
      // Série : unicité de l'intensité
      const iVal = pick([0.15, 0.25, 0.3, 0.45, 0.6]);
      return {
        topic: 'pc_elec',
        category: `⚡ Électricité • Circuit en série (Palier ${level})`,
        story: '⚡ Deux lampes différentes sont branchées en SÉRIE dans une seule boucle.',
        prompt: `L’intensité qui sort du générateur est ${fmt(iVal)} A. Quelle intensité traverse la 2ᵉ lampe ?`,
        visualHtml: `<div class="math-display">SÉRIE : I_gén = ${fmt(iVal)} A &nbsp;→&nbsp; I₂ = ?</div>`,
        hint: `Piège classique ! Dans un circuit en SÉRIE, l’intensité est-elle la même partout ou divisée ?`,
        answer: `${fmt(iVal)} A`,
        choices: makeChoices(`${fmt(iVal)} A`, [`${fmt(iVal / 2)} A`, `${fmt(iVal * 2)} A`, `0 A`]),
        forceQcm: true,
        explain: `Loi d’unicité de l’intensité en série : le courant est <strong>le même partout</strong> → <strong>${fmt(iVal)} A</strong> !`
      };
    }
    if (lawType === 3) {
      // Dérivation : loi des nœuds (additivité des intensités)
      const i1 = pick([100, 150, 200, 250, 300]);
      const i2 = pick([120, 180, 200, 250, 350]);
      const iTot = i1 + i2;
      return {
        topic: 'pc_elec',
        category: `⚡ Électricité • Dérivation / Nœuds (Palier ${level})`,
        story: '⚡ Deux lampes sont branchées en DÉRIVATION (2 branches).',
        prompt: `I₁ = ${i1} mA dans la branche 1 et I₂ = ${i2} mA dans la branche 2. Quelle est l’intensité totale I dans la branche principale ?`,
        visualHtml: `<div class="math-display">DÉRIVATION : I₁ = ${i1} mA &nbsp;•&nbsp; I₂ = ${i2} mA &nbsp;→&nbsp; I = ?</div>`,
        hint: `Loi des nœuds en dérivation : les intensités des branches <strong>s’additionnent</strong> !`,
        answer: `${iTot} mA`,
        choices: makeChoices(`${iTot} mA`, [`${Math.abs(i1 - i2)} mA`, `${i1} mA`, `${iTot + 50} mA`]),
        forceQcm: true,
        explain: `Loi d’additivité des intensités en dérivation : I = I₁ + I₂ = ${i1} + ${i2} = <strong>${iTot} mA</strong>.`
      };
    }
    // Dérivation : unicité de la tension
    const uVal = pick([4.5, 6, 9, 12]);
    return {
      topic: 'pc_elec',
      category: `⚡ Électricité • Circuit en dérivation (Palier ${level})`,
      story: '💡 Deux lampes sont branchées en DÉRIVATION aux bornes d’une pile.',
      prompt: `La pile fournit ${fmt(uVal)} V. Quelle est la tension aux bornes de la 2ᵉ lampe ?`,
      visualHtml: `<div class="math-display">DÉRIVATION : U_pile = ${fmt(uVal)} V &nbsp;→&nbsp; U₂ = ?</div>`,
      hint: `Dans un circuit en DÉRIVATION, la tension est <strong>la même</strong> aux bornes de chaque branche !`,
      answer: `${fmt(uVal)} V`,
      choices: makeChoices(`${fmt(uVal)} V`, [`${fmt(uVal / 2)} V`, `${fmt(uVal * 2)} V`, `0 V`]),
      forceQcm: true,
      explain: `Loi d’unicité de la tension en dérivation : U₁ = U₂ = U_pile = <strong>${fmt(uVal)} V</strong>.`
    };
  }

  // ==================== 2. MATIÈRE & CHIMIE (pc_chimie) ====================
  const CHIMIE_T1 = [
    { q: 'Quelle est la formule chimique de la molécule d’EAU ?', a: 'H₂O', d: ['CO₂', 'O₂', 'CH₄'], h: '2 atomes d’Hydrogène (H) et 1 atome d’Oxygène (O).', e: 'L’eau a pour formule <strong>H₂O</strong>.' },
    { q: 'Quelle est la formule chimique du DIOXYDE DE CARBONE ?', a: 'CO₂', d: ['H₂O', 'O₂', 'CO'], h: '1 Carbone (C) et 2 Oxygènes (di-oxyde → O₂).', e: 'Le dioxyde de carbone s’écrit <strong>CO₂</strong>.' },
    { q: 'Quel gaz représente environ 78 % de l’air que nous respirons ?', a: 'Le diazote (N₂)', d: ['Le dioxygène (O₂)', 'Le dioxyde de carbone (CO₂)', 'L’hydrogène (H₂)'], h: 'C’est le gaz majoritaire (presque 4/5 de l’air), ce n’est PAS l’oxygène !', e: 'L’air contient environ <strong>78 % de diazote (N₂)</strong> et 21 % de dioxygène (O₂).' },
    { q: 'Quel gaz représente environ 21 % de l’air et permet la respiration et les combustions ?', a: 'Le dioxygène (O₂)', d: ['Le diazote (N₂)', 'Le méthane (CH₄)', 'Le dioxyde de carbone (CO₂)'], h: 'Sans lui, un feu s’éteint !', e: 'Le <strong>dioxygène (O₂)</strong> représente environ 21 % de l’air.' },
    { q: 'Dans la molécule de méthane (CH₄), combien y a-t-il d’atomes au total ?', a: '5 atomes (1 C et 4 H)', d: ['4 atomes', '2 atomes', '6 atomes'], h: 'Compte 1 atome de C + 4 atomes de H !', e: 'CH₄ contient 1 Carbone + 4 Hydrogènes = <strong>5 atomes</strong>.' },
    { q: 'Quelle est la couleur conventionnelle de l’atome d’OXYGÈNE (O) en modèles moléculaires ?', a: 'Rouge', d: ['Noir', 'Blanc', 'Bleu'], h: 'Carbone = noir, Hydrogène = blanc, Azote = bleu, Oxygène = ...', e: 'En chimie, l’atome d’oxygène (O) est représenté en <strong>rouge</strong>.' }
  ];

  const CHIMIE_T2 = [
    { q: 'Comment identifie-t-on le dioxyde de carbone (CO₂) au laboratoire ?', a: 'Il trouble l’eau de chaux', d: ['Il rallume une bûchette', 'Il fait bleuir le sulfate de cuivre', 'Il produit une petite détonation'], h: 'C’est un liquide transparent qui devient blanc laiteux !', e: 'Le <strong>CO₂ trouble l’eau de chaux</strong>.' },
    { q: 'Comment identifie-t-on la présence d’EAU (H₂O) ?', a: 'Le sulfate de cuivre anhydre devient bleu', d: ['L’eau de chaux se trouble', 'Une bûchette se rallume', 'La flamme devient verte'], h: 'Une poudre blanche qui change de couleur au contact de l’eau.', e: 'Le <strong>sulfate de cuivre anhydre (blanc) bleuit</strong> au contact de l’eau.' },
    { q: 'Dans une combustion, quel rôle joue le dioxygène (O₂) ?', a: 'Le comburant', d: ['Le combustible', 'Le produit', 'Le catalyseur'], h: 'Le bois/méthane est le combustible ; le O₂ est le...', e: 'Le dioxygène (O₂) est le <strong>comburant</strong> qui permet au combustible de brûler.' },
    { q: 'Quel gaz très toxique se forme lors d’une combustion INCOMPLÈTE (manque de O₂) ?', a: 'Le monoxyde de carbone (CO)', d: ['Le diazote (N₂)', 'Le dioxygène (O₂)', 'L’hélium (He)'], h: 'Un seul oxygène avec le carbone : CO !', e: 'Le manque de O₂ produit du <strong>monoxyde de carbone (CO)</strong>, gaz incolore et mortel.' },
    { q: 'Lors d’une transformation chimique, que fait la masse totale (loi de Lavoisier) ?', a: 'Elle reste strictement identique', d: ['Elle diminue toujours', 'Elle augmente toujours', 'Elle disparaît en fumée'], h: '« Rien ne se perd, rien ne se crée, tout se transforme ! »', e: 'La <strong>masse totale se conserve</strong> : masse des réactifs = masse des produits.' }
  ];

  const CHIMIE_T3 = [
    { q: 'Quelle est l’équation ÉQUILIBRÉE de la combustion complète du méthane (CH₄) ?', a: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', d: ['CH₄ + O₂ → CO₂ + H₂O', 'CH₄ + 2 O₂ → CO₂ + H₂O', '2 CH₄ + O₂ → CO₂ + 2 H₂O'], h: 'Compte les atomes H (4) et O (4) de chaque côté de la flèche !', e: '<strong>CH₄ + 2 O₂ → CO₂ + 2 H₂O</strong> : on a bien 1 C, 4 H et 4 O de chaque côté !' },
    { q: 'Dans « 2 H₂O », combien y a-t-il d’atomes d’hydrogène (H) au total ?', a: '4 atomes H', d: ['2 atomes H', '3 atomes H', '6 atomes H'], h: 'Il y a 2 molécules contenant chacune 2 atomes H : 2 × 2 !', e: '2 × 2 = <strong>4 atomes d’hydrogène</strong> (et 2 atomes d’oxygène).' },
    { q: 'On brûle 12 g de carbone avec 32 g de dioxygène (tout réagit). Quelle masse de CO₂ obtient-on ?', a: '44 g', d: ['20 g', '32 g', '12 g'], h: 'Conservation de la masse : masse des produits = masse des réactifs !', e: '12 g + 32 g = <strong>44 g</strong> de CO₂.' },
    { q: 'Quelle équation est correctement équilibrée pour la formation de l’eau ?', a: '2 H₂ + O₂ → 2 H₂O', d: ['H₂ + O₂ → H₂O', 'H₂ + 2 O₂ → 2 H₂O', '2 H₂ + 2 O₂ → 2 H₂O'], h: 'Il faut 4 H et 2 O de chaque côté !', e: '<strong>2 H₂ + O₂ → 2 H₂O</strong> conserve bien 4 H et 2 O.' }
  ];

  function generateChimie(level) {
    // Paliers 6-10 : calcul de masse volumique ρ = m / V (35% des questions)
    if (level >= 6 && Math.random() < 0.35) {
      const V = pick([10, 20, 25, 50, 100]);
      const rho = pick([0.8, 1, 2.7, 7.8, 8.9, 10.5]);
      const m = Math.round(rho * V * 10) / 10;
      return {
        topic: 'pc_chimie',
        category: `🧪 Chimie • Masse volumique (Palier ${level})`,
        story: '⚗️ Identifie ce métal mystérieux grâce à sa masse volumique !',
        prompt: `Un bloc a une masse m = ${fmt(m)} g et un volume V = ${V} cm³. Quelle est sa masse volumique ρ (en g/cm³) ?`,
        visualHtml: `<div class="math-display">m = ${fmt(m)} g &nbsp;•&nbsp; V = ${V} cm³ &nbsp;→&nbsp; ρ = ?</div>`,
        hint: `Applique la formule <strong>ρ = m ÷ V</strong> !`,
        answer: `${fmt(rho)} g/cm³`,
        choices: makeChoices(`${fmt(rho)} g/cm³`, [`${fmt(m * V)} g/cm³`, `${fmt(rho + 1)} g/cm³`, `${fmt(Math.max(0.2, rho - 0.5))} g/cm³`]),
        forceQcm: true,
        explain: `ρ = m ÷ V = ${fmt(m)} ÷ ${V} = <strong>${fmt(rho)} g/cm³</strong>.`
      };
    }

    const pool = level <= 3 ? CHIMIE_T1 : level <= 6 ? [...CHIMIE_T2, ...CHIMIE_T1] : [...CHIMIE_T3, ...CHIMIE_T2];
    const item = pick(pool);
    return {
      topic: 'pc_chimie',
      category: `🧪 Chimie • Matière & Réactions (Palier ${level})`,
      story: '🧪 Défi d’alchimie en laboratoire de 4ème !',
      prompt: item.q,
      visualHtml: '',
      hint: item.h,
      answer: item.a,
      choices: makeChoices(item.a, item.d),
      forceQcm: true,
      explain: item.e
    };
  }

  // ==================== 3. VITESSE, SON & LUMIÈRE (pc_mouv) ====================
  const MOUV_CONCEPTS = [
    { q: 'Quelle est la vitesse approximative du SON dans l’air ?', a: '340 m/s', d: ['300 000 km/s', '34 m/s', '3 400 m/s'], h: 'Environ 1 km toutes les 3 secondes !', e: 'Dans l’air, le son se propage à environ <strong>340 m/s</strong>.' },
    { q: 'Quelle est la vitesse approximative de la LUMIÈRE dans le vide ?', a: '300 000 km/s', d: ['340 m/s', '3 000 km/h', '300 km/s'], h: 'Elle peut faire 7,5 fois le tour de la Terre en 1 seconde !', e: 'La lumière voyage à environ <strong>300 000 km/s</strong> dans le vide.' },
    { q: 'Peut-on entendre une explosion dans le vide de l’espace ?', a: 'Non, le son a besoin de matière', d: ['Oui, très fort', 'Oui, mais au ralenti', 'Seulement à 300 000 km/s'], h: 'Le son est une vibration de la matière (air, eau, solide).', e: '<strong>Non !</strong> Le son ne se propage pas dans le vide (contrairement à la lumière).' },
    { q: 'L’année-lumière (a.l.) est une unité de...', a: 'Distance', d: ['Temps', 'Vitesse', 'Luminosité'], h: 'Piège classique ! Malgré le mot « année », elle mesure ce que la lumière parcourt.', e: 'L’année-lumière est une unité de <strong>DISTANCE</strong> (~9 500 milliards de km).' },
    { q: 'Un mouvement dont la vitesse reste constante est un mouvement...', a: 'Uniforme', d: ['Accéléré', 'Ralenti', 'Circulaire'], h: 'Vitesse toujours pareille = uni... !', e: 'Vitesse constante = mouvement <strong>uniforme</strong>.' }
  ];

  function generateMouv(level) {
    const roll = Math.random();

    // Concepts Son & Lumière (Paliers 1-6)
    if (level <= 6 && roll < 0.42) {
      const item = pick(MOUV_CONCEPTS);
      return {
        topic: 'pc_mouv',
        category: `🚀 Physique • Son & Lumière (Palier ${level})`,
        story: '🌌 Transmission spatiale ! Vérifie tes connaissances de 4ème.',
        prompt: item.q,
        visualHtml: '',
        hint: item.h,
        answer: item.a,
        choices: makeChoices(item.a, item.d),
        forceQcm: true,
        explain: item.e
      };
    }

    // Paliers 8-10 : Problème d'Orage (d = 340 × t) ou Écho Sonar (d = v × t / 2) ou conversion km/h ↔ m/s
    if (level >= 8 && roll < 0.55) {
      const sub = randInt(1, 3);
      if (sub === 1) {
        const t = randInt(2, 8);
        const d = 340 * t;
        return {
          topic: 'pc_mouv',
          category: `🚀 Physique • Problème Orage (Palier ${level})`,
          story: '⛈️ Un éclair illumine le ciel ! Tu comptes les secondes avant d’entendre le tonnerre.',
          prompt: `Tu entends le tonnerre ${t} secondes après l’éclair (v_son = 340 m/s). À quelle distance est l’orage ?`,
          visualHtml: `<div class="math-display">v = 340 m/s &nbsp;•&nbsp; t = ${t} s &nbsp;→&nbsp; d = ?</div>`,
          hint: `Utilise <strong>d = v × t = 340 × ${t}</strong> !`,
          answer: `${d} m`,
          choices: makeChoices(`${d} m`, [`${d / 2} m`, `${340 + t} m`, `${d + 340} m`]),
          forceQcm: true,
          explain: `d = v × t = 340 × ${t} = <strong>${d} m</strong> (soit ${fmt(d / 1000)} km).`
        };
      }
      if (sub === 2) {
        // Conversion m/s -> km/h (× 3,6) ou km/h -> m/s (÷ 3,6)
        const ms = pick([5, 10, 15, 20, 25, 30]);
        const kmh = Math.round(ms * 3.6);
        const toKmh = Math.random() < 0.5;
        return toKmh
          ? {
              topic: 'pc_mouv',
              category: `🚀 Physique • Conversion vitesse (Palier ${level})`,
              story: '⚡ Flash court à pleine vitesse ! Convertis sa vitesse.',
              prompt: `Convertis ${ms} m/s en km/h :`,
              visualHtml: `<div class="math-display">${ms} m/s &nbsp;→&nbsp; ? km/h</div>`,
              hint: `Pour passer de m/s à km/h, <strong>multiplie par 3,6</strong> !`,
              answer: `${kmh} km/h`,
              choices: makeChoices(`${kmh} km/h`, [`${ms * 3} km/h`, `${ms * 10} km/h`, `${kmh + 10} km/h`]),
              forceQcm: true,
              explain: `${ms} × 3,6 = <strong>${kmh} km/h</strong>.`
            }
          : {
              topic: 'pc_mouv',
              category: `🚀 Physique • Conversion vitesse (Palier ${level})`,
              story: '🏎️ Un vaisseau fonce sur l’autoroute ! Convertis sa vitesse.',
              prompt: `Convertis ${kmh} km/h en m/s :`,
              visualHtml: `<div class="math-display">${kmh} km/h &nbsp;→&nbsp; ? m/s</div>`,
              hint: `Pour passer de km/h à m/s, <strong>divise par 3,6</strong> !`,
              answer: `${ms} m/s`,
              choices: makeChoices(`${ms} m/s`, [`${ms * 2} m/s`, `${Math.round(kmh / 10)} m/s`, `${ms + 5} m/s`]),
              forceQcm: true,
              explain: `${kmh} ÷ 3,6 = <strong>${ms} m/s</strong>.`
            };
      }
      // Sub 3 : Écho / Sonar (aller-retour !)
      const d = pick([170, 340, 510, 680, 850]);
      const t = (2 * d) / 340;
      return {
        topic: 'pc_mouv',
        category: `🚀 Physique • Écho / Sonar (Palier ${level})`,
        story: '🦇 Tu cries face à une falaise et tu entends ton écho revenir !',
        prompt: `L’écho revient au bout de ${t} s (v_son = 340 m/s). À quelle distance se trouve la falaise ?`,
        visualHtml: `<div class="math-display">Aller-retour = ${t} s &nbsp;•&nbsp; v = 340 m/s &nbsp;→&nbsp; d = ?</div>`,
        hint: `Piège ! Le son fait un <strong>aller-retour</strong> : calcule 340 × ${t}, puis <strong>divise par 2</strong> !`,
        answer: `${d} m`,
        choices: makeChoices(`${d} m`, [`${d * 2} m`, `${d / 2} m`, `${d + 170} m`]),
        forceQcm: true,
        explain: `Distance aller-retour = 340 × ${t} = ${d * 2} m.<br>Distance de la falaise = ${d * 2} ÷ 2 = <strong>${d} m</strong>.`
      };
    }

    // Calculs v = d / t, d = v × t, t = d / v
    const calcType = level <= 4 ? 1 : randInt(1, 3);
    if (calcType === 1) {
      const t = pick([2, 3, 4, 5]);
      const v = pick([20, 30, 40, 50, 60, 80, 90, 100]);
      const d = v * t;
      return {
        topic: 'pc_mouv',
        category: `🚀 Physique • Vitesse moyenne (Palier ${level})`,
        story: '🚀 Calcule la vitesse moyenne de ce trajet !',
        prompt: `Un véhicule parcourt ${d} km en ${t} heures. Quelle est sa vitesse moyenne (en km/h) ?`,
        visualHtml: `<div class="math-display">d = ${d} km &nbsp;•&nbsp; t = ${t} h &nbsp;→&nbsp; v = ?</div>`,
        hint: `Formule : <strong>v = d ÷ t</strong> !`,
        answer: `${v} km/h`,
        choices: makeChoices(`${v} km/h`, [`${d * t} km/h`, `${v + 10} km/h`, `${Math.max(5, v - 10)} km/h`]),
        forceQcm: true,
        explain: `v = d ÷ t = ${d} ÷ ${t} = <strong>${v} km/h</strong>.`
      };
    }
    if (calcType === 2) {
      const v = pick([50, 60, 80, 90, 120]);
      const t = pick([2, 3, 4, 2.5]);
      const d = v * t;
      return {
        topic: 'pc_mouv',
        category: `🚀 Physique • Distance parcourue (Palier ${level})`,
        story: '🚀 Calcule la distance parcourue à vitesse constante !',
        prompt: `À une vitesse de ${v} km/h pendant ${fmt(t)} h, quelle distance parcours-tu ?`,
        visualHtml: `<div class="math-display">v = ${v} km/h &nbsp;•&nbsp; t = ${fmt(t)} h &nbsp;→&nbsp; d = ?</div>`,
        hint: `Formule : <strong>d = v × t</strong> !`,
        answer: `${fmt(d)} km`,
        choices: makeChoices(`${fmt(d)} km`, [`${fmt(v / t)} km`, `${fmt(d + 20)} km`, `${fmt(d - 30)} km`]),
        forceQcm: true,
        explain: `d = v × t = ${v} × ${fmt(t)} = <strong>${fmt(d)} km</strong>.`
      };
    }
    const v = pick([50, 60, 80, 100]);
    const t = pick([2, 3, 4, 5]);
    const d = v * t;
    return {
      topic: 'pc_mouv',
      category: `🚀 Physique • Durée du trajet (Palier ${level})`,
      story: '⏱️ Combien de temps va durer cette mission ?',
      prompt: `Tu dois parcourir ${d} km à une vitesse moyenne de ${v} km/h. Combien d’heures cela prendra-t-il ?`,
      visualHtml: `<div class="math-display">d = ${d} km &nbsp;•&nbsp; v = ${v} km/h &nbsp;→&nbsp; t = ?</div>`,
      hint: `Formule : <strong>t = d ÷ v</strong> !`,
      answer: `${t} h`,
      choices: makeChoices(`${t} h`, [`${t + 1} h`, `${Math.max(1, t - 1)} h`, `${t + 2} h`]),
      forceQcm: true,
      explain: `t = d ÷ v = ${d} ÷ ${v} = <strong>${t} h</strong>.`
    };
  }

  // ==================== DÉFIS EXCLUSIFS PALIER 10 (BOSS FINAL 20 PV — PROBLÈMES 2 ÉTAPES !) ====================
  function generatePhysicsP10(world, count = 22) {
    const list = [];
    for (let i = 0; i < count; i++) {
      if (world === 'pc_elec') {
        // Problème 2 étapes : Circuit en série (U_R = U_gén - U_L) PUIS Loi d'Ohm (I = U_R / R) !
        const I = pick([0.1, 0.2, 0.25, 0.4, 0.5]);
        const R = pick([20, 40, 50, 80, 100]);
        const uR = Math.round(R * I * 100) / 100;
        const uL = pick([2, 3, 4, 6]);
        const uGen = uR + uL;
        list.push({
          topic: 'pc_elec',
          category: '👑 BOSS FINAL (20 PV) • Circuit + Ohm',
          story: '⚡ Problème expert en 2 étapes : circuit en série + Loi d’Ohm !',
          prompt: `Un générateur de ${fmt(uGen)} V alimente en SÉRIE une lampe (U_L = ${uL} V) et une résistance R = ${R} Ω. Quelle est l’intensité I du circuit ?`,
          visualHtml: `<div class="math-display">U_gén = ${fmt(uGen)} V • U_L = ${uL} V • R = ${R} Ω → I = ?</div>`,
          hint: `1) Trouve U_R = ${fmt(uGen)} − ${uL} = ${fmt(uR)} V. 2) Applique I = U_R ÷ R !`,
          answer: `${fmt(I)} A`,
          choices: makeChoices(`${fmt(I)} A`, [`${fmt(uGen / R)} A`, `${fmt(I * 2)} A`, `${fmt(I + 0.15)} A`]),
          forceQcm: true,
          explain: `1) Série : U_R = ${fmt(uGen)} − ${uL} = <strong>${fmt(uR)} V</strong>.<br>2) Loi d’Ohm : I = ${fmt(uR)} ÷ ${R} = <strong>${fmt(I)} A</strong>.`
        });
      } else if (world === 'pc_chimie') {
        // Identification de métal par masse volumique
        const metals = [
          { name: 'Aluminium (2,7 g/cm³)', rho: 2.7 },
          { name: 'Fer (7,8 g/cm³)', rho: 7.8 },
          { name: 'Cuivre (8,9 g/cm³)', rho: 8.9 },
          { name: 'Or (19,3 g/cm³)', rho: 19.3 }
        ];
        const target = pick(metals);
        const V = pick([10, 20, 50]);
        const m = Math.round(target.rho * V * 10) / 10;
        list.push({
          topic: 'pc_chimie',
          category: '👑 BOSS FINAL (20 PV) • Enquête Métal',
          story: '🧪 Identifie le métal caché grâce au calcul de masse volumique !',
          prompt: `Un lingot pèse ${fmt(m)} g pour un volume de ${V} cm³. De quel métal s’agit-il ?`,
          visualHtml: `<div class="math-display">m = ${fmt(m)} g &nbsp;•&nbsp; V = ${V} cm³ &nbsp;→&nbsp; ρ = ?</div>`,
          hint: `Calcule ρ = m ÷ V = ${fmt(m)} ÷ ${V}, puis repère le métal correspondant !`,
          answer: target.name,
          choices: shuffle(metals.map((x) => x.name)),
          forceQcm: true,
          explain: `ρ = ${fmt(m)} ÷ ${V} = <strong>${fmt(target.rho)} g/cm³</strong> → c’est de l’<strong>${target.name}</strong> !`
        });
      } else {
        // Problème 2 étapes : calculer v en km/h PUIS convertir en m/s !
        const ms = pick([10, 15, 20, 25, 30]);
        const kmh = Math.round(ms * 3.6);
        const t = pick([2, 3, 4]);
        const d = kmh * t;
        list.push({
          topic: 'pc_mouv',
          category: '👑 BOSS FINAL (20 PV) • Vitesse + Conversion',
          story: '🚀 Problème 2 étapes : trouve la vitesse en km/h puis convertis-la en m/s !',
          prompt: `Un vaisseau parcourt ${d} km en ${t} h. Quelle est sa vitesse en m/s ?`,
          visualHtml: `<div class="math-display">d = ${d} km &nbsp;•&nbsp; t = ${t} h &nbsp;→&nbsp; v = ? m/s</div>`,
          hint: `1) Calcule v = ${d} ÷ ${t} = ${kmh} km/h. 2) Divise par 3,6 pour passer en m/s !`,
          answer: `${ms} m/s`,
          choices: makeChoices(`${ms} m/s`, [`${kmh} m/s`, `${ms * 2} m/s`, `${ms + 5} m/s`]),
          forceQcm: true,
          explain: `1) v = ${d} ÷ ${t} = <strong>${kmh} km/h</strong>.<br>2) ${kmh} ÷ 3,6 = <strong>${ms} m/s</strong>.`
        });
      }
    }
    return list;
  }

  function generateQuest(world, level = 1, count = 8) {
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));
    if (lvl === 10) return generatePhysicsP10(world, count);
    const list = [];
    for (let i = 0; i < count; i++) {
      if (world === 'pc_elec') list.push(generateElec(lvl));
      else if (world === 'pc_chimie') list.push(generateChimie(lvl));
      else list.push(generateMouv(lvl));
    }
    return list;
  }

  return { generateQuest, getBriefing };
})();
