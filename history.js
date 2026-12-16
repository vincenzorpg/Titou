// Moteur pédagogique Histoire-Géo / EMC 4ème — Thème The Legend of Zelda
// Frise exacte : « L'acquisition des libertés / des droits en France : résultat d'une longue conquête » (1789 → 2013)

const HistoryGen = (() => {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Les 15 repères exacts de la frise du cours (1789 → 2013)
  const EVENTS = [
    { year: 1789, era: 1, title: 'Déclaration des droits de l’Homme et du citoyen (DDHC)', short: 'DDHC (1789)', detail: 'Proclame les libertés fondamentales : expression, opinion, propriété.', hint: 'Année de la Révolution française !' },
    { year: 1848, era: 1, title: 'Suffrage universel masculin', short: 'Suffrage universel masculin', detail: 'Tous les hommes majeurs obtiennent le droit de vote (IIᵉ République).', hint: 'Presque un siècle avant le droit de vote des femmes (1944) !' },
    { year: 1864, era: 1, title: 'Droit de grève', short: 'Droit de grève', detail: 'Les ouvriers obtiennent le droit de faire grève sans être punis.', hint: 'Entre le suffrage masculin (1848) et les lois de la IIIᵉ République (1881).' },
    { year: 1881, era: 1, title: 'Droit de réunion', short: 'Droit de réunion', detail: 'Liberté de se réunir librement (et liberté de la presse la même année).', hint: 'Première grande loi des années 1880 (juste avant les lois Ferry de 1882) !' },
    { year: 1882, era: 1, title: 'Lois Ferry (école gratuite, laïque et obligatoire)', short: 'Lois Ferry (école)', detail: 'Jules Ferry rend l’école publique gratuite, laïque et obligatoire.', hint: 'Juste entre 1881 (réunion) et 1884 (syndicats) !' },
    { year: 1884, era: 1, title: 'Droit de se syndiquer', short: 'Droit de se syndiquer', detail: 'Les travailleurs peuvent créer et rejoindre des syndicats.', hint: 'Dernière grande loi du trio 1881–1882–1884 !' },
    { year: 1901, era: 2, title: 'Droit d’association', short: 'Droit d’association', detail: 'La célèbre « loi 1901 » permet de créer librement une association (sport, manga…).', hint: 'Tout début du XXᵉ siècle : la fameuse « loi 1901 » !' },
    { year: 1905, era: 2, title: 'Loi de séparation de l’Église et de l’État', short: 'Séparation Église / État', detail: 'Fonde la laïcité républicaine en France : l’État est neutre vis-à-vis des religions.', hint: '4 ans après la loi sur les associations (1901) !' },
    { year: 1944, era: 2, title: 'Droit de vote des femmes', short: 'Vote des femmes', detail: 'À la Libération, les femmes obtiennent enfin le droit de vote en France.', hint: 'Presque 100 ans après les hommes (1848), à la Libération !' },
    { year: 1946, era: 2, title: 'Préambule de la Constitution de la IVᵉ République', short: 'Préambule IVᵉ République', detail: 'Affirme l’égalité femmes-hommes et les droits économiques et sociaux.', hint: 'Juste après la Seconde Guerre mondiale, entre 1944 et 1948 !' },
    { year: 1948, era: 3, title: 'Déclaration universelle des droits de l’Homme (DUDH)', short: 'DUDH (ONU)', detail: 'Adoptée par l’ONU pour défendre les droits humains dans le monde entier.', hint: 'Ne pas confondre avec la DDHC (1789) : la DUDH (Universelle) date d’après-guerre !' },
    { year: 1950, era: 3, title: 'Convention européenne des droits de l’Homme', short: 'Convention européenne', detail: 'Protège les droits de l’Homme et libertés fondamentales à l’échelle européenne.', hint: '2 ans après la DUDH (1948), pile au milieu du XXᵉ siècle !' },
    { year: 1989, era: 3, title: 'Convention internationale des droits de l’enfant', short: 'Droits de l’enfant', detail: 'Protège les droits spécifiques des enfants dans le monde (200 ans après 1789 !).', hint: 'Astuce magique : exactement 200 ans après 1789 !' },
    { year: 2004, era: 3, title: 'Loi sur la laïcité à l’école', short: 'Loi laïcité à l’école', detail: 'Encadre l’application du principe de laïcité dans les écoles, collèges et lycées.', hint: 'La LOI arrive en 2004, avant la CHARTE de 2013 !' },
    { year: 2013, era: 3, title: 'Charte de la laïcité à l’école', short: 'Charte de la laïcité', detail: 'Affichée dans tous les établissements scolaires pour expliquer la laïcité aux élèves.', hint: 'Le repère le plus récent de la frise (après la loi de 2004) !' }
  ];

  // Frise chronologique SVG style Zelda (Ocarina du Temps / Triforce)
  function renderTimelineSVG(highlightYear, showYearLabel = false) {
    // Échelle de 1750 à 2020 (270 ans) sur x = 24 .. 316
    const xOf = (y) => Math.round(24 + ((y - 1750) / 270) * 292);
    const ticks = [1750, 1800, 1850, 1900, 1950, 2000];
    const px = xOf(highlightYear);

    return `
      <div class="zelda-timeline-box">
        <svg viewBox="0 0 340 86" role="img" aria-label="Frise chronologique 1750 à 2015">
          <!-- Flèche principale de la frise -->
          <line x1="18" y1="54" x2="314" y2="54" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
          <polygon points="312,46 328,54 312,62" fill="#facc15"/>
          ${ticks
            .map((t) => {
              const tx = xOf(t);
              return `
                <line x1="${tx}" y1="47" x2="${tx}" y2="61" stroke="#94a3b8" stroke-width="2"/>
                <text x="${tx}" y="78" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">${t}</text>
              `;
            })
            .join('')}
          <!-- Curseur Triforce sur la date recherchée -->
          <line x1="${px}" y1="26" x2="${px}" y2="54" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="3 2"/>
          <polygon points="${px},30 ${px - 9},44 ${px + 9},44" fill="#facc15" stroke="#14532d" stroke-width="1.5"/>
          <text x="${px}" y="19" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="900">${showYearLabel ? highlightYear : '▲ ?'}</text>
        </svg>
      </div>
    `;
  }

  // ==================== BRIEFINGS PÉDAGOGIQUES AVANT CHAQUE PALIER ====================
  function getBriefing(level) {
    if (level <= 2) {
      return {
        title: `🗡️ Briefing Hyrule (Palier ${level}/10) : Les Fondations (1789 → 1884)`,
        bullets: [
          '<strong>1789 :</strong> <strong>DDHC</strong> (Déclaration des droits de l’Homme et du citoyen — <em>expression, opinion, propriété</em>).',
          '<strong>1848 :</strong> <strong>Suffrage universel masculin</strong> • <strong>1864 :</strong> <strong>Droit de grève</strong>.',
          '<strong>Le trio magique des années 1880 :</strong> <code>1881</code> Droit de réunion • <code>1882</code> <strong>Lois Ferry</strong> (école gratuite, laïque, obligatoire) • <code>1884</code> Droit de se syndiquer !'
        ],
        tip: '🔺 Astuce Triforce : 1881 → 1882 → 1884 = Réunion, École (Ferry), Syndicats !'
      };
    }
    if (level <= 4) {
      return {
        title: `🗡️ Briefing Hyrule (Palier ${level}/10) : Laïcité & Vote des femmes (1901 → 1946)`,
        bullets: [
          '<strong>1901 :</strong> <strong>Droit d’association</strong> (la célèbre « loi 1901 »).',
          '<strong>1905 :</strong> <strong>Loi de séparation de l’Église et de l’État</strong> (acte fondateur de la laïcité).',
          '<strong>1944 :</strong> <strong>Droit de vote des femmes</strong> • <strong>1946 :</strong> <strong>Préambule de la Constitution de la IVᵉ République</strong>.'
        ],
        tip: '💡 Mémo : 1901 (Associations) puis 1905 (Laïcité) • 1944 (Vote femmes) puis 1946 (IVᵉ République) !'
      };
    }
    if (level <= 6) {
      return {
        title: `🗡️ Briefing Hyrule (Palier ${level}/10) : Droits du Monde & École (1948 → 2013)`,
        bullets: [
          '<strong>1948 :</strong> <strong>DUDH</strong> (Déclaration <em>universelle</em> des droits de l’Homme) • <strong>1950 :</strong> <strong>Convention européenne</strong> des droits de l’Homme.',
          '<strong>1989 :</strong> <strong>Convention internationale des droits de l’enfant</strong> (astuce : pile <strong>200 ans</strong> après 1789 !).',
          '<strong>2004 :</strong> <strong>Loi</strong> sur la laïcité à l’école • <strong>2013 :</strong> <strong>Charte</strong> de la laïcité à l’école.'
        ],
        tip: '🎯 Retiens l’ordre : 1789 (DDHC France) → 1948 (DUDH Monde) → 1950 (Europe) → 1989 (Enfants) !'
      };
    }
    return {
      title: `👑 Boss Final Hyrule (Palier ${level}/10) : Toute la frise 1789 → 2013 !`,
      bullets: [
        'Link active l’<strong>Ocarina du Temps</strong> : retrouve les <strong>dates exactes</strong>, les <strong>événements</strong>, l’<strong>ordre chronologique</strong> et déjoue les pièges !',
        '<strong>Pièges classiques :</strong> <code>1789 DDHC</code> ≠ <code>1948 DUDH</code> • <code>2004 Loi</code> ≠ <code>2013 Charte</code> • <code>1848 hommes</code> ≠ <code>1944 femmes</code>.'
      ],
      tip: '🗡️ Si tu bats Ganon Calamité ici, tu connais ta frise d’Histoire-EMC par cœur !'
    };
  }

  function makeEventQuestion(ev, pool, level) {
    const qMode = Math.random();

    // Question spéciale DDHC (les 3 libertés du cahier)
    if (ev.year === 1789 && qMode < 0.35) {
      return {
        topic: 'hg_frise',
        category: `🗡️ Histoire-EMC • DDHC 1789 (Palier ${level})`,
        story: '🔺 Link découvre la tablette fondatrice de 1789 dans le Temple du Temps !',
        prompt: 'Quels sont les 3 exemples de libertés cités sur ta frise pour la DDHC de 1789 ?',
        visualHtml: renderTimelineSVG(1789, true),
        hint: 'Ce sont 3 libertés individuelles : parler, penser, posséder…',
        answer: 'Expression, opinion et propriété',
        choices: shuffle([
          'Expression, opinion et propriété',
          'Grève, syndicat et vote des femmes',
          'Association, laïcité et école gratuite',
          'Réunion, Internet et propriété'
        ]),
        forceQcm: true,
        explain: `Sur ta frise, la <strong>DDHC de 1789</strong> garantit les libertés <strong>d’expression, d’opinion et de propriété</strong>.`
      };
    }

    // Mode 1 : On donne la DATE → trouver l'ÉVÉNEMENT (45%)
    if (qMode < 0.48) {
      const distractors = shuffle(pool.filter((x) => x.year !== ev.year))
        .slice(0, 3)
        .map((x) => x.short);
      return {
        topic: 'hg_frise',
        category: `🗡️ Histoire-EMC • Date → Événement (Palier ${level})`,
        story: '🔺 L’Ocarina du Temps te transporte en ' + ev.year + ' !',
        prompt: `Quelle grande conquête des libertés a eu lieu en ${ev.year} ?`,
        visualHtml: renderTimelineSVG(ev.year, true),
        hint: ev.hint,
        answer: ev.short,
        choices: shuffle([ev.short, ...distractors]),
        forceQcm: true,
        explain: `<strong>${ev.year} : ${ev.title}</strong>.<br>${ev.detail}`
      };
    }

    // Mode 2 : Ordre chronologique (Paliers 7–10, 22%)
    if (level >= 7 && qMode < 0.72) {
      const pair = shuffle(pool).slice(0, 2);
      const [e1, e2] = pair;
      const first = e1.year < e2.year ? e1 : e2;
      const second = e1.year < e2.year ? e2 : e1;
      return {
        topic: 'hg_frise',
        category: `🗡️ Histoire-EMC • Chronologie (Palier ${level})`,
        story: '⏳ Maîtrise la ligne du temps d’Hyrule !',
        prompt: `Lequel de ces deux événements a eu lieu EN PREMIER dans l’Histoire ?`,
        visualHtml: `<div class="sentence-box"><strong>${e1.short}</strong> &nbsp;⚔️&nbsp; <strong>${e2.short}</strong></div>`,
        hint: `Repense aux dates : l’un est en ${Math.floor(first.year / 10) * 10}s et l’autre en ${Math.floor(second.year / 10) * 10}s.`,
        answer: first.short,
        choices: shuffle([e1.short, e2.short]),
        forceQcm: true,
        explain: `<strong>${first.short}</strong> a eu lieu en <strong>${first.year}</strong>, AVANT <strong>${second.short}</strong> (<strong>${second.year}</strong>) !`
      };
    }

    // Mode 3 : On donne l'ÉVÉNEMENT → trouver la DATE exacte !
    // Aux paliers 8–10, on choisit des dates pièges très proches !
    const others = pool
      .filter((x) => x.year !== ev.year)
      .sort((a, b) => (level >= 7 ? Math.abs(a.year - ev.year) - Math.abs(b.year - ev.year) : Math.random() - 0.5))
      .slice(0, 3)
      .map((x) => String(x.year));

    return {
      topic: 'hg_frise',
      category: `🗡️ Histoire-EMC • Événement → Date (Palier ${level})`,
      story: '🗡️ Place cet événement sur la frise du Temple du Temps !',
      prompt: `En quelle année a été adopté(e) : « ${ev.title} » ?`,
      visualHtml: renderTimelineSVG(ev.year, false),
      hint: ev.hint,
      answer: String(ev.year),
      choices: shuffle([String(ev.year), ...others]),
      forceQcm: true,
      explain: `<strong>${ev.year} : ${ev.title}</strong>.<br>${ev.detail}`
    };
  }

  // ==================== DÉFIS EXCLUSIFS PALIER 10 (BOSS FINAL GANON — 20 PV) ====================
  const P10_SCENARIOS = [
    { q: 'Un élève de 4ème veut créer un club de manga dans son collège. Quelle conquête de la frise lui donne ce droit ?', a: '1901 : Droit d’association', d: ['1884 : Droit de se syndiquer', '1881 : Droit de réunion', '1905 : Séparation Église/État'], h: 'Créer un club / une association = la célèbre « loi 1901 » !', e: 'La <strong>loi de 1901</strong> garantit le droit d’association.' },
    { q: 'Des salariés décident d’arrêter le travail pour obtenir de meilleures conditions. Quelle date de la frise a légalisé ce droit ?', a: '1864 : Droit de grève', d: ['1884 : Droit de se syndiquer', '1848 : Suffrage masculin', '1901 : Droit d’association'], h: 'Arrêter collectivement le travail = faire grève (avant les années 1880) !', e: 'Le <strong>droit de grève</strong> a été accordé en <strong>1864</strong>.' },
    { q: 'Une commune décide de ne plus financer la construction d’une église. Sur quelle loi s’appuie-t-elle ?', a: '1905 : Séparation Église / État', d: ['1882 : Lois Ferry', '2004 : Loi laïcité à l’école', '1901 : Droit d’association'], h: 'Neutralité financière et religieuse de l’État = 1905 !', e: 'La <strong>loi de 1905</strong> sépare l’Église et l’État.' },
    { q: 'Un texte affiché dans le couloir du collège rappelle en 15 articles les règles de la laïcité aux élèves. Lequel est-ce ?', a: '2013 : Charte de la laïcité à l’école', d: ['2004 : Loi sur la laïcité à l’école', '1905 : Séparation Église / État', '1882 : Lois Ferry'], h: 'Un texte affiché dans tous les établissements scolaires depuis 2013 !', e: 'La <strong>Charte de la laïcité à l’école</strong> date de <strong>2013</strong>.' },
    { q: 'Combien d’années séparent le suffrage universel masculin (1848) du droit de vote des femmes (1944) ?', a: '96 ans', d: ['56 ans', '104 ans', '48 ans'], h: 'Calcule 1944 − 1848 !', e: '1944 − 1848 = <strong>96 ans</strong> d’écart entre les hommes et les femmes !' },
    { q: 'Combien d’années séparent la DDHC (1789) de la Convention internationale des droits de l’enfant (1989) ?', a: '200 ans', d: ['100 ans', '150 ans', '250 ans'], h: 'Regarde les deux dates : 1789 → 1989 !', e: '1989 − 1789 = <strong>200 ans</strong> exactement !' },
    { q: 'Laquelle de ces affirmations est FAUSSE ?', a: 'La DUDH a été adoptée en 1789', d: ['Les lois Ferry datent de 1882', 'La Convention européenne date de 1950', 'Le droit de se syndiquer date de 1884'], h: 'Attention au piège DDHC (1789) vs DUDH (1948) !', e: '<strong>Faux !</strong> En 1789 c’est la <strong>DDHC</strong> (France). La <strong>DUDH</strong> (Universelle) date de <strong>1948</strong> !' },
    { q: 'Laquelle de ces affirmations est FAUSSE ?', a: 'La Charte de la laïcité a été créée avant la loi de 2004', d: ['Le vote des femmes date de 1944', 'La loi sur les associations date de 1901', 'Le Préambule de la IVᵉ République date de 1946'], h: 'Vérifie l’ordre entre la loi (2004) et la charte (2013) !', e: '<strong>Faux !</strong> La loi date de <strong>2004</strong> et la Charte de <strong>2013</strong> (après) !' },
    { q: 'Quel texte de la frise a été adopté à l’échelle MONDIALE (ONU) juste après la Seconde Guerre mondiale ?', a: '1948 : DUDH', d: ['1950 : Convention européenne', '1789 : DDHC', '1946 : Préambule IVᵉ République'], h: 'Universelle = monde entier (ONU) en 1948 !', e: 'La <strong>DUDH (1948)</strong> est la Déclaration <em>universelle</em> des droits de l’Homme.' },
    { q: 'Quel texte protège spécifiquement les droits humains à l’échelle de l’EUROPE ?', a: '1950 : Convention européenne', d: ['1948 : DUDH', '1989 : Droits de l’enfant', '1946 : Préambule IVᵉ République'], h: 'Adoptée 2 ans après la DUDH (1948) !', e: 'La <strong>Convention européenne des droits de l’Homme</strong> date de <strong>1950</strong>.' }
  ];

  function generatePalier10Quest(count = 22) {
    const out = [];
    // 1) Toutes les questions scénarios / intrus / calculs d'écart exclusives
    for (const sc of shuffle(P10_SCENARIOS)) {
      out.push({
        topic: 'hg_frise',
        category: '👑 BOSS FINAL (20 PV) • Défi Expert',
        story: '👑 Ganon Calamité teste ta maîtrise totale de la frise !',
        prompt: sc.q,
        visualHtml: '',
        hint: sc.h,
        answer: sc.a,
        choices: shuffle([sc.a, ...sc.d]),
        forceQcm: true,
        explain: sc.e
      });
    }
    // 2) Tri de 3 événements : trouver celui qui a eu lieu AU MILIEU !
    for (let i = 0; i < 12; i++) {
      const trio = shuffle(EVENTS).slice(0, 3).sort((a, b) => a.year - b.year);
      const mid = trio[1];
      const disp = shuffle(trio);
      out.push({
        topic: 'hg_frise',
        category: '👑 BOSS FINAL (20 PV) • Trio Chronologique',
        story: '⏳ Ganon mélange le temps ! Remets ces 3 repères dans l’ordre mentalement.',
        prompt: 'Parmi ces 3 conquêtes, laquelle a eu lieu AU MILIEU (ni la 1ère, ni la dernière) ?',
        visualHtml: `<div class="sentence-box">${disp.map((e) => `<strong>${e.short}</strong>`).join(' &nbsp;•&nbsp; ')}</div>`,
        hint: `Trouve les 3 dates approximatives : ${trio[0].year} < ? < ${trio[2].year}.`,
        answer: mid.short,
        choices: disp.map((e) => e.short),
        forceQcm: true,
        explain: `Ordre exact : <strong>${trio[0].year}</strong> (${trio[0].short}) → <strong>${trio[1].year} (${trio[1].short})</strong> → <strong>${trio[2].year}</strong> (${trio[2].short}) !`
      });
    }
    return shuffle(out).slice(0, count);
  }

  function generateQuest(level = 1, count = 8) {
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));
    if (lvl === 10) return generatePalier10Quest(count);
    let pool;
    if (lvl <= 2) {
      pool = EVENTS.filter((e) => e.era === 1); // 1789 → 1884
    } else if (lvl <= 4) {
      pool = EVENTS.filter((e) => e.era <= 2); // 1789 → 1946
    } else {
      pool = EVENTS; // Toute la frise 1789 → 2013 !
    }

    // Aux paliers 3-4 et 5-6, on met 2× plus de chances sur la nouvelle période
    let weighted = [...pool];
    if (lvl >= 3 && lvl <= 4) {
      weighted = [...EVENTS.filter((e) => e.era === 2), ...EVENTS.filter((e) => e.era === 2), ...pool];
    } else if (lvl >= 5 && lvl <= 6) {
      weighted = [...EVENTS.filter((e) => e.era === 3), ...EVENTS.filter((e) => e.era === 3), ...pool];
    }

    const picked = [];
    const shuffled = shuffle(weighted);
    for (const ev of shuffled) {
      if (picked.length >= count) break;
      picked.push(ev);
    }
    while (picked.length < count) picked.push(pick(pool));

    return picked.map((ev) => makeEventQuestion(ev, EVENTS, lvl));
  }

  return { generateQuest, getBriefing, EVENTS };
})();
