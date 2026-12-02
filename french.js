// Moteur pédagogique Français 4ème : COD, COI, Attribut du sujet & 7 Compléments Circonstantiels
// Progression automatique Paliers 1 → 10 + Briefing pédagogique avant chaque palier

const FrenchGen = (() => {
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Formatage de la phrase avec le groupe ciblé surligné entre [[...]]
  function renderSentence(raw) {
    const html = raw.replace(/\[\[(.+?)\]\]/g, '<mark class="hl-group">$1</mark>');
    return `<div class="sentence-box">« ${html} »</div>`;
  }

  // ==================== BANQUE DE PHRASES VÉRIFIÉES (4ÈME) ====================
  // tier: 1 (facile, paliers 1-3), 2 (intermédiaire, paliers 4-6), 3 (expert/pièges contrôle, paliers 7-10)
  const OBJ_ITEMS = [
    // --- COD ---
    { tier: 1, fn: 'COD', s: 'Titou construit [[une immense forteresse]] dans Minecraft.', hint: 'Pose la question : Titou construit QUOI ?', exp: 'On répond à la question « construit QUOI ? » sans préposition → c’est un <strong>COD</strong>.' },
    { tier: 1, fn: 'COD', s: 'Saitama terrasse [[le monstre géant]] d’un seul coup.', hint: 'Pose la question : Saitama terrasse QUI ?', exp: '« terrasse QUI ? » directement après le verbe → <strong>COD</strong>.' },
    { tier: 1, fn: 'COD', s: 'Pikachu lance [[une attaque Éclair]] sur son adversaire.', hint: 'Pikachu lance QUOI ?', exp: 'Directement relié au verbe « lance » (sans à/de) → <strong>COD</strong>.' },
    { tier: 1, fn: 'COD', s: 'Guts brandit [[sa gigantesque épée]] devant l’Apôtre.', hint: 'Guts brandit QUOI ?', exp: 'Répond à « brandit QUOI ? » sans préposition → <strong>COD</strong>.' },
    { tier: 1, fn: 'COD', s: 'Luffy dévore [[un énorme morceau de viande]].', hint: 'Luffy dévore QUOI ?', exp: 'Complète directement le verbe « dévore » → <strong>COD</strong>.' },
    { tier: 2, fn: 'COD', s: 'Le héros espère [[gagner le tournoi de demain]].', hint: 'Le héros espère QUOI ? (même si c’est un verbe à l’infinitif !)', exp: 'Un groupe infinitif qui répond à « espère QUOI ? » est un <strong>COD</strong>.' },
    { tier: 2, fn: 'COD', s: 'Sangoku [[le]] repousse avec un Kamehameha.', hint: '« le » remplace un nom (ex: « le rayon »). Sangoku repousse QUOI ?', exp: 'Le pronom « le » devant le verbe répond à « repousse QUOI ? » → <strong>COD</strong>.' },
    { tier: 2, fn: 'COD', s: 'Les élèves révisent [[leurs leçons de français]] sérieusement.', hint: 'Ils révisent QUOI ?', exp: '« révisent QUOI ? » sans préposition → <strong>COD</strong>.' },
    { tier: 3, fn: 'COD', s: 'Ce portail du Nether, Titou [[l’]]a fabriqué tout seul.', hint: '« l’ » remplace « ce portail ». Titou a fabriqué QUOI ?', exp: 'Le pronom « l’ » placé avant le verbe est un <strong>COD</strong> (il a fabriqué quoi ? ce portail).' },
    { tier: 3, fn: 'COD', s: 'Le professeur pense [[que tu réussiras ce contrôle]].', hint: 'Le professeur pense QUOI ?', exp: 'Cette proposition subordonnée répond à « pense QUOI ? » → c’est un <strong>COD</strong> !' },
    { tier: 3, fn: 'COD', s: 'Zoro affronte [[celui qui garde la porte]].', hint: 'Zoro affronte QUI ?', exp: 'Répond directement à « affronte QUI ? » sans préposition → <strong>COD</strong>.' },

    // --- COI ---
    { tier: 1, fn: 'COI', s: 'Titou parle [[à son ami]] de sa partie de Smash Bros.', hint: 'Titou parle À QUI ? (Regarde la préposition « à » !)', exp: 'Introduit par la préposition « à » (« parle À QUI ? ») → <strong>COI</strong>.' },
    { tier: 1, fn: 'COI', s: 'Sangoku se souvient [[de son premier combat]].', hint: 'Sangoku se souvient DE QUOI ?', exp: 'Introduit par la préposition « de » (« se souvient DE QUOI ? ») → <strong>COI</strong>.' },
    { tier: 1, fn: 'COI', s: 'Genos obéit toujours [[à Saitama]].', hint: 'Genos obéit À QUI ?', exp: 'Relié au verbe par la préposition « à » → <strong>COI</strong>.' },
    { tier: 1, fn: 'COI', s: 'L’équipe rêve [[de la victoire finale]].', hint: 'L’équipe rêve DE QUOI ?', exp: 'Répond à « rêve DE QUOI ? » avec la préposition « de » → <strong>COI</strong>.' },
    { tier: 2, fn: 'COI', s: 'Le Professeur Chen [[lui]] confie un Pikachu.', hint: '« lui » signifie « à lui / à elle ». Il confie un Pikachu À QUI ?', exp: 'Le pronom « lui » équivaut à « à lui » (« confie À QUI ? ») → <strong>COI</strong>.' },
    { tier: 2, fn: 'COI', s: 'Mario [[leur]] échappe grâce à un saut parfait.', hint: '« leur » signifie « à eux ». Mario échappe À QUI ?', exp: '« leur » = « à eux » (échappe À QUI ?) → <strong>COI</strong>.' },
    { tier: 2, fn: 'COI', s: 'Ce défi de maths, Titou [[y]] réfléchit calmement.', hint: '« y » remplace « à ce défi ». Il réfléchit À QUOI ?', exp: 'Ici « y » remplace « à ce défi » (réfléchir À quelque chose) → <strong>COI</strong> (et pas CC de lieu !).' },
    { tier: 3, fn: 'COI', s: 'De cette transformation ultime, tout le monde [[en]] parle !', hint: '« en » remplace « de cette transformation ». On parle DE QUOI ?', exp: 'Le pronom « en » remplace « de cette transformation » (parler DE quoi) → <strong>COI</strong>.' },
    { tier: 3, fn: 'COI', s: 'Guts ne renonce jamais [[à protéger ses compagnons]].', hint: 'Guts ne renonce À QUOI ?', exp: 'Introduit par « à » après « renoncer » (renoncer À quoi ?) → <strong>COI</strong>.' },
    { tier: 3, fn: 'COI', s: 'Le capitaine doute [[de la sincérité de son ennemi]].', hint: 'Le capitaine doute DE QUOI ?', exp: 'Le verbe « douter » se construit avec « de » → <strong>COI</strong> (on ne peut pas le déplacer).' },

    // --- ATTRIBUT DU SUJET ---
    { tier: 1, fn: 'Attribut du sujet', s: 'Sangoku devient [[un guerrier légendaire]].', hint: 'Regarde le verbe « devient » : c’est un verbe d’état ! Qui est un guerrier légendaire ?', exp: 'Après le verbe d’état « devenir », ce groupe qualifie le sujet « Sangoku » → <strong>Attribut du sujet</strong>.' },
    { tier: 1, fn: 'Attribut du sujet', s: 'Cette armure en diamant est [[incroyablement solide]].', hint: 'Le verbe est « est » (être = verbe d’état) !', exp: 'Placé après le verbe « être », il donne une qualité au sujet « cette armure » → <strong>Attribut du sujet</strong>.' },
    { tier: 1, fn: 'Attribut du sujet', s: 'Le boss final semble [[très dangereux]].', hint: '« sembler » est un verbe d’état (on peut le remplacer par « est »).', exp: '« semble » = verbe d’état → « très dangereux » qualifie le sujet → <strong>Attribut du sujet</strong>.' },
    { tier: 1, fn: 'Attribut du sujet', s: 'Titou reste [[concentré]] jusqu’à la fin.', hint: '« rester » peut être remplacé par « est » : Titou est concentré.', exp: '« rester » est un verbe d’état → « concentré » est <strong>Attribut du sujet</strong>.' },
    { tier: 2, fn: 'Attribut du sujet', s: 'L’adversaire paraît [[épuisé]] après ce combo.', hint: '« paraître » est un verbe d’état (comme « être »).', exp: 'Après le verbe d’état « paraître », « épuisé » qualifie le sujet → <strong>Attribut du sujet</strong>.' },
    { tier: 2, fn: 'Attribut du sujet', s: 'Ce Pokémon a l’air [[invincible]].', hint: '« avoir l’air » est une locution verbale d’état (= semble).', exp: '« avoir l’air » = verbe d’état → « invincible » qualifie « ce Pokémon » → <strong>Attribut du sujet</strong>.' },
    { tier: 2, fn: 'Attribut du sujet', s: 'Malgré la tempête, le navire demeure [[intact]].', hint: '« demeurer » signifie ici « rester / être » (verbe d’état).', exp: '« demeurer » est un verbe d’état → « intact » est <strong>Attribut du sujet</strong>.' },
    { tier: 3, fn: 'Attribut du sujet', s: 'Aux yeux de tous, Saitama passe pour [[un héros ordinaire]].', hint: '« passer pour » = être considéré comme (verbe d’état !).', exp: '« passer pour » est une locution d’état qui relie la qualité au sujet Saitama → <strong>Attribut du sujet</strong>.' },
    { tier: 3, fn: 'Attribut du sujet', s: 'Luffy est nommé [[capitaine de l’équipage]].', hint: '« être nommé » fonctionne comme un verbe d’état : qui est capitaine ? Luffy !', exp: '« capitaine de l’équipage » désigne le sujet Luffy après « est nommé » → <strong>Attribut du sujet</strong> (et pas COD !).' },
    { tier: 3, fn: 'Attribut du sujet', s: 'Fier de sa note, Titou [[l’]]est vraiment !', hint: '« l’ » reprend « fier de sa note » avec le verbe « être » ! Piège classique !', exp: 'Piège de contrôle ! Avec le verbe « être », le pronom « l’ » reprend un adjectif sur le sujet → <strong>Attribut du sujet</strong> (et non COD) !' }
  ];

  const CC_ITEMS = [
    // --- CC DE LIEU ---
    { tier: 1, fn: 'CC de Lieu', s: 'Titou explore une grotte [[sous la montagne]].', hint: 'Pose la question : OÙ explore-t-il ?', exp: 'Répond à la question « OÙ ? » et peut être déplacé → <strong>CC de Lieu</strong>.' },
    { tier: 1, fn: 'CC de Lieu', s: '[[Dans l’arène]], les deux combattants s’observent.', hint: 'OÙ s’observent-ils ?', exp: 'Indique l’endroit de l’action (« OÙ ? ») → <strong>CC de Lieu</strong>.' },
    { tier: 1, fn: 'CC de Lieu', s: 'Le dragon survole le village [[au-dessus des nuages]].', hint: 'OÙ vole le dragon ?', exp: 'Indique la localisation (« OÙ ? ») → <strong>CC de Lieu</strong>.' },
    { tier: 2, fn: 'CC de Lieu', s: 'Les pirates reviennent [[de l’île mystérieuse]].', hint: 'D’OÙ reviennent-ils ? (Attention, « de » indique ici l’origine géographique !)', exp: 'Répond à « D’OÙ ? » → c’est un <strong>CC de Lieu</strong> (et pas un COI).' },
    { tier: 3, fn: 'CC de Lieu', s: 'Cette forteresse est géniale, j’[[y]] retourne ce soir !', hint: '« y » remplace « dans cette forteresse ». Je retourne OÙ ?', exp: 'Ici le pronom « y » répond à « OÙ ? » → <strong>CC de Lieu</strong> !' },

    // --- CC DE TEMPS ---
    { tier: 1, fn: 'CC de Temps', s: '[[Demain matin]], Titou aura son contrôle de français.', hint: 'Pose la question : QUAND ?', exp: 'Répond à la question « QUAND ? » → <strong>CC de Temps</strong>.' },
    { tier: 1, fn: 'CC de Temps', s: 'Sangoku s’entraîne [[pendant trois heures]].', hint: 'PENDANT COMBIEN DE TEMPS s’entraîne-t-il ?', exp: 'Indique la durée (« combien de temps ? ») → <strong>CC de Temps</strong>.' },
    { tier: 1, fn: 'CC de Temps', s: 'Les monstres sortent [[dès la tombée de la nuit]].', hint: 'À QUEL MOMENT sortent-ils ?', exp: 'Précise le moment de l’action (« QUAND ? ») → <strong>CC de Temps</strong>.' },
    { tier: 2, fn: 'CC de Temps', s: '[[Avant que le boss n’attaque]], le héros esquive.', hint: 'QUAND le héros esquive-t-il ?', exp: 'Cette proposition subordonnée situe l’action dans le temps → <strong>CC de Temps</strong>.' },
    { tier: 3, fn: 'CC de Temps', s: '[[Depuis son arrivée en 4ème]], il progresse vite.', hint: 'DEPUIS QUAND progresse-t-il ?', exp: 'Indique un point de départ temporel (« DEPUIS QUAND ? ») → <strong>CC de Temps</strong>.' },

    // --- CC DE MANIÈRE ---
    { tier: 1, fn: 'CC de Manière', s: 'Le ninja avance [[silencieusement]] dans le couloir.', hint: 'COMMENT avance-t-il ? (Regarde l’adverbe en -ment !)', exp: 'Indique la façon dont l’action est faite (« COMMENT ? ») → <strong>CC de Manière</strong>.' },
    { tier: 1, fn: 'CC de Manière', s: 'Titou résout l’énigme [[avec courage]].', hint: 'COMMENT ? Attention : « courage » n’est pas un objet/outil, c’est une attitude !', exp: '« avec + qualité/attitude » répond à « de quelle façon ? » → <strong>CC de Manière</strong> (et pas Moyen !).' },
    { tier: 1, fn: 'CC de Manière', s: 'Zoro attaque [[sans aucune hésitation]].', hint: 'De quelle FAÇON attaque-t-il ?', exp: 'Exprime la façon d’agir (« COMMENT ? ») → <strong>CC de Manière</strong>.' },
    { tier: 2, fn: 'CC de Manière', s: 'Il a répondu [[d’une voix assurée]].', hint: 'De quelle façon a-t-il répondu ?', exp: 'Décrit la manière de parler (« COMMENT ? ») → <strong>CC de Manière</strong>.' },
    { tier: 3, fn: 'CC de Manière', s: 'Le joueur a terminé le niveau [[en gardant son calme]].', hint: 'COMMENT a-t-il terminé le niveau ? (Gérondif indiquant la façon)', exp: 'Indique l’attitude pendant l’action (« COMMENT ? ») → <strong>CC de Manière</strong>.' },

    // --- CC DE MOYEN ---
    { tier: 1, fn: 'CC de Moyen', s: 'Steve creuse la pierre [[avec sa pioche en diamant]].', hint: 'AVEC QUEL OUTIL creuse-t-il ? (C’est un objet concret !)', exp: 'Désigne l’outil utilisé (« AVEC QUOI ? ») → <strong>CC de Moyen</strong>.' },
    { tier: 1, fn: 'CC de Moyen', s: 'Le dresseur capture le Pokémon [[grâce à une Hyper Ball]].', hint: 'PAR QUEL INSTRUMENT / OBJET le capture-t-il ?', exp: 'Indique l’objet/moyen utilisé pour réussir l’action → <strong>CC de Moyen</strong>.' },
    { tier: 1, fn: 'CC de Moyen', s: 'Ils traversent la mer [[en bateau]].', hint: 'PAR QUEL MOYEN DE TRANSPORT ?', exp: 'Indique le moyen de transport utilisé → <strong>CC de Moyen</strong>.' },
    { tier: 2, fn: 'CC de Moyen', s: 'Titou vérifie son calcul [[à l’aide de la calculatrice]].', hint: 'AVEC QUEL OUTIL vérifie-t-il ?', exp: '« à l’aide de + objet » indique l’instrument → <strong>CC de Moyen</strong> (différent de la Manière !).' },
    { tier: 3, fn: 'CC de Moyen', s: 'Le chevalier brise le bouclier [[d’un coup d’épée]].', hint: 'PAR QUEL MOYEN brise-t-il le bouclier ?', exp: 'Indique l’instrument/moyen qui permet l’action → <strong>CC de Moyen</strong>.' },

    // --- CC DE CAUSE ---
    { tier: 1, fn: 'CC de Cause', s: 'Le match est annulé [[à cause de l’orage]].', hint: 'POURQUOI le match est-il annulé ? (L’orage arrive AVANT l’annulation !)', exp: 'L’orage est l’origine / la raison de l’annulation → <strong>CC de Cause</strong>.' },
    { tier: 1, fn: 'CC de Cause', s: 'Il a gagné [[parce qu’il s’est bien entraîné]].', hint: 'POURQUOI a-t-il gagné ? (« parce que » = mot-clé de la cause !)', exp: 'Introduit par « parce que » : explique la raison → <strong>CC de Cause</strong>.' },
    { tier: 1, fn: 'CC de Cause', s: 'Le monstre tremble [[de peur]].', hint: 'POURQUOI le monstre tremble-t-il ?', exp: 'La peur est la raison qui déclenche le tremblement → <strong>CC de Cause</strong>.' },
    { tier: 2, fn: 'CC de Cause', s: '[[Comme il a révisé]], Titou est serein pour demain.', hint: '« Comme » en début de phrase = « Puisque / Parce que » !', exp: '« Comme » en tête de phrase exprime la raison → <strong>CC de Cause</strong>.' },
    { tier: 3, fn: 'CC de Cause', s: 'Le héros a échoué [[faute de préparation]].', hint: '« faute de » = « parce qu’il manquait de... ».', exp: '« faute de » exprime la cause d’un échec → <strong>CC de Cause</strong>.' },
    { tier: 3, fn: 'CC de Cause', s: '[[Grâce à sa concentration]], il a réussi un sans-faute.', hint: 'POURQUOI a-t-il réussi ? (Cause positive = « grâce à » !)', exp: '« grâce à » introduit une raison positive → <strong>CC de Cause</strong>.' },

    // --- CC DE CONSÉQUENCE ---
    { tier: 1, fn: 'CC de Conséquence', s: 'Saitama frappe si fort [[qu’il détruit le météore]].', hint: 'Quel est le RÉSULTAT de sa force ? (« si ... que » !)', exp: 'Exprime le résultat produit par l’action (« si ... que ») → <strong>CC de Conséquence</strong>.' },
    { tier: 1, fn: 'CC de Conséquence', s: 'Il a beaucoup révisé, [[si bien qu’il connaît tout]].', hint: '« si bien que » annonce le RÉSULTAT !', exp: 'Introduit par « si bien que » → montre le résultat final → <strong>CC de Conséquence</strong>.' },
    { tier: 2, fn: 'CC de Conséquence', s: 'Le dragon rugit [[au point de faire trembler la terre]].', hint: '« au point de » montre jusqu’où va le RÉSULTAT !', exp: '« au point de » introduit le résultat extrême de l’action → <strong>CC de Conséquence</strong>.' },
    { tier: 2, fn: 'CC de Conséquence', s: 'Ce niveau est trop difficile [[pour qu’on le finisse sans indice]].', hint: '« trop ... pour que » exprime un résultat (ici impossible) !', exp: '« trop ... pour que » indique la conséquence d’un excès → <strong>CC de Conséquence</strong>.' },
    { tier: 3, fn: 'CC de Conséquence', s: 'Il est tellement rapide [[que personne ne peut le suivre]].', hint: '« tellement ... que » = RÉSULTAT !', exp: 'La structure « tellement ... que » exprime le résultat → <strong>CC de Conséquence</strong> (ne pas confondre avec la Cause !).' },
    { tier: 3, fn: 'CC de Conséquence', s: 'L’ennemi a baissé sa garde, [[de sorte qu’il a perdu]].', hint: '« de sorte que » (à l’indicatif) annonce ce qui en résulte !', exp: '« de sorte que » + indicatif indique le résultat réel → <strong>CC de Conséquence</strong>.' },

    // --- CC DE BUT ---
    { tier: 1, fn: 'CC de But', s: 'Titou révise ce soir [[pour réussir son contrôle]].', hint: 'DANS QUEL OBJECTIF révise-t-il ? (« pour + infinitif »)', exp: 'Exprime l’objectif recherché (« pour quoi faire ? ») → <strong>CC de But</strong>.' },
    { tier: 1, fn: 'CC de But', s: 'Le héros s’entraîne [[afin de devenir Super Saiyan 6]].', hint: '« afin de » = objectif visé !', exp: 'Introduit par « afin de » → indique l’objectif voulu → <strong>CC de But</strong>.' },
    { tier: 1, fn: 'CC de But', s: 'Il construit un mur [[pour protéger son village]].', hint: 'DANS QUEL BUT construit-il ce mur ?', exp: 'Exprime l’intention / l’objectif de l’action → <strong>CC de But</strong>.' },
    { tier: 2, fn: 'CC de But', s: 'Il parle doucement [[de peur de réveiller le dragon]].', hint: '« de peur de » = objectif à ÉVITER ! (Piège classique : c’est bien un BUT !)', exp: 'Piège de contrôle ! « de peur de » exprime un but qu’on veut éviter → <strong>CC de But</strong> (et pas Cause !).' },
    { tier: 3, fn: 'CC de But', s: 'Le maître explique la règle [[pour que tu la comprennes]].', hint: '« pour que » + subjonctif = objectif voulu !', exp: 'Introduit par « pour que » → exprime l’intention recherchée → <strong>CC de But</strong>.' },
    { tier: 3, fn: 'CC de But', s: 'Elle cache son trésor [[dans l’intention de le garder secret]].', hint: '« dans l’intention de » = objectif !', exp: 'Exprime clairement l’objectif visé → <strong>CC de But</strong>.' }
  ];

  // ==================== BRIEFINGS PÉDAGOGIQUES AVANT CHAQUE PALIER ====================
  function getBriefing(world, level) {
    if (world === 'fr_objets') {
      if (level <= 3) {
        return {
          title: `🥷 Briefing Palier ${level} : COD, COI & Attribut du sujet`,
          bullets: [
            '<strong>COD</strong> : répond à <code>QUI ?</code> ou <code>QUOI ?</code> directement après le verbe (sans préposition).',
            '<strong>COI</strong> : répond à <code>À QUI ?</code>, <code>À QUOI ?</code>, <code>DE QUI ?</code>, <code>DE QUOI ?</code> (avec une préposition <code>à</code> ou <code>de</code>).',
            '<strong>Attribut du sujet</strong> : vient toujours après un <strong>verbe d’état</strong> (<em>être, sembler, paraître, devenir, rester, demeurer, avoir l’air</em>) et qualifie le sujet !'
          ],
          tip: '💡 Astuce : si tu peux remplacer le verbe par « est », c’est presque toujours un Attribut du sujet !'
        };
      }
      if (level <= 6) {
        return {
          title: `🥷 Briefing Palier ${level} : Attention aux PRONOMS !`,
          bullets: [
            '<strong>Pronoms COD</strong> : <code>le, la, les, l’</code> devant le verbe (ex : <em>Il <u>le</u> voit</em> = il voit quoi ?).',
            '<strong>Pronoms COI</strong> : <code>lui, leur, en, y</code> (ex : <em>Il <u>lui</u> parle</em> = il parle À qui ?).',
            '<strong>Verbes d’état avancés</strong> : <em>avoir l’air, demeurer, passer pour, être nommé</em> introduisent aussi un <strong>Attribut du sujet</strong> !'
          ],
          tip: '🎯 Remplace toujours le pronom par un nom dans ta tête pour trouver la bonne question !'
        };
      }
      return {
        title: `🔥 Briefing Expert (Palier ${level}/10) : Les pièges du contrôle !`,
        bullets: [
          '<strong>Piège 1 :</strong> <code>l’</code> avec le verbe <em>être</em> (ex : <em>Fier, il <u>l’</u>est !</em>) = <strong>Attribut du sujet</strong>, pas COD !',
          '<strong>Piège 2 :</strong> <code>y</code> ou <code>en</code> peut être <strong>COI</strong> (<em>il y réfléchit</em> = à cela ; <em>il en parle</em> = de cela).',
          '<strong>Piège 3 :</strong> un infinitif ou une proposition « que... » peut être <strong>COD</strong> ou <strong>COI</strong> !'
        ],
        tip: '⚔️ Concentre-toi sur le VERBE : c’est lui qui commande la fonction !'
      };
    }

    if (world === 'fr_cc') {
      if (level <= 3) {
        return {
          title: `🏴‍☠️ Briefing Palier ${level} : Lieu, Temps, Manière & Moyen`,
          bullets: [
            'Un <strong>Complément Circonstantiel (CC)</strong> peut généralement être <strong>déplacé ou supprimé</strong>.',
            '<strong>CC de Lieu</strong> → <code>OÙ ?</code> • <strong>CC de Temps</strong> → <code>QUAND ? / COMBIEN DE TEMPS ?</code>',
            '<strong>CC de Manière</strong> → <code>COMMENT ?</code> (façon/attitude : <em>calmement, avec courage</em>) ≠ <strong>CC de Moyen</strong> → <code>AVEC QUEL OUTIL ?</code> (objet concret : <em>avec une pioche, en bateau</em>).'
          ],
          tip: '💡 Ne confonds pas Manière (attitude) et Moyen (objet/outil) !'
        };
      }
      if (level <= 6) {
        return {
          title: `🏴‍☠️ Briefing Palier ${level} : Cause, Conséquence & But`,
          bullets: [
            '<strong>CC de Cause</strong> (le POURQUOI / avant l’action) : <em>parce que, à cause de, grâce à, comme, de peur...</em>',
            '<strong>CC de Conséquence</strong> (le RÉSULTAT / après l’action) : <em>si... que, tellement... que, si bien que, au point de, trop... pour...</em>',
            '<strong>CC de But</strong> (l’OBJECTIF voulu) : <em>pour, afin de, pour que, de peur de (but à éviter !)</em>.'
          ],
          tip: '⚡ Demande-toi : est-ce la RAISON (Cause), le RÉSULTAT (Conséquence) ou l’OBJECTIF (But) ?'
        };
      }
      return {
        title: `🔥 Briefing Expert (Palier ${level}/10) : Tous les 7 CC + pièges !`,
        bullets: [
          '<strong>Piège « de peur de » :</strong> c’est un <strong>CC de But</strong> (objectif qu’on veut éviter), pas une Cause !',
          '<strong>Piège « y » :</strong> <em>j’y retourne</em> (= là-bas) → <strong>CC de Lieu</strong> !',
          '<strong>Piège « comme » en début de phrase :</strong> <em>Comme il a révisé...</em> (= Puisque) → <strong>CC de Cause</strong> !'
        ],
        tip: '🏆 Tu maîtrises les 7 CC : tu es prêt pour le contrôle de demain !'
      };
    }

    // fr_mix (Contrôle Blanc complet)
    return {
      title: `📜 Briefing Contrôle Blanc — Palier ${level} / 10`,
      bullets: [
        '<strong>Étape 1 :</strong> Le groupe peut-il être <strong>supprimé/déplacé</strong> ? → OUI = <strong>Complément Circonstantiel (CC)</strong> !',
        '<strong>Étape 2 :</strong> Si NON, regarde le verbe : <strong>verbe d’état</strong> = <strong>Attribut du sujet</strong>.',
        '<strong>Étape 3 :</strong> Sinon, <strong>sans préposition</strong> = <strong>COD</strong> • <strong>avec à/de</strong> (ou lui/leur/en/y) = <strong>COI</strong> !'
      ],
      tip: '🔥 Méthode infaillible en 3 étapes pour avoir 20/20 au contrôle demain !'
    };
  }

  // ==================== GÉNÉRATEUR DE QUESTIONS ====================
  const ALL_OBJ_FNS = ['COD', 'COI', 'Attribut du sujet'];
  const ALL_CC_FNS = [
    'CC de Lieu',
    'CC de Temps',
    'CC de Manière',
    'CC de Moyen',
    'CC de Cause',
    'CC de Conséquence',
    'CC de But'
  ];

  // Distracteurs intelligents (proches du piège réel !)
  const SMART_DISTRACTORS = {
    'COD': ['COI', 'Attribut du sujet', 'CC de Manière'],
    'COI': ['COD', 'Attribut du sujet', 'CC de Lieu'],
    'Attribut du sujet': ['COD', 'COI', 'CC de Manière'],
    'CC de Lieu': ['CC de Temps', 'COI', 'CC de Moyen'],
    'CC de Temps': ['CC de Lieu', 'CC de Cause', 'CC de Manière'],
    'CC de Manière': ['CC de Moyen', 'Attribut du sujet', 'CC de Cause'],
    'CC de Moyen': ['CC de Manière', 'COI', 'CC de Cause'],
    'CC de Cause': ['CC de Conséquence', 'CC de But', 'CC de Moyen'],
    'CC de Conséquence': ['CC de Cause', 'CC de But', 'CC de Manière'],
    'CC de But': ['CC de Cause', 'CC de Conséquence', 'COI']
  };

  function makeChoices(correctFn, poolFns) {
    const set = new Set([correctFn]);
    const smart = SMART_DISTRACTORS[correctFn] || [];
    for (const s of smart) {
      if (set.size >= 4) break;
      if (poolFns.includes(s)) set.add(s);
    }
    for (const f of shuffle(poolFns)) {
      if (set.size >= 4) break;
      set.add(f);
    }
    return shuffle([...set]);
  }

  function buildQuestion(item, world, level, poolFns) {
    const isObj = ALL_OBJ_FNS.includes(item.fn);
    return {
      topic: world === 'fr_cc' ? 'fr_cc' : isObj ? 'fr_objets' : 'fr_cc',
      category: `${isObj ? '🥷' : '🏴‍☠️'} Français • Palier ${level}/10`,
      story: world === 'fr_mix'
        ? '📜 Question type Contrôle de 4ème ! Analyse bien le groupe surligné.'
        : isObj
        ? '🥷 Concentre ton énergie : identifie la fonction reliée au verbe !'
        : '🏴‍☠️ Cap sur le contrôle ! Quelle circonstance exprime le groupe surligné ?',
      prompt: 'Quelle est la fonction du groupe de mots surligné ?',
      visualHtml: renderSentence(item.s),
      hint: item.hint,
      answer: item.fn,
      choices: makeChoices(item.fn, poolFns),
      forceQcm: true,
      explain: item.exp
    };
  }

  function generateQuest(world, level = 1, count = 8) {
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));
    const maxTier = lvl <= 3 ? 1 : lvl <= 6 ? 2 : 3;

    let source;
    let poolFns;

    if (world === 'fr_objets') {
      source = OBJ_ITEMS.filter((it) => it.tier <= maxTier);
      poolFns = ['COD', 'COI', 'Attribut du sujet', 'CC de Lieu'];
    } else if (world === 'fr_cc') {
      if (lvl <= 3) {
        // Paliers 1-3 : focus Lieu, Temps, Manière, Moyen pour bien les ancrer
        const basicCC = ['CC de Lieu', 'CC de Temps', 'CC de Manière', 'CC de Moyen'];
        source = CC_ITEMS.filter((it) => it.tier <= 2 && basicCC.includes(it.fn));
        poolFns = basicCC;
      } else if (lvl <= 6) {
        // Paliers 4-6 : gros focus sur Cause, Conséquence, But (+ révision des 4 premiers)
        const advCC = ['CC de Cause', 'CC de Conséquence', 'CC de But'];
        const advItems = CC_ITEMS.filter((it) => advCC.includes(it.fn));
        const otherItems = CC_ITEMS.filter((it) => it.tier <= 2 && !advCC.includes(it.fn));
        source = [...advItems, ...advItems, ...otherItems]; // 2x plus de Cause/Conséquence/But
        poolFns = ALL_CC_FNS;
      } else {
        // Paliers 7-10 : les 7 CC + tous les pièges !
        source = CC_ITEMS;
        poolFns = ALL_CC_FNS;
      }
    } else {
      // fr_mix : Contrôle Blanc complet (COD, COI, Attribut + 7 CC mélangés !)
      const objFiltered = OBJ_ITEMS.filter((it) => it.tier <= maxTier);
      const ccFiltered = CC_ITEMS.filter((it) => it.tier <= maxTier);
      source = [...objFiltered, ...ccFiltered];
      poolFns = [...ALL_OBJ_FNS, ...ALL_CC_FNS];
    }

    // Tirer `count` phrases uniques (sans doublon dans une même quête)
    const uniquePool = [];
    const seen = new Set();
    for (const it of shuffle(source)) {
      if (!seen.has(it.s)) {
        seen.add(it.s);
        uniquePool.push(it);
      }
    }

    const picked = uniquePool.slice(0, count);
    while (picked.length < count) {
      picked.push(pick(uniquePool));
    }

    return picked.map((it) => buildQuestion(it, world, lvl, poolFns));
  }

  return { generateQuest, getBriefing };
})();
