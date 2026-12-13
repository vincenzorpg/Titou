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

  // ==================== BANQUE FIGURES DE STYLE (4ÈME • STAR WARS & MANGAS) ====================
  const STYLE_ITEMS = [
    // --- COMPARAISON (avec outil de comparaison : comme, tel, aussi...que, pareil à, ressembler à) ---
    { tier: 1, fn: 'Comparaison', s: 'Dark Vador respire [[comme un aspirateur bouché]] en fin de vie.', hint: 'Repère le mot-outil « comme » qui relie deux éléments !', exp: 'Présence de l’outil de comparaison <strong>« comme »</strong> → c’est une <strong>Comparaison</strong> !' },
    { tier: 1, fn: 'Comparaison', s: 'Saitama est [[aussi chauve qu’une boule de billard]] fraîchement polie.', hint: 'Regarde « aussi ... que » : c’est un outil de comparaison !', exp: 'On compare Saitama à une boule de billard avec l’outil <strong>« aussi ... que »</strong> → <strong>Comparaison</strong>.' },
    { tier: 1, fn: 'Comparaison', s: 'Tel un ninja invisible, Zoro disparaît dès qu’il faut lire une carte.', hint: 'Le mot « Tel » sert à comparer deux choses !', exp: 'L’outil <strong>« Tel »</strong> introduit une <strong>Comparaison</strong>.' },
    { tier: 2, fn: 'Comparaison', s: 'Le rire de Luffy ressemble à celui d’une mouette qui a trouvé des frites.', hint: '« ressemble à » est un verbe outil de comparaison !', exp: 'Le verbe <strong>« ressemble à »</strong> est un outil de comparaison → <strong>Comparaison</strong>.' },

    // --- MÉTAPHORE (comparaison SANS outil de comparaison !) ---
    { tier: 1, fn: 'Métaphore', s: 'L’estomac de Luffy est [[un trou noir sans fond]].', hint: 'On compare son estomac à un trou noir, mais y a-t-il « comme » ? NON !', exp: 'Comparaison directe <strong>sans mot-outil</strong> (pas de « comme ») → <strong>Métaphore</strong> !' },
    { tier: 1, fn: 'Métaphore', s: 'Maître Yoda est [[un petit haricot vert]] rempli de sagesse.', hint: 'Est-ce qu’il y a un outil de comparaison (comme/tel) ? Non, c’est direct !', exp: 'On identifie directement Yoda à un haricot vert, sans outil → <strong>Métaphore</strong>.' },
    { tier: 1, fn: 'Métaphore', s: 'La tête de Saitama est [[un phare]] qui éblouit les monstres la nuit.', hint: 'Image directe sans « comme » ni « tel » !', exp: 'Comparaison directe sans outil de comparaison → <strong>Métaphore</strong>.' },
    { tier: 2, fn: 'Métaphore', s: 'Sous le casque de Dark Vador couve [[un volcan de colère]].', hint: 'La colère est directement transformée en volcan, sans « comme » !', exp: 'Image sans outil de comparaison → <strong>Métaphore</strong>.' },

    // --- PERSONNIFICATION (caractère humain donné à un objet / animal / élément) ---
    { tier: 1, fn: 'Personnification', s: '[[Le sabre laser de Luke ronronnait de plaisir]] avant le duel.', hint: 'Un sabre laser est un objet : peut-il vraiment ressentir du plaisir ?', exp: 'On donne un comportement vivant/humain à un objet (le sabre) → <strong>Personnification</strong> !' },
    { tier: 1, fn: 'Personnification', s: '[[La pioche en diamant de Steve suppliait]] pour qu’on la laisse dormir.', hint: 'Une pioche peut-elle supplier comme un humain ?', exp: 'On fait parler/supplier un objet inanimé → <strong>Personnification</strong>.' },
    { tier: 1, fn: 'Personnification', s: '[[Le Faucon Millenium toussait et râlait]] à chaque décollage.', hint: 'Un vaisseau spatial qui râle comme un humain !', exp: 'On attribue des attitudes humaines au vaisseau → <strong>Personnification</strong>.' },
    { tier: 2, fn: 'Personnification', s: '[[La Pokéball refusait obstinément]] de rester fermée face à Mewtwo.', hint: 'Un objet peut-il « refuser obstinément » comme une personne ?', exp: 'Comportement volontaire humain prêté à un objet → <strong>Personnification</strong>.' },

    // --- HYPERBOLE (exagération énorme !) ---
    { tier: 1, fn: 'Hyperbole', s: 'Luffy a englouti [[dix milliards de tonnes de viande]] avant le dessert.', hint: 'Dix milliards de tonnes ?! C’est une énorme exagération !', exp: 'Exagération volontairement impossible pour faire rire ou impressionner → <strong>Hyperbole</strong> !' },
    { tier: 1, fn: 'Hyperbole', s: 'En ratant les promos du supermarché, Saitama a [[pleuré des océans entiers]].', hint: 'Pleurer des océans entiers : on exagère à fond !', exp: 'Exagération démesurée → <strong>Hyperbole</strong>.' },
    { tier: 1, fn: 'Hyperbole', s: 'Jar Jar Binks a [[fait trembler l’univers entier]] en trébuchant sur un caillou.', hint: 'Tout l’univers qui tremble pour un caillou = grosse exagération !', exp: 'Exagération extrême → <strong>Hyperbole</strong>.' },
    { tier: 2, fn: 'Hyperbole', s: 'Titou a [[attendu mille ans]] que son contrôle de français soit corrigé.', hint: 'Mille ans pour une copie = exagération !', exp: 'Exagération forte de la durée → <strong>Hyperbole</strong>.' },

    // --- ÉNUMÉRATION (liste d'éléments à la suite) ---
    { tier: 2, fn: 'Énumération', s: 'Dans son sac, Titou a mis [[des Pokéballs, un sabre laser, une pioche, trois mangas et un sandwich écrasé]].', hint: 'On fait une liste d’objets à la suite, sans montée d’intensité !', exp: 'Liste de plusieurs éléments juxtaposés → <strong>Énumération</strong>.' },
    { tier: 2, fn: 'Énumération', s: 'Sur l’Étoile de la Mort, on croise [[des droïdes, des Stormtroopers, des officiers et des souris-robots]].', hint: 'C’est une simple liste de personnages !', exp: 'Suite de termes listés sans progression d’intensité → <strong>Énumération</strong>.' },

    // --- GRADATION (liste qui MONTE ou DESCEND en intensité !) ---
    { tier: 2, fn: 'Gradation', s: 'Sangoku [[s’énerve, crie, rugit et pulvérise la planète]] !', hint: 'Regarde l’intensité : ça monte de plus en plus fort !', exp: 'Les termes s’enchaînent du moins fort au plus fort (intensité croissante) → <strong>Gradation</strong> !' },
    { tier: 2, fn: 'Gradation', s: 'Chewbacca [[murmure, grogne, hurle et fait exploser les vitres]] du vaisseau !', hint: 'Du murmure jusqu’à l’explosion : l’intensité augmente à chaque mot !', exp: 'Suite de termes de plus en plus intenses → <strong>Gradation</strong> (et pas simple énumération).' },
    { tier: 3, fn: 'Gradation', s: 'Face à Saitama, le monstre [[hésite, recule, panique et s’évanouit]].', hint: 'La peur grandit étape par étape !', exp: 'Progression croissante de la peur → <strong>Gradation</strong>.' },

    // --- ANAPHORE (répétition au DÉBUT de plusieurs phrases ou membres de phrase) ---
    { tier: 2, fn: 'Anaphore', s: '[[Un coup]] pour le monstre. [[Un coup]] pour le boss. [[Un coup]] pour rentrer faire les courses.', hint: 'Regarde les mots répétés au tout DÉBUT de chaque phrase !', exp: 'Répétition du même groupe (« Un coup ») en <strong>début</strong> de phrases → <strong>Anaphore</strong> !' },
    { tier: 2, fn: 'Anaphore', s: '[[Que la Force]] guide ton sabre, [[que la Force]] éclaire ta copie, [[que la Force]] t’évite le hors-sujet !', hint: 'Même formule répétée au début de chaque morceau !', exp: 'Répétition en tête de propositions (« Que la Force ») → <strong>Anaphore</strong>.' },
    { tier: 3, fn: 'Anaphore', s: '[[Je veux]] devenir Hokage, [[je veux]] protéger le village, [[je veux]] manger des ramens !', hint: '« Je veux » revient au début de chaque partie !', exp: 'Répétition du même début de phrase → <strong>Anaphore</strong>.' },

    // --- ANTITHÈSE (deux idées contraires dans la même phrase, SÉPARÉES) ---
    { tier: 2, fn: 'Antithèse', s: 'Maître Yoda est [[minuscule]] par la taille, mais [[gigantesque]] par la puissance.', hint: 'Deux mots contraires (minuscule / gigantesque) séparés dans la phrase !', exp: 'Opposition de deux termes contraires <strong>séparés</strong> dans la phrase → <strong>Antithèse</strong> (attention : s’ils étaient collés, ce serait un oxymore !).' },
    { tier: 2, fn: 'Antithèse', s: 'Dark Vador choisit [[l’obscurité]] tandis que Luke combat pour [[la lumière]].', hint: 'Obscurité vs Lumière : deux contraires opposés dans la phrase.', exp: 'Deux notions opposées mises en contraste dans la même phrase → <strong>Antithèse</strong>.' },
    { tier: 3, fn: 'Antithèse', s: 'Saitama a un visage [[ennuyé]] au milieu d’un combat [[explosif]].', hint: 'Deux idées contraires placées dans deux morceaux différents de la phrase.', exp: 'Opposition entre « ennuyé » et « explosif » séparés dans la phrase → <strong>Antithèse</strong>.' },

    // --- OXYMORE (deux mots contraires COLLÉS côte à côte !) ---
    { tier: 2, fn: 'Oxymore', s: 'Un [[silence assourdissant]] régna quand Saitama rata les soldes.', hint: '« silence » + « assourdissant » : deux contraires COLLÉS l’un à l’autre !', exp: 'Deux mots de sens contraires <strong>collés côte à côte</strong> → <strong>Oxymore</strong> !' },
    { tier: 2, fn: 'Oxymore', s: 'Guts admire la [[douce brutalité]] de son énorme épée Dragon Slayer.', hint: '« douce » et « brutalité » sont juste à côté !', exp: 'Alliance de deux contraires directement collés → <strong>Oxymore</strong>.' },
    { tier: 3, fn: 'Oxymore', s: 'Dark Vador dégage une [[obscure clarté]] dans le couloir du vaisseau.', hint: '« obscure » + « clarté » collés ensemble !', exp: 'Deux termes opposés juxtaposés (collés) → <strong>Oxymore</strong> (et pas antithèse).' },

    // --- PÉRIPHRASE (remplacer un mot simple par une expression qui le décrit) ---
    { tier: 3, fn: 'Périphrase', s: '[[Le seigneur noir au casque qui respire fort]] entra dans la salle.', hint: 'On remplace « Dark Vador » par une longue expression qui le décrit !', exp: 'On désigne Dark Vador par une expression descriptive sans dire son nom → <strong>Périphrase</strong> !' },
    { tier: 3, fn: 'Périphrase', s: '[[Le héros chauve à la cape blanche]] a encore sauvé la ville en pyjama.', hint: 'Qui est « le héros chauve à la cape blanche » ? Saitama !', exp: 'Remplacer un nom simple (Saitama) par une expression qui le définit → <strong>Périphrase</strong>.' },
    { tier: 3, fn: 'Périphrase', s: '[[La petite créature jaune électrique]] refusa d’entrer dans sa Pokéball.', hint: 'On décrit Pikachu sans prononcer son nom !', exp: 'Remplacer « Pikachu » par un groupe descriptif → <strong>Périphrase</strong>.' },

    // --- LITOTE (dire MOINS pour faire entendre PLUS ! Souvent avec "ne ... pas") ---
    { tier: 3, fn: 'Litote', s: 'En Super Saiyan 6, Sangoku [[n’est pas franchement faible]]…', hint: 'Dire « il n’est pas faible » pour faire comprendre qu’il est HYPER fort !', exp: 'Dire <strong>moins</strong> (« pas faible ») pour suggérer <strong>beaucoup plus</strong> (surpuissant) → <strong>Litote</strong> !' },
    { tier: 3, fn: 'Litote', s: 'Après avoir mangé 50 sushis, Ronflex [[n’a pas vraiment faim]].', hint: 'On minimise (« pas vraiment faim ») alors qu’il est explosé de nourriture !', exp: 'Formule atténuée pour suggérer une réalité beaucoup plus forte → <strong>Litote</strong>.' },

    // --- EUPHÉMISME (adoucir une réalité brutale, violente ou triste) ---
    { tier: 3, fn: 'Euphémisme', s: 'L’Étoile de la Mort a subi [[un léger incident technique]]… (elle vient d’exploser !)', hint: 'On adoucit une catastrophe énorme pour la rendre moins choquante !', exp: 'Adoucir une réalité brutale (l’explosion) avec des mots gentils → <strong>Euphémisme</strong> !' },
    { tier: 3, fn: 'Euphémisme', s: 'Après le Serious Punch de Saitama, le monstre [[nous a quittés]].', hint: '« nous a quittés » adoucit le fait qu’il a été pulvérisé !', exp: 'Formule adoucie pour éviter de dire « est mort / a été détruit » → <strong>Euphémisme</strong>.' }
  ];

  // ==================== BRIEFINGS PÉDAGOGIQUES AVANT CHAQUE PALIER ====================
  function getBriefing(world, level) {
    if (world === 'fr_styles') {
      if (level <= 3) {
        return {
          title: `🌌 Briefing Palier ${level}/10 : Les 4 Figures de Style indispensables`,
          bullets: [
            '<strong>Comparaison</strong> : rapproche 2 éléments <strong>AVEC un outil</strong> (<code>comme, tel, aussi...que, ressembler à</code>). Ex : <em>Vador respire <u>comme</u> un aspirateur.</em>',
            '<strong>Métaphore</strong> : rapproche 2 éléments <strong>SANS outil</strong> ! Ex : <em>Yoda est un petit haricot vert.</em>',
            '<strong>Personnification</strong> : donne une attitude humaine à un objet/animal (<em>Le sabre ronronnait de plaisir</em>).',
            '<strong>Hyperbole</strong> : exagération géante (<em>dix milliards de tonnes de viande</em>) !'
          ],
          tip: '💡 Astuce Jedi : cherche d’abord « comme / tel / pareil à » → s’il est là = Comparaison, sinon = Métaphore !'
        };
      }
      if (level <= 6) {
        return {
          title: `🌌 Briefing Palier ${level}/10 : Insistance & Oppositions`,
          bullets: [
            '<strong>Énumération</strong> (simple liste) ≠ <strong>Gradation</strong> (liste qui <strong>monte ou descend</strong> en intensité : <em>murmure, grogne, hurle, explose !</em>).',
            '<strong>Anaphore</strong> : répétition du même mot au <strong>DÉBUT</strong> de plusieurs phrases (<em>Un coup... Un coup... Un coup...</em>).',
            '<strong>Antithèse</strong> (2 contraires <strong>séparés</strong> : <em>minuscule... mais gigantesque</em>) ≠ <strong>Oxymore</strong> (2 contraires <strong>COLLÉS</strong> : <em>silence assourdissant</em>) !'
          ],
          tip: '⚡ Piège du contrôle : contraires COLLÉS = Oxymore • contraires SÉPARÉS = Antithèse !'
        };
      }
      return {
        title: `🔥 Briefing Maître Jedi (Palier ${level}/10) : Les 12 Figures + Pièges !`,
        bullets: [
          '<strong>Périphrase</strong> : remplacer un nom par une description (<em>le seigneur noir au casque qui respire fort</em> = Dark Vador).',
          '<strong>Litote</strong> : dire <strong>moins</strong> pour faire entendre <strong>plus</strong> (<em>Sangoku n’est pas faible</em> = il est surpuissant !).',
          '<strong>Euphémisme</strong> : <strong>adoucir</strong> une réalité brutale/triste (<em>un léger incident technique</em> = explosion totale !).'
        ],
        tip: '🏆 Avec ces 12 figures en poche, tu vas pulvériser le contrôle de français !'
      };
    }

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
    'CC de But': ['CC de Cause', 'CC de Conséquence', 'COI'],
    'Comparaison': ['Métaphore', 'Hyperbole', 'Personnification'],
    'Métaphore': ['Comparaison', 'Personnification', 'Périphrase'],
    'Personnification': ['Métaphore', 'Hyperbole', 'Comparaison'],
    'Hyperbole': ['Gradation', 'Métaphore', 'Litote'],
    'Énumération': ['Gradation', 'Anaphore', 'Hyperbole'],
    'Gradation': ['Énumération', 'Hyperbole', 'Anaphore'],
    'Anaphore': ['Énumération', 'Gradation', 'Antithèse'],
    'Antithèse': ['Oxymore', 'Comparaison', 'Anaphore'],
    'Oxymore': ['Antithèse', 'Métaphore', 'Hyperbole'],
    'Périphrase': ['Métaphore', 'Euphémisme', 'Personnification'],
    'Litote': ['Euphémisme', 'Hyperbole', 'Antithèse'],
    'Euphémisme': ['Litote', 'Périphrase', 'Oxymore']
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
    if (world === 'fr_styles') {
      return {
        topic: 'fr_styles',
        category: `🌌 Figures de style • Palier ${level}/10`,
        story: '🌌 Que la Force de la grammaire soit avec toi ! Reconnais cette figure de style :',
        prompt: 'Quelle figure de style est utilisée dans cette phrase ?',
        visualHtml: renderSentence(item.s),
        hint: item.hint,
        answer: item.fn,
        choices: makeChoices(item.fn, poolFns),
        forceQcm: true,
        explain: item.exp
      };
    }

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

    if (world === 'fr_styles') {
      const t1Fns = ['Comparaison', 'Métaphore', 'Personnification', 'Hyperbole'];
      const t2Fns = [...t1Fns, 'Énumération', 'Gradation', 'Anaphore', 'Antithèse', 'Oxymore'];
      const t3Fns = [...t2Fns, 'Périphrase', 'Litote', 'Euphémisme'];
      if (lvl <= 3) {
        source = STYLE_ITEMS.filter((it) => t1Fns.includes(it.fn));
        poolFns = t1Fns;
      } else if (lvl <= 6) {
        const midFns = ['Énumération', 'Gradation', 'Anaphore', 'Antithèse', 'Oxymore'];
        const midItems = STYLE_ITEMS.filter((it) => midFns.includes(it.fn));
        const baseItems = STYLE_ITEMS.filter((it) => t1Fns.includes(it.fn));
        source = [...midItems, ...midItems, ...baseItems];
        poolFns = t2Fns;
      } else {
        source = STYLE_ITEMS;
        poolFns = t3Fns;
      }
    } else if (world === 'fr_objets') {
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
