// Générateur procédural de questions Programme Maths 4ème
// Thèmes : Minecraft (Pythagore), Berserk (Relatifs), Pokémon (Statistiques), One Punch Man (Boss Rush)

const MathGen = (() => {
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

  const fmtNum = (n) => {
    if (typeof n !== 'number') return String(n);
    const rounded = Math.round(n * 10) / 10;
    return String(rounded).replace('.', ',');
  };

  function makeNumericChoices(correct, candidates = [], allowNegative = false) {
    const set = new Set([fmtNum(correct)]);
    const cleanCandidates = candidates
      .filter((v) => Number.isFinite(v) && (allowNegative || v > 0))
      .map((v) => Math.round(v * 10) / 10);

    for (const c of cleanCandidates) {
      if (set.size >= 4) break;
      set.add(fmtNum(c));
    }

    let tries = 0;
    while (set.size < 4 && tries < 60) {
      tries++;
      const step = Number.isInteger(correct) ? randInt(1, 5) : pick([0.5, 1, 1.5, 2]);
      const sign = Math.random() < 0.5 ? 1 : -1;
      const val = Math.round((correct + sign * step) * 10) / 10;
      if (!allowNegative && val <= 0) continue;
      set.add(fmtNum(val));
    }
    return shuffle([...set]);
  }

  // ==================== 1. PYTHAGORE (MINECRAFT) ====================
  const PYTH_TRIPLETS_EASY = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17]
  ];

  const PYTH_TRIPLETS_MED = [
    [7, 24, 25],
    [12, 16, 20],
    [10, 24, 26],
    [15, 20, 25],
    [9, 40, 41],
    [12, 35, 37]
  ];

  const MC_STORIES = [
    '⛏️ Tu construis une rampe en blocs de diamant pour sortir d’une grotte.',
    '🔥 Tu poses un pont en obsidienne au-dessus d’un lac de lave du Nether.',
    '🏰 Tu renforces la tour de ta base Minecraft contre un raid de Pillagers.',
    '💎 Tu creuses un tunnel diagonal vers un filon de diamants.',
    '🧱 Tu installes un circuit Redstone en triangle dans ta forteresse.'
  ];

  function renderTriangleSVG({ aLabel, bLabel, cLabel, rightAngle = true, letters = ['A', 'B', 'C'] }) {
    const [L1, L2, L3] = letters;
    // Triangle rectangle en L2 (coin bas-gauche), L1 en haut-gauche, L3 en bas-droite
    const angleMark = rightAngle
      ? `<rect x="64" y="138" width="18" height="18" fill="none" stroke="#facc15" stroke-width="3"/>`
      : `<path d="M 64 134 A 22 22 0 0 1 86 156" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="4 3"/>
         <text x="86" y="144" fill="#facc15" font-size="14" font-weight="900">?</text>`;

    return `
      <div class="pyth-svg-box">
        <svg viewBox="0 0 340 190" role="img" aria-label="Triangle géométrique">
          <!-- Grille blocs façon Minecraft -->
          <defs>
            <pattern id="mcGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(74,222,128,0.12)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="340" height="190" fill="url(#mcGrid)" rx="10"/>

          <!-- Triangle -->
          <polygon points="64,34 64,156 266,156"
            fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="4" stroke-linejoin="round"/>
          ${angleMark}

          <!-- Sommets -->
          <circle cx="64" cy="34" r="4" fill="#4ade80"/>
          <circle cx="64" cy="156" r="4" fill="#facc15"/>
          <circle cx="266" cy="156" r="4" fill="#4ade80"/>

          <text x="48" y="30" fill="#e2e8f0" font-size="15" font-weight="900">${L1}</text>
          <text x="46" y="172" fill="#facc15" font-size="15" font-weight="900">${L2}</text>
          <text x="274" y="170" fill="#e2e8f0" font-size="15" font-weight="900">${L3}</text>

          <!-- Mesures -->
          <text x="52" y="100" text-anchor="end" fill="${aLabel.includes('?') ? '#facc15' : '#86efac'}" font-size="16" font-weight="900">${aLabel}</text>
          <text x="165" y="180" text-anchor="middle" fill="${bLabel.includes('?') ? '#facc15' : '#86efac'}" font-size="16" font-weight="900">${bLabel}</text>
          <text x="182" y="84" text-anchor="start" fill="${cLabel.includes('?') ? '#facc15' : '#38bdf8'}" font-size="17" font-weight="900">${cLabel}</text>
        </svg>
      </div>
    `;
  }

  function generatePythagore(level) {
    const modeRoll = Math.random();
    const letters = pick([['A', 'B', 'C'], ['M', 'N', 'P'], ['S', 'T', 'V'], ['D', 'E', 'F']]);
    const story = pick(MC_STORIES);

    // Niveaux 8 à 10 : Problèmes complexes multi-étapes (Périmètre, Diagonale d'un rectangle, Échelle)
    if (level >= 8 && modeRoll < 0.45) {
      const sub = randInt(1, 2);
      const [a, b, c] = pick([...PYTH_TRIPLETS_EASY, ...PYTH_TRIPLETS_MED]);
      if (sub === 1) {
        // Problème à 2 étapes : trouver l'hypoténuse PUIS calculer le périmètre du triangle !
        const perim = a + b + c;
        return {
          topic: 'pythagore',
          category: `⛏️ Pythagore • Problème (Palier ${level})`,
          story: '🏰 Défi d’architecte expert ! Tu dois clôturer tout le tour de ta base triangulaire.',
          prompt: `Les deux côtés de l’angle droit mesurent ${a} blocs et ${b} blocs. Quel est le PÉRIMÈTRE TOTAL du triangle ${letters.join('')} ?`,
          visualHtml: renderTriangleSVG({ aLabel: `${a}`, bLabel: `${b}`, cLabel: '?', rightAngle: true, letters }),
          hint: `Problème en 2 étapes : 1) Calcule l’hypoténuse avec Pythagore (${a}² + ${b}² = ${c}²). 2) Additionne les 3 côtés !`,
          answer: fmtNum(perim),
          numericAnswer: perim,
          choices: makeNumericChoices(perim, [c, a + b, perim + 2, perim - 3], false),
          explain: `1) Hypoténuse = √(${a}² + ${b}²) = √${c * c} = <strong>${c}</strong>.<br>2) Périmètre = ${a} + ${b} + ${c} = <strong>${perim}</strong>.`
        };
      }
      // Sub 2 : Problème d'échelle / diagonale de mur (avec aire du triangle !)
      const area = (a * b) / 2;
      return {
        topic: 'pythagore',
        category: `⛏️ Pythagore • Problème Aire (Palier ${level})`,
        story: '💎 Tu veux paver tout le sol de ta salle triangulaire en blocs d’émeraude !',
        prompt: `L’hypoténuse vaut ${c} et la base vaut ${b}. Calcule l’AIRE de ce triangle rectangle :`,
        visualHtml: renderTriangleSVG({ aLabel: '?', bLabel: `${b}`, cLabel: `${c}`, rightAngle: true, letters }),
        hint: `2 étapes : 1) Trouve la hauteur manquante avec Pythagore (√(${c}² − ${b}²)). 2) Aire = (Base × Hauteur) ÷ 2 !`,
        answer: fmtNum(area),
        numericAnswer: area,
        choices: makeNumericChoices(area, [a, a * b, (b * c) / 2, area + 4], false),
        explain: `1) Hauteur = √(${c}² − ${b}²) = √${a * a} = <strong>${a}</strong>.<br>2) Aire = (${b} × ${a}) ÷ 2 = <strong>${fmtNum(area)}</strong>.`
      };
    }

    // 1) Réciproque / Contraposée (dès Palier 3)
    if (level >= 3 && modeRoll < 0.30) {
      const isRight = Math.random() < 0.5;
      let a, b, c;
      if (isRight) {
        const pool = level <= 4 ? PYTH_TRIPLETS_EASY : [...PYTH_TRIPLETS_EASY, ...PYTH_TRIPLETS_MED];
        [a, b, c] = pick(pool);
      } else {
        const base = pick(PYTH_TRIPLETS_EASY);
        a = base[0];
        b = base[1];
        c = base[2] + pick([-1, 1, 2]);
        if (c <= Math.max(a, b)) c = base[2] + 1;
      }

      const sumSq = a * a + b * b;
      const hypSq = c * c;
      const ans = isRight ? 'OUI, il est rectangle' : 'NON, pas rectangle';

      return {
        topic: 'pythagore',
        category: `⛏️ Pythagore • Réciproque (Palier ${level})`,
        story,
        prompt: `Le triangle ${letters.join('')} a pour côtés ${a}, ${b} et ${c}. Possède-t-il un angle droit en ${letters[1]} ?`,
        visualHtml: renderTriangleSVG({ aLabel: `${a}`, bLabel: `${b}`, cLabel: `${c}`, rightAngle: false, letters }),
        hint: `Compare le carré du plus grand côté (${c}²) avec la somme des carrés des deux autres (${a}² + ${b}²).`,
        answer: ans,
        choices: ['OUI, il est rectangle', 'NON, pas rectangle'],
        forceQcm: true,
        explain: `Plus grand côté : <strong>${c}² = ${hypSq}</strong>.<br>Autres côtés : <strong>${a}² + ${b}² = ${a * a} + ${b * b} = ${sumSq}</strong>.<br>${
          isRight
            ? `✅ ${hypSq} = ${sumSq} → Le triangle <strong>est rectangle</strong> !`
            : `❌ ${hypSq} ≠ ${sumSq} → Le triangle <strong>n’est pas rectangle</strong> !`
        }`
      };
    }

    // 2) Calculer l'hypoténuse
    if (level <= 2 || modeRoll < 0.65) {
      let a, b, c, approx = false;
      if (level <= 5 || Math.random() < 0.45) {
        const pool = level <= 3 ? PYTH_TRIPLETS_EASY : [...PYTH_TRIPLETS_EASY, ...PYTH_TRIPLETS_MED];
        [a, b, c] = pick(pool);
      } else {
        a = randInt(4, level >= 8 ? 14 : 9);
        b = randInt(5, level >= 8 ? 15 : 10);
        const exact = Math.sqrt(a * a + b * b);
        if (Number.isInteger(exact)) c = exact;
        else {
          c = Math.round(exact * 10) / 10;
          approx = true;
        }
      }

      const sumSq = a * a + b * b;
      const distractors = [a + b, Math.abs(a - b) + 2, Math.round((c + 1) * 10) / 10, Math.round(Math.max(1, c - 1.2) * 10) / 10];

      return {
        topic: 'pythagore',
        category: `⛏️ Pythagore • Hypoténuse (Palier ${level})`,
        story,
        prompt: approx
          ? `Calcule la longueur de l’hypoténuse ${letters[0]}${letters[2]} (arrondie au dixième) :`
          : `Calcule la longueur exacte de l’hypoténuse ${letters[0]}${letters[2]} :`,
        visualHtml: renderTriangleSVG({ aLabel: `${a}`, bLabel: `${b}`, cLabel: `?`, rightAngle: true, letters }),
        hint: `On cherche le plus grand côté : <strong>${letters[0]}${letters[2]}² = ${a}² + ${b}²</strong>, puis racine carrée √.`,
        answer: fmtNum(c),
        numericAnswer: c,
        choices: makeNumericChoices(c, distractors, false),
        explain: `${letters[0]}${letters[2]}² = ${a}² + ${b}² = ${a * a} + ${b * b} = <strong>${sumSq}</strong>.<br>Donc ${letters[0]}${letters[2]} = √${sumSq} ${approx ? '≈' : '='} <strong>${fmtNum(c)}</strong>.`
      };
    }

    // 3) Calculer un côté de l'angle droit
    const pool = level <= 4 ? PYTH_TRIPLETS_EASY : [...PYTH_TRIPLETS_EASY, ...PYTH_TRIPLETS_MED];
    const [a, b, c] = pick(pool);
    const askVertical = Math.random() < 0.5;
    const known = askVertical ? b : a;
    const missing = askVertical ? a : b;
    const missingSeg = askVertical ? `${letters[0]}${letters[1]}` : `${letters[1]}${letters[2]}`;
    const wrongAdd = Math.round(Math.sqrt(c * c + known * known) * 10) / 10;

    return {
      topic: 'pythagore',
      category: `⛏️ Pythagore • Côté manquant (Palier ${level})`,
      story,
      prompt: `L’hypoténuse vaut ${c} et un côté vaut ${known}. Calcule la longueur du côté ${missingSeg} :`,
      visualHtml: renderTriangleSVG({ aLabel: askVertical ? '?' : `${a}`, bLabel: askVertical ? `${b}` : '?', cLabel: `${c}`, rightAngle: true, letters }),
      hint: `On connaît déjà l’hypoténuse (${c}) → il faut <strong>SOUSTRAIRE</strong> : ${missingSeg}² = ${c}² − ${known}².`,
      answer: fmtNum(missing),
      numericAnswer: missing,
      choices: makeNumericChoices(missing, [c - known, wrongAdd, missing + 2, Math.max(1, missing - 1)], false),
      explain: `${missingSeg}² = ${c}² − ${known}² = ${c * c} − ${known * known} = <strong>${missing * missing}</strong>.<br>Donc ${missingSeg} = √${missing * missing} = <strong>${missing}</strong>.`
    };
  }

  // ==================== 2. NOMBRES RELATIFS (BERSERK) ====================
  const BERSERK_STORIES = [
    '⚔️ Un Apôtre surgit de l’Éclipse ! Concentre ton coup de Dragon Slayer.',
    '🩸 L’armure du Berserker s’active : équilibre les forces positives et négatives !',
    '🔥 Guts bloque une attaque démonique : ne te trompe pas de signe !',
    '🌑 La Marque du Sacrifice brille… Un calcul exact pour briser la garde ennemie !'
  ];

  const fmtSigned = (n) => (n < 0 ? `(${n})` : `${n}`);

  function generateRelatifs(level) {
    const story = pick(BERSERK_STORIES);
    const roll = Math.random();
    const diff = level <= 3 ? 1 : level <= 6 ? 2 : 3;

    // Paliers 8 à 10 : Expressions complexes à 2 étages (parenthèses + produit + quotient)
    if (level >= 8 && roll < 0.50) {
      const a = randInt(-6, 5);
      const b = randInt(-6, 6) || -3;
      const c = pick([-4, -3, -2, 3, 4]);
      const d = pick([-6, -4, -3, 3, 4]);
      const q = pick([-5, -4, -3, -2, 2, 3, 4]);
      const div = d * q;
      const part1 = (a + b) * c;
      const ans = part1 + q;
      const expr = `(${a} ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)}) × ${fmtSigned(c)} + ${fmtSigned(div)} ÷ ${fmtSigned(d)}`;
      return {
        topic: 'relatifs',
        category: `⚔️ Relatifs • Défi Expert (Palier ${level})`,
        story,
        prompt: `Calcule cette grande expression étape par étape :`,
        visualHtml: `<div class="math-display" style="font-size:clamp(1.2rem,3vw,1.8rem);">${expr}</div>`,
        hint: `Sépare en 2 blocs : 1) Calcule (${a} ${b >= 0 ? '+' : '−'} ${Math.abs(b)}) × ${fmtSigned(c)}. 2) Calcule ${fmtSigned(div)} ÷ ${fmtSigned(d)}. 3) Additionne les deux !`,
        answer: fmtNum(ans),
        numericAnswer: ans,
        choices: makeNumericChoices(ans, [-ans, part1 - q, ans + 4, ans - 3], true),
        explain: `1) (${a + b}) × ${fmtSigned(c)} = <strong>${part1}</strong>.<br>2) ${fmtSigned(div)} ÷ ${fmtSigned(d)} = <strong>${q}</strong>.<br>3) ${part1} + ${fmtSigned(q)} = <strong>${ans}</strong>.`
      };
    }

    if (level >= 6 && roll < 0.60) {
      // Priorités opératoires niveau Classe S
      const subtype = randInt(1, 3);
      if (subtype === 1) {
        const a = randInt(-6, 8);
        const b = pick([-5, -4, -3, -2, 2, 3, 4]);
        const c = pick([-6, -5, -4, -3, -2]);
        const prod = b * c;
        const ans = a + prod;
        const expr = `${a} + ${fmtSigned(b)} × ${fmtSigned(c)}`;
        const wrongNoPrio = (a + b) * c;
        return {
          topic: 'relatifs',
          category: '⚔️ Relatifs • Priorités',
          story,
          prompt: `Calcule en respectant les priorités opératoires :`,
          visualHtml: `<div class="math-display">${expr}</div>`,
          hint: `La multiplication (×) est prioritaire ! Calcule d'abord <strong>${fmtSigned(b)} × ${fmtSigned(c)}</strong>.`,
          answer: fmtNum(ans),
          numericAnswer: ans,
          choices: makeNumericChoices(ans, [-ans, wrongNoPrio, a - prod, ans + 2], true),
          explain: `1) Multiplication d'abord : ${fmtSigned(b)} × ${fmtSigned(c)} = <strong>${prod}</strong>.<br>2) Puis addition : ${a} + ${fmtSigned(prod)} = <strong>${ans}</strong>.`
        };
      }
      if (subtype === 2) {
        const a = randInt(-8, 6);
        const b = randInt(-7, 9);
        const c = pick([-4, -3, -2, 3, 4]);
        const par = a + b;
        const ans = par * c;
        const expr = `(${a} ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)}) × ${fmtSigned(c)}`;
        return {
          topic: 'relatifs',
          category: '⚔️ Relatifs • Parenthèses',
          story,
          prompt: `Calcule cette expression :`,
          visualHtml: `<div class="math-display">${expr}</div>`,
          hint: `Commence par l’intérieur des parenthèses, puis multiplie par ${c}.`,
          answer: fmtNum(ans),
          numericAnswer: ans,
          choices: makeNumericChoices(ans, [-ans, a + b * c, ans + c, ans - 2], true),
          explain: `1) Parenthèses : ${a} ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)} = <strong>${par}</strong>.<br>2) Produit : ${par} × ${fmtSigned(c)} = <strong>${ans}</strong>.`
        };
      }
      // Subtype 3 : a - b * c
      const a = randInt(5, 18);
      const b = pick([2, 3, 4, 5]);
      const c = pick([-6, -5, -4, -3, -2]);
      const prod = b * c; // négatif
      const ans = a - prod; // a + |prod|
      const expr = `${a} − ${b} × ${fmtSigned(c)}`;
      return {
        topic: 'relatifs',
        category: '⚔️ Relatifs • Priorités',
        story,
        prompt: `Attention au signe moins ! Calcule :`,
        visualHtml: `<div class="math-display">${expr}</div>`,
        hint: `Calcule d'abord ${b} × (${c}) = ${prod}, puis fais ${a} − (${prod}). Soustraire un négatif revient à additionner !`,
        answer: fmtNum(ans),
        numericAnswer: ans,
        choices: makeNumericChoices(ans, [a + prod, (a - b) * c, -ans, ans - 4], true),
        explain: `1) ${b} × (${c}) = <strong>${prod}</strong>.<br>2) ${a} − (${prod}) = ${a} + ${Math.abs(prod)} = <strong>${ans}</strong>.`
      };
    }

    // Division de relatifs (Diff 2 & 3)
    if (diff >= 2 && roll < 0.45) {
      const divisor = pick([-9, -8, -7, -6, -5, -4, -3, -2, 3, 4, 5, 6, 7, 8]);
      const quotient = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
      // S'assurer qu'il y a au moins un négatif
      const finalDivisor = divisor > 0 && quotient > 0 ? -divisor : divisor;
      const dividend = finalDivisor * quotient;
      const expr = `${fmtSigned(dividend)} ÷ ${fmtSigned(finalDivisor)}`;

      const sameSign = (dividend < 0 && finalDivisor < 0) || (dividend > 0 && finalDivisor > 0);
      return {
        topic: 'relatifs',
        category: '⚔️ Relatifs • Division',
        story,
        prompt: `Calcule ce quotient de nombres relatifs :`,
        visualHtml: `<div class="math-display">${expr}</div>`,
        hint: `Règle des signes : mêmes signes = <strong>(+)</strong>, signes contraires = <strong>(−)</strong>.`,
        answer: fmtNum(quotient),
        numericAnswer: quotient,
        choices: makeNumericChoices(quotient, [-quotient, quotient + 1, quotient - 2, -quotient + 1], true),
        explain: `${sameSign ? 'Mêmes signes → résultat positif (+).' : 'Signes contraires → résultat négatif (−).'}<br>${Math.abs(dividend)} ÷ ${Math.abs(finalDivisor)} = ${Math.abs(quotient)} → <strong>${quotient}</strong>.`
      };
    }

    // Multiplication de relatifs
    if (roll < 0.65) {
      let a = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
      let b = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
      if (a > 0 && b > 0) a = -a;
      const ans = a * b;
      const expr = `${fmtSigned(a)} × ${fmtSigned(b)}`;
      const sameSign = a < 0 && b < 0;

      return {
        topic: 'relatifs',
        category: '⚔️ Relatifs • Multiplication',
        story,
        prompt: `Applique la règle des signes et calcule :`,
        visualHtml: `<div class="math-display">${expr}</div>`,
        hint: `Mêmes signes = <strong>(+)</strong> • Signes contraires = <strong>(−)</strong>.`,
        answer: fmtNum(ans),
        numericAnswer: ans,
        choices: makeNumericChoices(ans, [-ans, a + b, ans + Math.abs(a), ans - Math.abs(b)], true),
        explain: `${sameSign ? '(−) × (−) donne (+)' : 'Signes contraires → résultat (−)'}.<br>${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(ans)} → <strong>${ans}</strong>.`
      };
    }

    // Addition / Soustraction de relatifs
    const isSub = Math.random() < 0.55;
    const maxVal = diff === 1 ? 12 : 20;
    let a = randInt(-maxVal, maxVal);
    let b = randInt(-maxVal, maxVal);
    if (a === 0) a = -5;
    if (b === 0) b = -4;
    if (!isSub && a > 0 && b > 0) a = -a;
    if (isSub && a > 0 && b > 0 && a > b) b = -b;

    const ans = isSub ? a - b : a + b;
    const expr = isSub ? `${a} − ${fmtSigned(b)}` : `${a} + ${fmtSigned(b)}`;

    let explain = '';
    if (isSub && b < 0) {
      explain = `Soustraire (${b}) revient à <strong>ajouter ${Math.abs(b)}</strong> :<br>${a} + ${Math.abs(b)} = <strong>${ans}</strong>.`;
    } else if (isSub) {
      explain = `On part de ${a} et on recule de ${b} → <strong>${ans}</strong>.`;
    } else {
      explain = `${a} + ${fmtSigned(b)} = <strong>${ans}</strong> (pense à l'ascenseur : tu pars à l'étage ${a}).`;
    }

    return {
      topic: 'relatifs',
      category: isSub ? '⚔️ Relatifs • Soustraction' : '⚔️ Relatifs • Addition',
      story,
      prompt: `Calcule rapidement :`,
      visualHtml: `<div class="math-display">${expr}</div>`,
      hint: isSub && b < 0
        ? `Astuce : <strong>− (−${Math.abs(b)})</strong> se transforme en <strong>+ ${Math.abs(b)}</strong> !`
        : `Imagine un ascenseur : tu pars de l’étage ${a}, puis tu montes (+) ou tu descends (−).`,
      answer: fmtNum(ans),
      numericAnswer: ans,
      choices: makeNumericChoices(ans, [-ans, a + b, a - b, ans + 2, ans - 2], true),
      explain
    };
  }

  // ==================== 3. STATISTIQUES (POKÉMON) ====================
  const POKEMON_POOL = [
    { name: 'Pikachu', emoji: '⚡' },
    { name: 'Dracaufeu', emoji: '🔥' },
    { name: 'Ectoplasma', emoji: '👻' },
    { name: 'Ronflex', emoji: '😴' },
    { name: 'Lucario', emoji: '🥊' },
    { name: 'Mewtwo', emoji: '🔮' },
    { name: 'Tortank', emoji: '💧' },
    { name: 'Rayquaza', emoji: '🐉' },
    { name: 'Amphinobi', emoji: '🌊' }
  ];

  function renderPokeCards(items, unit = 'PV') {
    return `
      <div class="poke-cards-row" id="poke-cards-row">
        ${items
          .map(
            (it) => `
          <div class="poke-stat-card" data-val="${it.val}">
            <div class="poke-emoji">${it.emoji}</div>
            <div class="poke-name">${it.name}</div>
            <div class="poke-val">${it.val}</div>
            <div class="poke-sub">${unit}</div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function generateStats(level) {
    const roll = Math.random();
    const diff = level <= 3 ? 1 : level <= 6 ? 2 : 3;
    const unit = pick(['PV', 'PC', 'ATQ', 'SPD']);

    // Paliers 8 à 10 : Problème inverse complexe (trouver la valeur manquante pour atteindre une moyenne cible !)
    if (level >= 8 && roll < 0.42) {
      const targetMean = randInt(14, 24);
      const count = 4;
      const totalNeeded = targetMean * count;
      const v1 = targetMean + randInt(-5, 4);
      const v2 = targetMean + randInt(-4, 5);
      const v3 = targetMean + randInt(-4, 3);
      const missing = totalNeeded - (v1 + v2 + v3);
      const team = shuffle(POKEMON_POOL).slice(0, 4);
      const items = [
        { ...team[0], val: v1 },
        { ...team[1], val: v2 },
        { ...team[2], val: v3 },
        { ...team[3], val: '?' }
      ];
      return {
        topic: 'stats',
        category: `⚡ Stats • Problème Moyenne (Palier ${level})`,
        story: '🏆 Problème de Ligue Pokémon ! Il manque la stat du 4ᵉ Pokémon de ton équipe.',
        prompt: `Tu veux que ton équipe de 4 Pokémon ait exactement ${targetMean} ${unit} de MOYENNE. Quelle doit être la valeur du 4ᵉ Pokémon ?`,
        visualHtml: renderPokeCards(items, unit),
        hint: `Pour avoir ${targetMean} de moyenne sur 4 Pokémon, la somme totale doit être <strong>${targetMean} × 4 = ${totalNeeded}</strong> !`,
        answer: fmtNum(missing),
        numericAnswer: missing,
        choices: makeNumericChoices(missing, [targetMean, missing + 2, missing - 3, v1 + v2 + v3], false),
        explain: `Somme totale voulue : ${targetMean} × 4 = <strong>${totalNeeded}</strong>.<br>Somme des 3 premiers : ${v1} + ${v2} + ${v3} = ${v1 + v2 + v3}.<br>Valeur manquante : ${totalNeeded} − ${v1 + v2 + v3} = <strong>${missing}</strong>.`
      };
    }

    // 1) Moyenne pondérée / Tableau d'effectifs (dès Palier 5)
    if (level >= 5 && roll < 0.35) {
      // Choisir 3 valeurs et effectifs dont la somme des effectifs = 10 ou 5 pour tomber juste !
      const totalEff = pick([5, 10]);
      let effs;
      if (totalEff === 5) {
        effs = pick([[2, 2, 1], [1, 3, 1], [2, 1, 2]]);
      } else {
        effs = pick([[3, 5, 2], [2, 4, 4], [4, 4, 2], [2, 6, 2]]);
      }
      const base = randInt(1, 3) * 10;
      const vals = [base, base + 10, base + 20];
      const weightedSum = vals[0] * effs[0] + vals[1] * effs[1] + vals[2] * effs[2];
      const mean = Math.round((weightedSum / totalEff) * 10) / 10;

      const tableHtml = `
        <table class="freq-table">
          <thead>
            <tr>
              <th>Puissance (${unit})</th>
              <th>${vals[0]}</th>
              <th>${vals[1]}</th>
              <th>${vals[2]}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Nombre de Pokémon</strong></td>
              <td>${effs[0]}</td>
              <td>${effs[1]}</td>
              <td>${effs[2]}</td>
            </tr>
          </tbody>
        </table>
      `;

      const simpleMean = Math.round(((vals[0] + vals[1] + vals[2]) / 3) * 10) / 10;
      return {
        topic: 'stats',
        category: '⚡ Stats • Moyenne pondérée',
        story: '🧪 Le Professeur Chen analyse ton PC Pokémon pour la Ligue !',
        prompt: `Calcule la puissance moyenne de ce groupe de ${totalEff} Pokémon :`,
        visualHtml: tableHtml,
        hint: `Multiplie chaque puissance par son effectif, additionne tout, puis divise par l'effectif total (${totalEff}).`,
        answer: fmtNum(mean),
        numericAnswer: mean,
        choices: makeNumericChoices(mean, [simpleMean, mean + 2, mean - 2, mean + 5], false),
        explain: `Total = (${vals[0]}×${effs[0]}) + (${vals[1]}×${effs[1]}) + (${vals[2]}×${effs[2]}) = <strong>${weightedSum}</strong>.<br>Effectif total = ${effs.join(' + ')} = <strong>${totalEff}</strong> → Moyenne = ${weightedSum} ÷ ${totalEff} = <strong>${fmtNum(mean)}</strong>.`
      };
    }

    // 2) Étendue (Écart) (~28%)
    if (roll < 0.56) {
      const count = diff === 1 ? 4 : 5;
      const team = shuffle(POKEMON_POOL).slice(0, count);
      const values = team.map(() => randInt(12, diff === 1 ? 65 : 140));
      const items = team.map((p, i) => ({ ...p, val: values[i] }));
      const maxV = Math.max(...values);
      const minV = Math.min(...values);
      const range = maxV - minV;

      return {
        topic: 'stats',
        category: '⚡ Stats • Étendue (Écart)',
        story: '📊 Tu vérifies si ton équipe Pokémon est équilibrée avant l’Arène !',
        prompt: `Quelle est l’étendue (l’écart entre le max et le min) des ${unit} de ton équipe ?`,
        visualHtml: renderPokeCards(items, unit),
        hint: `Repère le Pokémon le PLUS FORT (Max) et le PLUS FAIBLE (Min), puis fais <strong>Max − Min</strong>.`,
        answer: fmtNum(range),
        numericAnswer: range,
        choices: makeNumericChoices(range, [maxV, maxV + minV, range + 4, Math.max(1, range - 3)], false),
        explain: `Maximum = <strong>${maxV}</strong> • Minimum = <strong>${minV}</strong>.<br>Étendue = ${maxV} − ${minV} = <strong>${range}</strong>.`
      };
    }

    // 3) Médiane (~24%) — avec outil interactif "Trier les cartes" !
    if (roll < 0.80) {
      const isEven = diff >= 2 && Math.random() < 0.5;
      const count = isEven ? pick([4, 6]) : pick([5, diff === 3 ? 7 : 5]);
      const team = shuffle(POKEMON_POOL).slice(0, count);

      // Générer des valeurs distinctes pour la clarté
      const valsSet = new Set();
      while (valsSet.size < count) {
        valsSet.add(randInt(10, 90));
      }
      const unsorted = shuffle([...valsSet]);
      const sorted = [...unsorted].sort((a, b) => a - b);

      let median;
      let explain;
      if (!isEven) {
        const midIdx = Math.floor(count / 2);
        median = sorted[midIdx];
        explain = `Série triée : <strong>${sorted.join(' ; ')}</strong>.<br>Il y a ${count} valeurs (impair) : la médiane est la ${midIdx + 1}ᵉ valeur = <strong>${median}</strong>.`;
      } else {
        const m1 = sorted[count / 2 - 1];
        const m2 = sorted[count / 2];
        median = Math.round(((m1 + m2) / 2) * 10) / 10;
        explain = `Série triée : <strong>${sorted.join(' ; ')}</strong>.<br>Il y a ${count} valeurs (pair) : moyenne des 2 du milieu → (${m1} + ${m2}) ÷ 2 = <strong>${fmtNum(median)}</strong>.`;
      }

      const items = team.map((p, i) => ({ ...p, val: unsorted[i] }));
      const wrongUnsortedMid = unsorted[Math.floor(count / 2)];
      const meanWrong = Math.round((unsorted.reduce((s, v) => s + v, 0) / count) * 10) / 10;

      return {
        topic: 'stats',
        category: '⚡ Stats • Médiane',
        story: '⚡ Le Pokédex a mélangé les cartes de ton équipe !',
        prompt: `Quelle est la MÉDIANE des ${unit} de cette série ?`,
        visualHtml: renderPokeCards(items, unit),
        canSortCards: true,
        hint: isEven
          ? `Clique sur "Trier les cartes", puis fais la moyenne des <strong>2 valeurs du milieu</strong> !`
          : `Clique sur "Trier les cartes" du plus petit au plus grand, puis prends la valeur <strong>pile au milieu</strong> !`,
        answer: fmtNum(median),
        numericAnswer: median,
        choices: makeNumericChoices(median, [wrongUnsortedMid, meanWrong, sorted[0], sorted[count - 1]], false),
        explain
      };
    }

    // 4) Moyenne simple (~20%)
    const count = diff === 1 ? 4 : 5;
    const team = shuffle(POKEMON_POOL).slice(0, count);
    // Construire une série dont la moyenne tombe juste (ou .5 en diff >= 2)
    const targetMean = diff === 1 ? randInt(12, 40) : randInt(15, 55);
    const totalTarget = targetMean * count;
    const values = [];
    let running = 0;
    for (let i = 0; i < count - 1; i++) {
      const v = Math.max(5, targetMean + randInt(-12, 12));
      values.push(v);
      running += v;
    }
    let last = totalTarget - running;
    if (last <= 0) {
      // Ajustement propre
      const shift = Math.abs(last) + 10;
      values[0] -= shift;
      if (values[0] < 4) values[0] = 6;
      const sumAll = values.reduce((a, b) => a + b, 0);
      const remainder = sumAll % count;
      last = count - remainder + randInt(1, 4) * count;
    }
    values.push(last);
    const sum = values.reduce((a, b) => a + b, 0);
    const exactMean = Math.round((sum / count) * 10) / 10;
    const items = team.map((p, i) => ({ ...p, val: values[i] }));

    return {
      topic: 'stats',
      category: '⚡ Stats • Moyenne',
      story: '🏆 Tu prépares ton équipe pour affronter le Conseil des 4 !',
      prompt: `Calcule la MOYENNE des ${unit} de ces ${count} Pokémon :`,
      visualHtml: renderPokeCards(items, unit),
      hint: `Additionne les ${count} valeurs (${values.join(' + ')}), puis divise le total par <strong>${count}</strong>.`,
      answer: fmtNum(exactMean),
      numericAnswer: exactMean,
      choices: makeNumericChoices(exactMean, [exactMean + 2, exactMean - 2, exactMean + 4, sum], false),
      explain: `Somme = ${values.join(' + ')} = <strong>${sum}</strong>.<br>Moyenne = ${sum} ÷ ${count} = <strong>${fmtNum(exactMean)}</strong>.`
    };
  }

  // ==================== 4. FRACTIONS 4ÈME (SUPER SMASH BROS) ====================
  const SMASH_STORIES = [
    '💥 Final Smash chargé ! Calcule cette fraction pour éjecter Bowser hors du stage !',
    '⚡ Mario et Kirby combinent leurs attaques : simplifie ou calcule cette fraction !',
    '🔥 Bataille sur Destination Finale ! Un calcul exact pour garder tes pourcentages !',
    '🏆 Balle Smash apparue ! Trouve la fraction exacte avant Ganondorf !'
  ];

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function simplifyFrac(num, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    const g = gcd(num, den);
    return [num / g, den / g];
  }

  function fmtFracText(num, den) {
    const [n, d] = simplifyFrac(num, den);
    return d === 1 ? `${n}` : `${n}/${d}`;
  }

  function fracHTML(num, den) {
    return `<span class="frac"><span class="frac-n">${num}</span><span class="frac-d">${den}</span></span>`;
  }

  function makeFracChoices(ansNum, ansDen, extras = []) {
    const [an, ad] = simplifyFrac(ansNum, ansDen);
    const correctStr = fmtFracText(an, ad);
    const set = new Set([correctStr]);

    for (const [en, ed] of extras) {
      if (set.size >= 4) break;
      if (!ed || !Number.isFinite(en) || !Number.isFinite(ed)) continue;
      set.add(fmtFracText(en, ed));
    }

    let tries = 0;
    while (set.size < 4 && tries < 50) {
      tries++;
      const dn = randInt(-3, 3);
      const dd = pick([0, 0, 1, 2]);
      const cn = an + (dn === 0 ? 1 : dn);
      const cd = Math.max(2, ad + dd);
      if (cn === 0) continue;
      set.add(fmtFracText(cn, cd));
    }
    return shuffle([...set]);
  }

  function getFractionsBriefing(level) {
    if (level <= 2) {
      return {
        title: `💥 Briefing Palier ${level}/10 : Même dénominateur (+ et −)`,
        bullets: [
          'Quand le nombre du bas (le <strong>dénominateur</strong>) est <strong>le même</strong>, c’est super simple !',
          'On <strong>garde le dénominateur</strong> et on additionne ou soustrait <strong>uniquement les numérateurs</strong> : <code>3/7 + 2/7 = (3 + 2)/7 = 5/7</code>.',
          'À la fin, vérifie toujours si tu peux <strong>simplifier</strong> : <code>4/8 = 1/2</code> !'
        ],
        tip: '⚠️ Piège n°1 : on n’additionne JAMAIS les dénominateurs entre eux !'
      };
    }
    if (level <= 4) {
      return {
        title: `💥 Briefing Palier ${level}/10 : Dénominateurs multiples & Entiers`,
        bullets: [
          'Si un dénominateur est dans la table de l’autre (ex : <code>1/2 + 1/4</code>), transforme <strong>une seule fraction</strong> en multipliant le haut ET le bas par le même nombre : <code>1/2 = (1×2)/(2×2) = 2/4</code>.',
          'Ensuite tu calcules : <code>2/4 + 1/4 = 3/4</code> !',
          '<strong>Astuce Entier ± Fraction :</strong> transforme l’entier en fraction sur le même dénominateur : <code>2 = 2/1 = 10/5</code> → <code>2 − 3/5 = 10/5 − 3/5 = 7/5</code> !'
        ],
        tip: '💡 Multiplie toujours le HAUT et le BAS par le même nombre pour ne pas changer la fraction !'
      };
    }
    if (level <= 6) {
      return {
        title: `💥 Briefing Palier ${level}/10 : Dénominateurs différents`,
        bullets: [
          'Quand aucun dénominateur n’est multiple de l’autre (ex : <code>2/3 + 1/4</code>), trouve un <strong>dénominateur commun</strong> (souvent <code>3 × 4 = 12</code> ou le PPCM).',
          'Transforme les <strong>deux fractions</strong> : <code>2/3 = 8/12</code> et <code>1/4 = 3/12</code>.',
          'Additionne ou soustrais les numérateurs : <code>8/12 + 3/12 = 11/12</code> (puis simplifie si possible !).'
        ],
        tip: '🎯 Astuce croisée : (a/b) ± (c/d) = (a×d ± c×b) / (b×d), puis simplifie !'
      };
    }
    if (level <= 8) {
      return {
        title: `🔥 Briefing Palier ${level}/10 : Fractions avec signes (−) et 3 termes`,
        bullets: [
          'Mets d’abord toutes les fractions au <strong>même dénominateur positif</strong>.',
          'Applique la <strong>règle des relatifs</strong> au numérateur : <code>−1/2 + 3/4 = −2/4 + 3/4 = 1/4</code>.',
          '<strong>Rappel magique :</strong> soustraire une fraction négative = <strong>additionner</strong> → <code>1/2 − (−1/3) = 1/2 + 1/3 = 5/6</code> !'
        ],
        tip: '⚡ Attention aux signes (−) devant les fractions : garde bien le signe avec le numérateur !'
      };
    }
    return {
      title: `🏆 Briefing Boss Final (Palier ${level}/10) : Enchaînements & Problèmes !`,
      bullets: [
        'Avec <strong>3 fractions</strong> (ex : <code>1/2 + 1/3 − 1/4</code>), mets les 3 sur un <strong>dénominateur commun unique</strong> (ici <code>12</code> : <code>6/12 + 4/12 − 3/12 = 7/12</code>).',
        'S’il y a des <strong>parenthèses</strong>, calcule d’abord l’intérieur des parenthèses !',
        'Pour les <strong>problèmes de reste</strong>, rappelle-toi que le total vaut <code>1 = d/d</code>.'
      ],
      tip: '💥 Tu es prêt pour le Final Smash des Fractions !'
    };
  }

  function generateFractions(level) {
    const story = pick(SMASH_STORIES);
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));

    // Helper pour construire une addition/soustraction de 2 fractions avec explication ultra-détaillée
    function buildTwoFrac(n1, d1, n2, d2, isSub, label) {
      const cd = (d1 * d2) / gcd(d1, d2);
      const m1 = cd / d1;
      const m2 = cd / d2;
      const nn1 = n1 * m1;
      const nn2 = n2 * m2;
      const rawNum = isSub ? nn1 - nn2 : nn1 + nn2;
      const [an, ad] = simplifyFrac(rawNum, cd);
      const ans = fmtFracText(an, ad);
      const opSym = isSub ? '−' : '+';
      const rightDisplay = n2 < 0 ? `(${fracHTML(n2, d2)})` : fracHTML(n2, d2);

      let step1 = '';
      if (d1 === d2) {
        step1 = `Même dénominateur (${d1}) : on garde ${d1} en bas.`;
      } else {
        const t1 = m1 === 1 ? `${n1}/${d1}` : `${n1}/${d1} = (${n1}×${m1})/(${d1}×${m1}) = <strong>${nn1}/${cd}</strong>`;
        const t2 = m2 === 1 ? `${n2}/${d2}` : `${n2}/${d2} = (${n2}×${m2})/(${d2}×${m2}) = <strong>${nn2}/${cd}</strong>`;
        step1 = `Dénominateur commun <strong>${cd}</strong> : ${t1} et ${t2}.`;
      }

      const rawStr = `${rawNum}/${cd}`;
      const simpNote = rawStr !== ans ? ` → simplifié : <strong>${ans}</strong>` : ` = <strong>${ans}</strong>`;
      const step2 = `Numérateur : ${nn1} ${opSym} ${n2 < 0 ? `(${nn2})` : nn2} = <strong>${rawNum}</strong> → ${rawStr}${simpNote}.`;

      return {
        topic: 'fractions',
        category: `💥 Fractions • ${label} (Palier ${lvl})`,
        story,
        prompt: `Calcule et donne le résultat sous forme simplifiée :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">${opSym}</span> ${rightDisplay}</div>`,
        hint: d1 === d2
          ? `Même dénominateur (${d1}) ! Calcule juste ${n1} ${opSym} ${n2 < 0 ? `(${n2})` : n2} au numérateur, puis simplifie si possible.`
          : `Mets les deux fractions sur <strong>${cd}</strong> : ${n1}/${d1} = ${nn1}/${cd} et ${n2}/${d2} = ${nn2}/${cd}, puis calcule !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [
          [isSub ? n1 - n2 : n1 + n2, d1 + d2],
          [-an, ad],
          [an + 1, ad],
          [an - 1, ad]
        ]),
        explain: `${step1}<br>${step2}`
      };
    }

    // PALIER 1 : Additions même dénominateur (bases solides)
    if (lvl === 1) {
      const d = pick([4, 5, 6, 7, 8, 9, 10]);
      const n1 = randInt(1, d - 2);
      const n2 = randInt(1, d - 1);
      return buildTwoFrac(n1, d, n2, d, false, 'Addition même dénom.');
    }

    // PALIER 2 : Additions & Soustractions même dénominateur (avec simplification)
    if (lvl === 2) {
      const isSub = Math.random() < 0.55;
      const d = pick([6, 8, 9, 10, 12]);
      const n1 = randInt(isSub ? 4 : 1, d + 2);
      const n2 = randInt(1, isSub ? n1 - 1 : d - 1);
      return buildTwoFrac(n1, d, n2, d, isSub, isSub ? 'Soustraction même dénom.' : 'Addition même dénom.');
    }

    // PALIER 3 : Un dénominateur multiple de l'autre (+ et −)
    if (lvl === 3) {
      const isSub = Math.random() < 0.48;
      const d1 = pick([2, 3, 4, 5]);
      const k = pick([2, 3]);
      const d2 = d1 * k;
      let n1 = randInt(1, d1 + 1);
      let n2 = randInt(1, d2 - 1);
      if (isSub && n1 * k <= n2) n1 = Math.ceil((n2 + 1) / k);
      return Math.random() < 0.5
        ? buildTwoFrac(n1, d1, n2, d2, isSub, 'Dénominateurs multiples')
        : buildTwoFrac(isSub ? Math.max(n2 + 2, n1 * k + 1) : n2, d2, n1, d1, isSub, 'Dénominateurs multiples');
    }

    // PALIER 4 : Entier ± Fraction (50%) + Dénominateurs multiples (50%)
    if (lvl === 4 && Math.random() < 0.55) {
      const isSub = Math.random() < 0.55;
      const whole = randInt(1, 4);
      const d = pick([3, 4, 5, 6, 7]);
      const n = randInt(1, isSub ? whole * d - 1 : d + 2);
      const rawNum = isSub ? whole * d - n : whole * d + n;
      const [an, ad] = simplifyFrac(rawNum, d);
      const ans = fmtFracText(an, ad);
      const opSym = isSub ? '−' : '+';
      return {
        topic: 'fractions',
        category: `💥 Fractions • Entier ${opSym} Fraction (Palier ${lvl})`,
        story,
        prompt: `Transforme l’entier en fraction puis calcule :`,
        visualHtml: `<div class="math-display frac-display">${whole} <span class="frac-op">${opSym}</span> ${fracHTML(n, d)}</div>`,
        hint: `Écris <strong>${whole} = ${whole * d}/${d}</strong>, puis calcule ${whole * d}/${d} ${opSym} ${n}/${d} !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[isSub ? whole - n : whole + n, d], [an + 1, ad], [an - 1, ad]]),
        explain: `On écrit ${whole} sur ${d} : <strong>${whole} = ${whole * d}/${d}</strong>.<br>${whole * d}/${d} ${opSym} ${n}/${d} = ${rawNum}/${d} → <strong>${ans}</strong>.`
      };
    }

    // PALIERS 4 (reste), 5 et 6 : Dénominateurs différents (sans multiple direct)
    if (lvl <= 6) {
      const isSub = Math.random() < 0.5;
      const pairs = lvl === 5
        ? [[2, 3], [3, 4], [2, 5], [3, 5]]
        : [[4, 6], [6, 9], [4, 5], [3, 8], [5, 6], [6, 8]];
      const [d1, d2] = pick(pairs);
      let n1 = randInt(1, d1 + 1);
      let n2 = randInt(1, d2 - 1);
      if (isSub && n1 * d2 <= n2 * d1) {
        [n1, d1, n2, d2] = [n2, d2, n1, d1];
        if (n1 * d2 <= n2 * d1) n1 += 2;
      }
      return buildTwoFrac(n1, d1, n2, d2, isSub, 'Dénominateurs différents');
    }

    // PALIER 7 : Additions & Soustractions avec signes négatifs
    if (lvl === 7) {
      const isSub = Math.random() < 0.5;
      const pairs = [[2, 4], [3, 6], [2, 3], [3, 4], [2, 5]];
      const [d1, d2] = pick(pairs);
      const n1 = pick([-5, -4, -3, -2, -1, 1, 2]);
      const n2 = pick([1, 2, 3, 4, 5]);
      return buildTwoFrac(n1, d1, n2, d2, isSub, 'Fractions & Signes (−)');
    }

    // PALIER 8 : Soustraction d'un négatif (a/b − (−c/d)) OU 3 fractions (multiples)
    if (lvl === 8) {
      if (Math.random() < 0.5) {
        const pairs = [[2, 3], [3, 4], [2, 5], [4, 6], [3, 6]];
        const [d1, d2] = pick(pairs);
        const n1 = pick([-4, -3, -2, -1, 1, 2, 3]);
        const n2 = pick([-4, -3, -2, -1]);
        return buildTwoFrac(n1, d1, n2, d2, true, 'Soustraire un négatif');
      }
      // 3 fractions avec dénominateurs multiples (ex: 2, 4, 8 ou 2, 3, 6)
      const [d1, d2, d3] = pick([[2, 4, 8], [2, 3, 6], [3, 6, 12], [2, 5, 10]]);
      const n1 = randInt(1, d1);
      const n2 = randInt(1, d2);
      const n3 = randInt(1, d3);
      const sub1 = Math.random() < 0.45;
      const sub2 = Math.random() < 0.55;
      const cd = d3;
      const raw = n1 * (cd / d1) + (sub1 ? -1 : 1) * n2 * (cd / d2) + (sub2 ? -1 : 1) * n3 * (cd / d3);
      const [an, ad] = simplifyFrac(raw, cd);
      const ans = fmtFracText(an, ad);
      const op1 = sub1 ? '−' : '+';
      const op2 = sub2 ? '−' : '+';
      return {
        topic: 'fractions',
        category: `💥 Fractions • 3 termes (Palier ${lvl})`,
        story,
        prompt: `Mets les 3 fractions sur ${cd} puis calcule (résultat simplifié) :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">${op1}</span> ${fracHTML(n2, d2)} <span class="frac-op">${op2}</span> ${fracHTML(n3, d3)}</div>`,
        hint: `Transforme chaque fraction sur <strong>${cd}</strong> : ${n1 * (cd / d1)}/${cd} ${op1} ${n2 * (cd / d2)}/${cd} ${op2} ${n3}/${cd}.`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an - 1, ad]]),
        explain: `Sur ${cd} : <strong>${n1 * (cd / d1)}/${cd} ${op1} ${n2 * (cd / d2)}/${cd} ${op2} ${n3}/${cd}</strong> = ${raw}/${cd} → <strong>${ans}</strong>.`
      };
    }

    // PALIERS 9 & 10 : Enchaînements complexes de 3 fractions (dénominateurs différents, parenthèses, problèmes de partage)
    const complexType = Math.random();
    if (complexType < 0.35) {
      // Problème de partage (1 − a/b − c/d)
      const combos = [[1, 3, 1, 4], [1, 2, 1, 5], [1, 3, 1, 6], [2, 5, 1, 4], [1, 4, 2, 5], [1, 6, 3, 8]];
      const [n1, d1, n2, d2] = pick(combos);
      const cd = (d1 * d2) / gcd(d1, d2);
      const taken = n1 * (cd / d1) + n2 * (cd / d2);
      const rem = cd - taken;
      const [an, ad] = simplifyFrac(rem, cd);
      const ans = fmtFracText(an, ad);
      return {
        topic: 'fractions',
        category: `💥 Fractions • Problème Boss (Palier ${lvl})`,
        story: '💥 Butin Smash Bros ! Deux combattants se partagent un coffre d’objets.',
        prompt: `Mario prend ${n1}/${d1} du coffre et Kirby prend ${n2}/${d2}. Quelle FRACTION du coffre reste-t-il ?`,
        visualHtml: `<div class="math-display frac-display">1 <span class="frac-op">−</span> (${fracHTML(n1, d1)} <span class="frac-op">+</span> ${fracHTML(n2, d2)})</div>`,
        hint: `Calcule d’abord la part prise sur <strong>${cd}</strong>, puis soustrais-la à 1 (= ${cd}/${cd}) !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[taken, cd], [an + 1, ad], [1, cd]]),
        explain: `Part prise sur ${cd} : ${n1 * (cd / d1)}/${cd} + ${n2 * (cd / d2)}/${cd} = <strong>${taken}/${cd}</strong>.<br>Reste : ${cd}/${cd} − ${taken}/${cd} = ${rem}/${cd} → <strong>${ans}</strong>.`
      };
    }

    // Enchaînement de 3 fractions à dénominateurs différents avec parenthèses ou négatifs
    const [d1, d2, d3, cd] = pick([
      [2, 3, 4, 12],
      [2, 3, 6, 6],
      [3, 4, 6, 12],
      [2, 5, 4, 20],
      [2, 4, 6, 12]
    ]);
    const n1 = lvl === 10 ? pick([-3, -2, -1, 1, 2, 3]) : randInt(1, 3);
    const n2 = randInt(1, 3);
    const n3 = randInt(1, 3);
    const useParens = lvl === 10 && Math.random() < 0.55;

    let raw, visual, hintText, expText;
    if (useParens) {
      // n1/d1 - (n2/d2 + n3/d3)
      const p1 = n1 * (cd / d1);
      const p2 = n2 * (cd / d2);
      const p3 = n3 * (cd / d3);
      raw = p1 - (p2 + p3);
      visual = `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">−</span> (${fracHTML(n2, d2)} <span class="frac-op">+</span> ${fracHTML(n3, d3)})</div>`;
      hintText = `Commence par les parenthèses sur <strong>${cd}</strong> : (${p2}/${cd} + ${p3}/${cd} = ${p2 + p3}/${cd}), puis fais ${p1}/${cd} − ${p2 + p3}/${cd} !`;
      expText = `1) Parenthèses sur ${cd} : ${p2}/${cd} + ${p3}/${cd} = <strong>${p2 + p3}/${cd}</strong>.<br>2) ${p1}/${cd} − ${p2 + p3}/${cd} = ${raw}/${cd}`;
    } else {
      const p1 = n1 * (cd / d1);
      const p2 = n2 * (cd / d2);
      const p3 = n3 * (cd / d3);
      raw = p1 + p2 - p3;
      visual = `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">+</span> ${fracHTML(n2, d2)} <span class="frac-op">−</span> ${fracHTML(n3, d3)}</div>`;
      hintText = `Mets les 3 fractions sur <strong>${cd}</strong> : ${p1}/${cd} + ${p2}/${cd} − ${p3}/${cd}.`;
      expText = `Sur ${cd} : ${p1}/${cd} + ${p2}/${cd} − ${p3}/${cd} = ${raw}/${cd}`;
    }

    const [an, ad] = simplifyFrac(raw, cd);
    const ans = fmtFracText(an, ad);

    return {
      topic: 'fractions',
      category: `💥 Fractions • Boss Expert (Palier ${lvl})`,
      story,
      prompt: `Calcule cette expression complexe (résultat simplifié) :`,
      visualHtml: visual,
      hint: hintText,
      answer: ans,
      choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an - 1, ad]]),
      explain: `${expText} → <strong>${ans}</strong>.`
    };
  }

  // ==================== 5. NOMBRES RATIONNELS 4ÈME (DRAGON BALL) ====================
  const DBZ_STORIES = [
    '🐉 Entraînement dans la Salle de l’Esprit et du Temps ! Dompte les nombres rationnels !',
    '⚡ Freezer concentre son rayon mortel : maîtrise les fractions négatives !',
    '🔥 Cell Parfait teste ton niveau : ne te trompe pas de signe sur ce rationnel !',
    '💥 Kid Buu détruit tout sur son passage : un calcul rationnel parfait pour le stopper !'
  ];

  function generateRationnels(level) {
    const story = pick(DBZ_STORIES);
    const roll = Math.random();

    // Paliers 9–10 : Enchaînements complexes de rationnels relatifs (priorités + négatifs)
    if (level >= 9 && roll < 0.50) {
      const n1 = pick([-1, -2, 1, 2]);
      const d1 = pick([2, 3, 4]);
      const n2 = pick([-2, -3, 2, 3]);
      const d2 = pick([3, 4, 5]);
      const n3 = pick([-3, -2, 2, 4]);
      const d3 = pick([3, 4, 5]);
      const [pn, pd] = simplifyFrac(n2 * n3, d2 * d3);
      const cd = (d1 * pd) / gcd(d1, pd);
      const [an, ad] = simplifyFrac(n1 * (cd / d1) + pn * (cd / pd), cd);
      const ans = fmtFracText(an, ad);

      return {
        topic: 'rationnels',
        category: `🐉 Rationnels • Priorités (Palier ${level})`,
        story,
        prompt: `Calcule cette expression de nombres rationnels (résultat simplifié) :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">+</span> (${fracHTML(n2, d2)}) <span class="frac-op">×</span> (${fracHTML(n3, d3)})</div>`,
        hint: `1) Multiplie d’abord (${n2}/${d2}) × (${n3}/${d3}) avec la règle des signes. 2) Mets au même dénominateur avec ${n1}/${d1} !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [pn, pd], [an + 1, ad]]),
        explain: `1) Produit : (${n2}/${d2}) × (${n3}/${d3}) = <strong>${fmtFracText(pn, pd)}</strong>.<br>2) Somme : ${n1}/${d1} + (${fmtFracText(pn, pd)}) = <strong>${ans}</strong>.`
      };
    }

    // Paliers 1–3 : Signe et simplification de rationnels négatifs OU conversion décimal <-> fraction
    if (level <= 3 && roll < 0.55) {
      if (Math.random() < 0.5) {
        const [bn, bd] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6]]);
        const mult = pick([2, 3, 4]);
        const bothNeg = Math.random() < 0.5;
        const n = bothNeg ? -bn * mult : (Math.random() < 0.5 ? -bn * mult : bn * mult);
        const d = bothNeg ? -bd * mult : (n < 0 ? bd * mult : -bd * mult);
        const [an, ad] = simplifyFrac(n, d);
        const ans = fmtFracText(an, ad);

        return {
          topic: 'rationnels',
          category: `🐉 Rationnels • Signes (Palier ${level})`,
          story,
          prompt: `Simplifie ce nombre rationnel (attention aux signes !) :`,
          visualHtml: `<div class="math-display frac-display">${fracHTML(n, d)}</div>`,
          hint: bothNeg
            ? `Deux signes (−) en haut et en bas donnent un résultat <strong>positif (+)</strong> !`
            : `Un seul signe (−) donne un rationnel <strong>négatif (−)</strong>. Simplifie ensuite par ${mult}.`,
          answer: ans,
          choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an, ad + 1]]),
          explain: `${bothNeg ? '(−) ÷ (−) = (+).' : 'Signes contraires → résultat (−).'}<br>Simplifié par ${mult} → <strong>${ans}</strong>.`
        };
      }
      // Décimal négatif -> fraction simplifiée
      const decList = [
        { dec: '-0,5', n: -1, d: 2 },
        { dec: '-0,25', n: -1, d: 4 },
        { dec: '-0,75', n: -3, d: 4 },
        { dec: '-1,5', n: -3, d: 2 },
        { dec: '-0,2', n: -1, d: 5 },
        { dec: '-0,4', n: -2, d: 5 }
      ];
      const item = pick(decList);
      const ans = fmtFracText(item.n, item.d);
      return {
        topic: 'rationnels',
        category: `🐉 Rationnels • Décimal → Fraction (Palier ${level})`,
        story,
        prompt: `Écris ce nombre décimal sous forme de fraction irréductible :`,
        visualHtml: `<div class="math-display">${item.dec}</div>`,
        hint: `Transforme d’abord en dixièmes ou centièmes (ex: −0,5 = −5/10), puis simplifie !`,
        answer: ans,
        choices: makeFracChoices(item.n, item.d, [[-item.n, item.d], [item.n - 1, item.d], [item.n, item.d + 1]]),
        explain: `${item.dec} = <strong>${ans}</strong>.`
      };
    }

    // Comparaison de rationnels négatifs (Paliers 2 à 6)
    if (level >= 2 && level <= 6 && roll < 0.35) {
      const pairs = [
        [-2, 3, -5, 6],
        [-1, 2, -3, 4],
        [-3, 4, -5, 8],
        [-2, 5, -3, 10],
        [-1, 3, -4, 9]
      ];
      const [n1, d1, n2, d2] = pick(pairs);
      const v1 = n1 / d1;
      const v2 = n2 / d2;
      const biggest = v1 > v2 ? `${n1}/${d1}` : `${n2}/${d2}`;
      const cd = (d1 * d2) / gcd(d1, d2);

      return {
        topic: 'rationnels',
        category: `🐉 Rationnels • Comparaison (Palier ${level})`,
        story,
        prompt: `Quel est le PLUS GRAND de ces deux nombres rationnels négatifs ?`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">ou</span> ${fracHTML(n2, d2)}</div>`,
        hint: `Mets les deux fractions sur <strong>${cd}</strong> : chez les négatifs, le plus grand est celui le plus proche de 0 !`,
        answer: biggest,
        choices: [`${n1}/${d1}`, `${n2}/${d2}`],
        forceQcm: true,
        explain: `Sur ${cd} : ${n1}/${d1} = <strong>${n1 * (cd / d1)}/${cd}</strong> et ${n2}/${d2} = <strong>${n2 * (cd / d2)}/${cd}</strong>.<br>Comme ${Math.max(n1 * (cd / d1), n2 * (cd / d2))} > ${Math.min(n1 * (cd / d1), n2 * (cd / d2))}, le plus grand est <strong>${biggest}</strong> !`
      };
    }

    // Produit ou quotient de rationnels négatifs (dès Palier 5)
    if (level >= 5 && roll < 0.72) {
      const isDiv = Math.random() < 0.45;
      const n1 = pick([-5, -4, -3, -2, -1, 2, 3, 4]);
      const d1 = pick([2, 3, 4, 5, 6]);
      const n2 = pick([-5, -4, -3, -2, 2, 3, 4]);
      const d2 = pick([2, 3, 4, 5, 6]);
      const fn1 = n1 > 0 && n2 > 0 ? -n1 : n1;
      const [an, ad] = isDiv ? simplifyFrac(fn1 * d2, d1 * n2) : simplifyFrac(fn1 * n2, d1 * d2);
      const ans = fmtFracText(an, ad);

      return {
        topic: 'rationnels',
        category: isDiv ? `🐉 Rationnels • Division (Palier ${level})` : `🐉 Rationnels • Produit (Palier ${level})`,
        story,
        prompt: `Calcule en appliquant la règle des signes (résultat simplifié) :`,
        visualHtml: `<div class="math-display frac-display">(${fracHTML(fn1, d1)}) <span class="frac-op">${isDiv ? '÷' : '×'}</span> (${fracHTML(n2, d2)})</div>`,
        hint: isDiv
          ? `Multiplie (${fn1}/${d1}) par l’inverse (${d2}/${n2}) et applique la règle des signes !`
          : `Mêmes signes = (+), signes contraires = (−). Puis haut × haut et bas × bas !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [fn1 * n2, d1 * d2]]),
        explain: isDiv
          ? `(${fn1}/${d1}) × (${d2}/${n2}) = ${fn1 * d2}/${d1 * n2} → <strong>${ans}</strong>.`
          : `(${fn1} × ${n2}) / (${d1} × ${d2}) = ${fn1 * n2}/${d1 * d2} → <strong>${ans}</strong>.`
      };
    }

    // Somme / Différence de rationnels relatifs
    const isSub = Math.random() < 0.5;
    const pairs = level <= 4 ? [[2, 4], [3, 6], [2, 6], [4, 4], [5, 5]] : [[2, 3], [3, 4], [2, 5], [3, 5], [4, 6]];
    const [d1, d2] = pick(pairs);
    const n1 = pick([-5, -4, -3, -2, -1, 1, 2, 3]);
    const n2 = pick([-4, -3, -2, -1, 1, 2, 3]);
    const fn1 = n1 > 0 && n2 > 0 ? -n1 : n1;
    const cd = (d1 * d2) / gcd(d1, d2);
    const rawNum = isSub ? fn1 * (cd / d1) - n2 * (cd / d2) : fn1 * (cd / d1) + n2 * (cd / d2);
    const [an, ad] = simplifyFrac(rawNum, cd);
    const ans = fmtFracText(an, ad);

    return {
      topic: 'rationnels',
      category: isSub ? `🐉 Rationnels • Différence (Palier ${level})` : `🐉 Rationnels • Somme (Palier ${level})`,
      story,
      prompt: `Calcule ce nombre rationnel (résultat simplifié) :`,
      visualHtml: `<div class="math-display frac-display">${fracHTML(fn1, d1)} <span class="frac-op">${isSub ? '−' : '+'}</span> (${fracHTML(n2, d2)})</div>`,
      hint: `Mets sur le dénominateur commun <strong>${cd}</strong>, puis calcule le numérateur avec les règles des relatifs !`,
      answer: ans,
      choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an - 1, ad]]),
      explain: `Sur ${cd} : ${fn1 * (cd / d1)}/${cd} ${isSub ? '−' : '+'} (${n2 * (cd / d2)}/${cd}) = ${rawNum}/${cd} → <strong>${ans}</strong>.`
    };
  }

  // ==================== 6. SPÉCIAL CONTRÔLE : OPÉRATIONS FRACTIONS RELATIVES (CAHIER I + II + III) ====================
  function getCtrlFractionsBriefing(level) {
    if (level <= 2) {
      return {
        title: `🎯 Partie I du cahier (Palier ${level}/10) : Quotients égaux & Signes`,
        bullets: [
          '<strong>Enlever les virgules :</strong> multiplie le haut ET le bas par <code>10</code> ou <code>100</code> → ex : <code>7,1 / 2,87 = 710 / 287</code>.',
          '<strong>Simplifier une fraction négative :</strong> divise le haut et le bas par le même diviseur → <code>-35 / 56 = (-35÷7)/(56÷7) = -5/8</code>.',
          '<strong>Règle des signes :</strong> <code>(-a)/b = a/(-b) = -(a/b)</code> et <code>(-a)/(-b) = +a/b</code> (deux moins s’annulent !).'
        ],
        tip: '🎯 Tuyau 20/20 : vérifie toujours le SIGNE en premier, puis simplifie !'
      };
    }
    if (level <= 4) {
      return {
        title: `🎯 Partie II.1 du cahier (Palier ${level}/10) : + et − même dénominateur`,
        bullets: [
          'On <strong>conserve le dénominateur</strong> et on calcule les numérateurs avec les règles des relatifs : <code>a/d + b/d = (a+b)/d</code>.',
          'Exemple A : <code>4/9 + (-8)/9 = (4 + (-8))/9 = -4/9</code>.',
          'Exemple B (piège !) : <code>(-4)/7 − (-5)/7 = (-4 + 5)/7 = +1/7</code> (soustraire un négatif = additionner !).'
        ],
        tip: '⚠️ Tuyau 20/20 : transforme TOUJOURS « − (−) » en « + » avant de calculer !'
      };
    }
    if (level <= 6) {
      return {
        title: `🎯 Partie II.2 du cahier (Palier ${level}/10) : Dénominateurs différents & Entiers`,
        bullets: [
          '<strong>Réduire au même dénominateur :</strong> ex : <code>-5/6 + 3/5 = -25/30 + 18/30 = -7/30</code>.',
          '<strong>Astuce PPCM (plus malin !) :</strong> pour <code>14/9 − 7/6</code>, utilise <code>18</code> (et pas 54) → <code>28/18 − 21/18 = 7/18</code>.',
          '<strong>Entier ± Fraction :</strong> écris l’entier sur 1 → <code>2 + 1/7 = 2/1 + 1/7 = 14/7 + 1/7 = 15/7</code> !'
        ],
        tip: '💡 Tuyau 20/20 : cherche le plus petit multiple commun (PPCM) pour garder des petits nombres !'
      };
    }
    if (level <= 8) {
      return {
        title: `🎯 Partie III du cahier (Palier ${level}/10) : Multiplications de fractions`,
        bullets: [
          '<strong>Règle d’or :</strong> PAS besoin de même dénominateur ! On fait <code>(a/b) × (c/d) = (a×c)/(b×d)</code>.',
          'Exemple F : <code>(-5/7) × (3/4) = (-5×3)/(7×4) = -15/28</code>.',
          '<strong>Entier × Fraction :</strong> <code>a × (c/d) = (a×c)/d</code> → ex G : <code>-2 × (-8/9) = (-2×(-8))/9 = +16/9</code> !'
        ],
        tip: '🔥 Tuyau 20/20 : compte les signes (−) dès le début (pair = +, impair = −) !'
      };
    }
    return {
      title: `🏆 BOSS DU CONTRÔLE (Palier ${level}/10) : Simplifier AVANT de multiplier !`,
      bullets: [
        '<strong>LE TUYAU N°1 DU CONTRÔLE (Exemple H du cahier) :</strong> ne calcule JAMAIS <code>36 × 72</code> !',
        '<strong>Décompose en produits de tables</strong> et <strong>barre les facteurs identiques</strong> en haut et en bas :',
        '<code>(36/63) × (72/48) = (6×<s>6</s>×<s>8</s>×<s>9</s>) / (7×<s>9</s>×<s>6</s>×<s>8</s>) = 6/7</code> en 5 secondes !'
      ],
      tip: '👑 Si tu maîtrises la décomposition + les signes + le PPCM, c’est 20/20 assuré !'
    };
  }

  function generateCtrlFractions(level) {
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));
    const story = '🎯 Entraînement Spécial Contrôle : exactement comme sur ton cahier !';

    // Helper : décomposition et simplification AVANT multiplication (Exemple H du cahier !)
    function buildDecompMult() {
      const bank = [
        { n1: 36, d1: 63, n2: 72, d2: 48, dn: '6×<s>6</s>×<s>8</s>×<s>9</s>', dd: '7×<s>9</s>×<s>6</s>×<s>8</s>', sign: 1 },
        { n1: 25, d1: 14, n2: 21, d2: 15, dn: '5×<s>5</s>×<s>7</s>×<s>3</s>', dd: '2×<s>7</s>×<s>3</s>×<s>5</s>', sign: 1 },
        { n1: -18, d1: 35, n2: 14, d2: 27, dn: '−(2×<s>9</s>×2×<s>7</s>)', dd: '5×<s>7</s>×3×<s>9</s>', sign: -1 },
        { n1: 24, d1: 25, n2: -15, d2: 16, dn: '−(3×<s>8</s>×3×<s>5</s>)', dd: '5×<s>5</s>×2×<s>8</s>', sign: -1 },
        { n1: -42, d1: 25, n2: -15, d2: 28, dn: '+(3×<s>14</s>×3×<s>5</s>)', dd: '5×<s>5</s>×2×<s>14</s>', sign: 1 },
        { n1: 45, d1: 28, n2: 14, d2: 27, dn: '5×<s>9</s>×<s>14</s>', dd: '2×<s>14</s>×3×<s>9</s>', sign: 1 },
        { n1: -32, d1: 45, n2: 27, d2: 24, dn: '−(4×<s>8</s>×3×<s>9</s>)', dd: '5×<s>9</s>×3×<s>8</s>', sign: -1 }
      ];
      const item = pick(bank);
      const [an, ad] = simplifyFrac(item.n1 * item.n2, item.d1 * item.d2);
      const ans = fmtFracText(an, ad);
      return {
        topic: 'ctrl_fractions',
        category: `🎯 Partie III • Simplifier avant × (Palier ${lvl})`,
        story: '👑 Technique secrète de l’Exemple H du cahier : décompose et barre AVANT de multiplier !',
        prompt: `Calcule et simplifie au maximum sans te perdre dans les grands nombres :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(item.n1, item.d1)} <span class="frac-op">×</span> ${fracHTML(item.n2, item.d2)}</div>`,
        hint: `Décompose chaque nombre avec les tables de multiplication, puis barre les facteurs identiques en haut et en bas !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an, ad + 1]]),
        explain: `Décomposition (on barre en haut et en bas) :<br>${item.dn} / (${item.dd}) = <strong>${ans}</strong> !`
      };
    }

    // PALIERS 1–2 : Partie I (Quotients avec décimaux → entiers, Simplification négative, Signes)
    if (lvl <= 2) {
      const r = Math.random();
      if (r < 0.35) {
        // Quotient avec décimaux -> fraction d'entiers (ex: 7,1 / 2,87 = 710 / 287)
        const decBank = [
          { a: '7,1', b: '2,87', mult: 100, na: 710, nb: 287 },
          { a: '2,3', b: '0,7', mult: 10, na: 23, nb: 7 },
          { a: '1,4', b: '0,25', mult: 100, na: 140, nb: 25 },
          { a: '3,5', b: '1,2', mult: 10, na: 35, nb: 12 },
          { a: '0,41', b: '1,3', mult: 100, na: 41, nb: 130 },
          { a: '4,7', b: '0,09', mult: 100, na: 470, nb: 9 }
        ];
        const it = pick(decBank);
        const ans = `${it.na}/${it.nb}`;
        const d1 = `${it.na * 10}/${it.nb}`;
        const d2 = `${it.na}/${it.nb * 10}`;
        const d3 = `${it.nb}/${it.na}`;
        return {
          topic: 'ctrl_fractions',
          category: `🎯 Partie I • Enlever les virgules (Palier ${lvl})`,
          story,
          prompt: `Écris ce quotient sous forme d’une fraction de nombres ENTIERS (en multipliant par ${it.mult}) :`,
          visualHtml: `<div class="math-display frac-display">${fracHTML(it.a, it.b)}</div>`,
          hint: `Multiplie le numérateur ET le dénominateur par <strong>${it.mult}</strong> pour décaler la virgule !`,
          answer: ans,
          choices: shuffle([...new Set([ans, d1, d2, d3])]),
          forceQcm: true,
          explain: `On multiplie en haut et en bas par <strong>${it.mult}</strong> :<br>(${it.a} × ${it.mult}) / (${it.b} × ${it.mult}) = <strong>${ans}</strong>.`
        };
      }
      if (r < 0.70) {
        // Simplification d'une fraction négative (ex: -35/56 = -5/8)
        const pairs = [[-5, 8, 7], [-3, 4, 6], [-2, 3, 9], [-4, 5, 7], [-3, 7, 8], [5, 6, 7], [2, 5, 8]];
        const [bn, bd, k] = pick(pairs);
        const bothNeg = bn > 0;
        const n = bothNeg ? -bn * k : bn * k;
        const d = bothNeg ? -bd * k : bd * k;
        const [an, ad] = simplifyFrac(n, d);
        const ans = fmtFracText(an, ad);
        return {
          topic: 'ctrl_fractions',
          category: `🎯 Partie I • Simplifier & Signes (Palier ${lvl})`,
          story,
          prompt: `Simplifie cette fraction au maximum (attention au signe !) :`,
          visualHtml: `<div class="math-display frac-display">${fracHTML(n, d)}</div>`,
          hint: bothNeg
            ? `Les deux signes (−) s’annulent (= +) ! Divise ensuite le haut et le bas par <strong>${k}</strong>.`
            : `Garde le signe (−) et divise le haut et le bas par <strong>${k}</strong> !`,
          answer: ans,
          choices: makeFracChoices(an, ad, [[-an, ad], [an - 1, ad], [an + 1, ad]]),
          explain: `${bothNeg ? '(−)/(−) donne (+). ' : ''}On divise en haut et en bas par <strong>${k}</strong> :<br>${n} ÷ ${k} = ${bothNeg ? -an : an} et ${d} ÷ ${k} = ${bothNeg ? -ad : ad} → <strong>${ans}</strong>.`
        };
      }
      // Égalité de signes (-a)/b = a/(-b) = -(a/b)
      const a = randInt(2, 9);
      const b = randInt(3, 11);
      if (a === b) return generateCtrlFractions(lvl);
      const [an, ad] = simplifyFrac(-a, b);
      const ans = fmtFracText(an, ad);
      return {
        topic: 'ctrl_fractions',
        category: `🎯 Partie I • Règle des signes (Palier ${lvl})`,
        story,
        prompt: `Écris ce quotient avec le signe devant ou au numérateur (forme simplifiée) :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(a, -b)}</div>`,
        hint: `Propriété du cahier : <strong>a / (−b) = (−a) / b = −(a/b)</strong> !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an - 1, ad]]),
        explain: `Un signe (−) au dénominateur passe au numérateur : ${a}/(${-b}) = <strong>${ans}</strong>.`
      };
    }

    // PALIERS 3–4 : Partie II.1 (Additions & Soustractions même dénominateur avec relatifs : Exemples A & B)
    if (lvl <= 4) {
      const isSub = Math.random() < 0.55;
      const d = pick([5, 6, 7, 8, 9, 10, 12]);
      const n1 = pick([-9, -7, -5, -4, -3, 2, 4, 5, 7]);
      const n2 = pick([-8, -6, -5, -3, -2, 3, 5]);
      const raw = isSub ? n1 - n2 : n1 + n2;
      const [an, ad] = simplifyFrac(raw, d);
      const ans = fmtFracText(an, ad);
      const opSym = isSub ? '−' : '+';
      return {
        topic: 'ctrl_fractions',
        category: `🎯 Partie II.1 • Même dénominateur (Palier ${lvl})`,
        story,
        prompt: `Calcule et simplifie si possible (attention aux signes !) :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d)} <span class="frac-op">${opSym}</span> ${fracHTML(n2, d)}</div>`,
        hint: isSub && n2 < 0
          ? `Même dénominateur (${d}) et « − (−${Math.abs(n2)}) » devient « + ${Math.abs(n2)} » !`
          : `Garde le dénominateur <strong>${d}</strong> et calcule juste ${n1} ${opSym} (${n2}) en haut !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [isSub ? n1 + n2 : n1 - n2, d], [an + 1, ad]]),
        explain: `On garde ${d} : (${n1} ${opSym} (${n2})) / ${d} = ${raw}/${d} → <strong>${ans}</strong>.`
      };
    }

    // PALIERS 5–6 : Partie II.2 (Dénominateurs différents, PPCM & Entier ± Fraction : Exemples C, D, E)
    if (lvl <= 6) {
      const r = Math.random();
      if (r < 0.30) {
        // Entier ± Fraction (Exemple E : 2 + 1/7)
        const isSub = Math.random() < 0.5;
        const whole = pick([-3, -2, -1, 2, 3, 4]);
        const d = pick([3, 4, 5, 6, 7]);
        const n = randInt(1, d - 1);
        const raw = isSub ? whole * d - n : whole * d + n;
        const [an, ad] = simplifyFrac(raw, d);
        const ans = fmtFracText(an, ad);
        const opSym = isSub ? '−' : '+';
        return {
          topic: 'ctrl_fractions',
          category: `🎯 Partie II.2 • Entier ${opSym} Fraction (Palier ${lvl})`,
          story,
          prompt: `Comme dans l’Exemple E du cahier, transforme l’entier en fraction puis calcule :`,
          visualHtml: `<div class="math-display frac-display">${whole} <span class="frac-op">${opSym}</span> ${fracHTML(n, d)}</div>`,
          hint: `Écris <strong>${whole} = ${whole}/1 = ${whole * d}/${d}</strong>, puis calcule !`,
          answer: ans,
          choices: makeFracChoices(an, ad, [[-an, ad], [isSub ? whole - n : whole + n, d], [an + 1, ad]]),
          explain: `${whole} = ${whole * d}/${d}.<br>${whole * d}/${d} ${opSym} ${n}/${d} = ${raw}/${d} → <strong>${ans}</strong>.`
        };
      }
      // Dénominateurs différents avec relatifs (Exemples C et D : -5/6 + 3/5, 14/9 - 7/6)
      const isSub = Math.random() < 0.5;
      const pairs = [[6, 5], [9, 6], [4, 6], [3, 4], [2, 5], [6, 8], [3, 5]];
      const [d1, d2] = pick(pairs);
      const n1 = pick([-7, -5, -4, -3, 2, 5, 7, 11]);
      const n2 = pick([-5, -3, -2, 2, 3, 5, 7]);
      const cd = (d1 * d2) / gcd(d1, d2);
      const m1 = cd / d1;
      const m2 = cd / d2;
      const raw = isSub ? n1 * m1 - n2 * m2 : n1 * m1 + n2 * m2;
      const [an, ad] = simplifyFrac(raw, cd);
      const ans = fmtFracText(an, ad);
      const opSym = isSub ? '−' : '+';
      return {
        topic: 'ctrl_fractions',
        category: `🎯 Partie II.2 • Dénominateurs différents (Palier ${lvl})`,
        story,
        prompt: `Réduis au même dénominateur (PPCM = ${cd}) puis calcule :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">${opSym}</span> ${fracHTML(n2, d2)}</div>`,
        hint: `Mets les deux fractions sur <strong>${cd}</strong> : ${n1 * m1}/${cd} ${opSym} (${n2 * m2}/${cd}) !`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [isSub ? n1 - n2 : n1 + n2, d1 + d2], [an + 1, ad]]),
        explain: `Sur ${cd} : ${n1 * m1}/${cd} ${opSym} (${n2 * m2}/${cd}) = ${raw}/${cd} → <strong>${ans}</strong>.`
      };
    }

    // PALIERS 7–8 : Partie III (Multiplications F et G : fraction × fraction & entier × fraction)
    if (lvl <= 8) {
      if (Math.random() < 0.45) {
        // Entier × Fraction (Exemple G : -2 × (-8/9) = 16/9)
        const whole = pick([-5, -4, -3, -2, 2, 3, 4]);
        const n = pick([-8, -7, -5, -4, -3, 3, 5, 7]);
        const d = pick([4, 5, 6, 7, 8, 9]);
        const fn = whole > 0 && n > 0 ? -n : n;
        const [an, ad] = simplifyFrac(whole * fn, d);
        const ans = fmtFracText(an, ad);
        return {
          topic: 'ctrl_fractions',
          category: `🎯 Partie III • Entier × Fraction (Palier ${lvl})`,
          story,
          prompt: `Comme dans l’Exemple G du cahier (a × c/d = (a×c)/d), calcule :`,
          visualHtml: `<div class="math-display frac-display">${whole} <span class="frac-op">×</span> ${fracHTML(fn, d)}</div>`,
          hint: `Multiplie l’entier <strong>${whole}</strong> uniquement par le numérateur <strong>${fn}</strong>, en gardant ${d} en bas !`,
          answer: ans,
          choices: makeFracChoices(an, ad, [[-an, ad], [whole * fn, whole * d], [an + 1, ad]]),
          explain: `(${whole} × (${fn})) / ${d} = ${whole * fn}/${d} → <strong>${ans}</strong>.`
        };
      }
      // Fraction × Fraction (Exemple F : -5/7 × 3/4 = -15/28)
      const n1 = pick([-7, -5, -4, -3, -2, 3, 5]);
      const d1 = pick([3, 4, 5, 6, 7, 8]);
      const n2 = pick([-5, -4, -3, -2, 2, 3, 5]);
      const d2 = pick([3, 4, 5, 6, 7, 9]);
      const fn1 = n1 > 0 && n2 > 0 ? -n1 : n1;
      const [an, ad] = simplifyFrac(fn1 * n2, d1 * d2);
      const ans = fmtFracText(an, ad);
      return {
        topic: 'ctrl_fractions',
        category: `🎯 Partie III • Multiplication (Palier ${lvl})`,
        story,
        prompt: `Multiplie les numérateurs entre eux et les dénominateurs entre eux (résultat simplifié) :`,
        visualHtml: `<div class="math-display frac-display">${fracHTML(fn1, d1)} <span class="frac-op">×</span> ${fracHTML(n2, d2)}</div>`,
        hint: `Règle des signes + haut × haut et bas × bas : (${fn1} × ${n2}) / (${d1} × ${d2}).`,
        answer: ans,
        choices: makeFracChoices(an, ad, [[-an, ad], [fn1 * d2, d1 * n2], [an + 1, ad]]),
        explain: `(${fn1} × ${n2}) / (${d1} × ${d2}) = ${fn1 * n2}/${d1 * d2} → <strong>${ans}</strong>.`
      };
    }

    // PALIERS 9–10 : BOSS DU CONTRÔLE (60% Exemple H décomposition + 40% Mix I/II/III complet !)
    if (Math.random() < 0.62) {
      return buildDecompMult();
    }
    return generateCtrlFractions(pick([2, 4, 6, 8]));
  }

  // ==================== DÉFIS EXCLUSIFS PALIER 10 (BOSS FINAL 20 PV — INÉDITS !) ====================
  function generateMathPalier10(world, count = 22) {
    const list = [];
    for (let i = 0; i < count; i++) {
      const w = world === 'boss' ? pick(['pythagore', 'relatifs', 'stats', 'fractions', 'rationnels', 'ctrl_fractions']) : world;

      if (w === 'pythagore') {
        // Exercices exclusifs Palier 10 : Diagonale d'un rectangle (écran Switch / terrain) OU Double Pythagore
        const [a, b, c] = pick([[6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17], [12, 16, 20], [15, 20, 25]]);
        if (i % 2 === 0) {
          list.push({
            topic: 'pythagore',
            category: '👑 BOSS FINAL (20 PV) • Diagonale',
            story: '🎮 Un terrain Minecraft rectangulaire (angle droit aux 4 coins) !',
            prompt: `Un rectangle mesure ${a} m de largeur et ${b} m de longueur. Quelle est la longueur exacte de sa DIAGONALE ?`,
            visualHtml: `<div class="math-display">Rectangle ${a} m × ${b} m &nbsp;→&nbsp; Diagonale = ?</div>`,
            hint: `La diagonale coupe le rectangle en 2 triangles rectangles : Diagonale² = ${a}² + ${b}² !`,
            answer: fmtNum(c),
            numericAnswer: c,
            choices: makeNumericChoices(c, [a + b, c + 2, Math.max(1, c - 2), a * b], false),
            explain: `Diagonale² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c} → √${c * c} = <strong>${c} m</strong>.`
          });
        } else {
          // Problème d'échelle contre un mur
          list.push({
            topic: 'pythagore',
            category: '👑 BOSS FINAL (20 PV) • Problème Échelle',
            story: '🪜 Une échelle de longueur ' + c + ' m est posée contre un mur vertical !',
            prompt: `Le pied de l’échelle (longueur ${c} m) est à ${a} m du mur. À quelle HAUTEUR touche-t-elle le mur ?`,
            visualHtml: `<div class="math-display">Échelle = ${c} m &nbsp;•&nbsp; Sol = ${a} m &nbsp;→&nbsp; Mur = ?</div>`,
            hint: `L’échelle est l’hypoténuse (${c} m) ! Il faut SOUSTRAIRE : Hauteur² = ${c}² − ${a}² !`,
            answer: fmtNum(b),
            numericAnswer: b,
            choices: makeNumericChoices(b, [c - a, b + 2, Math.max(1, b - 1), a + c], false),
            explain: `Hauteur² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b} → √${b * b} = <strong>${b} m</strong>.`
          });
        }
      } else if (w === 'relatifs') {
        // Exercice exclusif Palier 10 : Trouver le nombre relatif manquant (?) dans une équation !
        const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const x = pick([-8, -7, -6, -5, -4, -3, -2, 3, 4, 5, 6]);
        const b = randInt(-12, 12) || 5;
        const res = a * x + b;
        list.push({
          topic: 'relatifs',
          category: '👑 BOSS FINAL (20 PV) • Nombre Mystère',
          story: '⚔️ Équation du Boss Final ! Trouve le nombre relatif caché derrière « ? » :',
          prompt: `Quel nombre remplace « ? » pour que l’égalité soit vraie ?`,
          visualHtml: `<div class="math-display">${fmtSigned(a)} × ? ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)} = ${res}</div>`,
          hint: `Fais le chemin inverse : enlève (${b}) à ${res} (= ${res - b}), puis divise par ${a} !`,
          answer: fmtNum(x),
          numericAnswer: x,
          choices: makeNumericChoices(x, [-x, x + 2, x - 2, x + 1], true),
          explain: `${res} ${b >= 0 ? '− ' + b : '+ ' + Math.abs(b)} = ${res - b}, puis ${res - b} ÷ ${fmtSigned(a)} = <strong>${x}</strong> !`
        });
      } else if (w === 'fractions' || w === 'ctrl_fractions' || w === 'rationnels') {
        // Exercice exclusif Palier 10 : Trouver la FRACTION MANQUANTE (?) OU Priorités combinées × et +/- !
        if (i % 2 === 0) {
          const [d1, d2, cd] = pick([[2, 3, 6], [3, 4, 12], [2, 5, 10], [4, 6, 12]]);
          const n1 = pick([-3, -2, -1, 1, 2, 3]);
          const xn = pick([-3, -2, -1, 1, 2, 3]);
          const sumN = n1 * (cd / d1) + xn * (cd / d2);
          const [sn, sd] = simplifyFrac(sumN, cd);
          const [an, ad] = simplifyFrac(xn, d2);
          const ans = fmtFracText(an, ad);
          list.push({
            topic: w,
            category: '👑 BOSS FINAL (20 PV) • Fraction Mystère',
            story: '💥 Trouve la fraction cachée derrière « ? » !',
            prompt: `Quelle fraction simplifiée remplace « ? » dans cette égalité ?`,
            visualHtml: `<div class="math-display frac-display">${fracHTML(n1, d1)} <span class="frac-op">+</span> <span class="frac-op" style="color:#facc15">?</span> <span class="frac-op">=</span> ${fracHTML(sn, sd)}</div>`,
            hint: `Fais la soustraction : ? = (${sn}/${sd}) − (${n1}/${d1}) sur le dénominateur commun ${cd} !`,
            answer: ans,
            choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [an - 1, ad]]),
            explain: `? = ${sn}/${sd} − (${n1}/${d1}) = ${sumN}/${cd} − (${n1 * (cd / d1)}/${cd}) = ${xn * (cd / d2)}/${cd} → <strong>${ans}</strong>.`
          });
        } else {
          // Parenthèses × Fraction : (a/b - c/d) × e/f
          const [n1, d1, n2, d2, cd] = pick([[1, 2, 1, 3, 6], [3, 4, 1, 2, 4], [2, 3, 1, 6, 6], [1, 2, 3, 4, 4]]);
          const [n3, d3] = pick([[6, 5], [-4, 3], [3, 2], [-6, 5]]);
          const parN = n1 * (cd / d1) - n2 * (cd / d2);
          const [an, ad] = simplifyFrac(parN * n3, cd * d3);
          const ans = fmtFracText(an, ad);
          list.push({
            topic: w,
            category: '👑 BOSS FINAL (20 PV) • Double Opération',
            story: '👑 Calcul ultime mêlant parenthèses, soustraction et multiplication !',
            prompt: `Calcule les parenthèses d’abord, puis multiplie (résultat simplifié) :`,
            visualHtml: `<div class="math-display frac-display">(${fracHTML(n1, d1)} <span class="frac-op">−</span> ${fracHTML(n2, d2)}) <span class="frac-op">×</span> ${fracHTML(n3, d3)}</div>`,
            hint: `1) Calcule (${n1}/${d1} − ${n2}/${d2}) = ${parN}/${cd}. 2) Multiplie par ${n3}/${d3} et simplifie !`,
            answer: ans,
            choices: makeFracChoices(an, ad, [[-an, ad], [an + 1, ad], [parN, cd]]),
            explain: `1) Parenthèses : ${parN}/${cd}.<br>2) Produit : (${parN}/${cd}) × (${n3}/${d3}) = <strong>${ans}</strong>.`
          });
        }
      } else {
        // Stats Palier 10 exclusif : Double contrainte (Étendue + Min -> trouver Max, ou Moyenne à 5 valeurs avec inconnue)
        const minV = randInt(8, 25);
        const range = randInt(15, 45);
        const maxV = minV + range;
        list.push({
          topic: 'stats',
          category: '👑 BOSS FINAL (20 PV) • Enquête Stats',
          story: '🔮 Mewtwo a effacé le score du meilleur Pokémon de la série !',
          prompt: `Dans une équipe, le Pokémon le plus faible a ${minV} PV et l’ÉTENDUE de la série vaut ${range}. Combien de PV a le Pokémon le PLUS FORT ?`,
          visualHtml: `<div class="math-display">Min = ${minV} &nbsp;•&nbsp; Étendue = ${range} &nbsp;→&nbsp; Max = ?</div>`,
          hint: `Comme Étendue = Max − Min, alors <strong>Max = Min + Étendue</strong> !`,
          answer: fmtNum(maxV),
          numericAnswer: maxV,
          choices: makeNumericChoices(maxV, [range - minV, maxV + 5, maxV - 4, range], false),
          explain: `Max = Min + Étendue = ${minV} + ${range} = <strong>${maxV}</strong>.`
        });
      }
    }
    return list;
  }

  // ==================== API PUBLIQUE ====================
  function generateQuest(world, level = 1, count = 8) {
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));
    if (lvl === 10) return generateMathPalier10(world, count);
    const list = [];
    for (let i = 0; i < count; i++) {
      if (world === 'ctrl_fractions') list.push(generateCtrlFractions(lvl));
      else if (world === 'pythagore') list.push(generatePythagore(lvl));
      else if (world === 'relatifs') list.push(generateRelatifs(lvl));
      else if (world === 'stats') list.push(generateStats(lvl));
      else if (world === 'fractions') list.push(generateFractions(lvl));
      else if (world === 'rationnels') list.push(generateRationnels(lvl));
      else {
        // Boss Rush One Punch Man : alterne les 5 chapitres !
        const slot = i % 5;
        const q =
          slot === 0 ? generatePythagore(lvl)
          : slot === 1 ? generateRelatifs(lvl)
          : slot === 2 ? generateStats(lvl)
          : slot === 3 ? generateFractions(lvl)
          : generateRationnels(lvl);
        q.story = pick([
          '👊 Niveau de menace DÉMON détecté ! Prépare ton coup !',
          '⚡ Genos analyse la cible : il te faut un calcul parfait !',
          '🔥 Saitama arrive en courant pour les promos : finis ce boss vite !',
          '💥 Garou esquive tout sauf les maths exactes !'
        ]);
        list.push(q);
      }
    }
    return list;
  }

  return { generateQuest, fmtNum, getFractionsBriefing, getCtrlFractionsBriefing };
})();
