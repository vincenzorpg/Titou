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

  // ==================== BANQUE DES 18 FIGURES DE STYLE (STAR WARS & MANGAS) ====================
  const STYLE_ITEMS = [
    // 1. COMPARAISON (avec outil)
    { fn: 'Comparaison', s: 'Dark Vador respire [[comme un aspirateur bouché]] en fin de vie.', hint: 'Repère le mot-outil « comme » qui relie deux éléments !', exp: 'Présence de l’outil de comparaison <strong>« comme »</strong> → <strong>Comparaison</strong> !' },
    { fn: 'Comparaison', s: 'Saitama est [[aussi chauve qu’une boule de billard]] fraîchement polie.', hint: 'Regarde « aussi ... que » : c’est un outil de comparaison !', exp: 'Outil <strong>« aussi ... que »</strong> → <strong>Comparaison</strong>.' },
    { fn: 'Comparaison', s: '[[Tel un ninja invisible]], Zoro disparaît dès qu’il faut lire une carte.', hint: 'Le mot « Tel » est un outil de comparaison !', exp: 'L’outil <strong>« Tel »</strong> introduit une <strong>Comparaison</strong>.' },

    // 2. MÉTAPHORE (sans outil)
    { fn: 'Métaphore', s: 'L’estomac de Luffy est [[un trou noir sans fond]].', hint: 'On compare son estomac à un trou noir, mais y a-t-il « comme » ? NON !', exp: 'Comparaison directe <strong>sans mot-outil</strong> → <strong>Métaphore</strong> !' },
    { fn: 'Métaphore', s: 'Maître Yoda est [[un petit haricot vert]] rempli de sagesse.', hint: 'Image directe sans « comme » ni « tel » !', exp: 'Identification directe sans outil de comparaison → <strong>Métaphore</strong>.' },
    { fn: 'Métaphore', s: 'Sous le casque de Dark Vador couve [[un volcan de colère]].', hint: 'La colère devient directement un volcan, sans mot-outil.', exp: 'Comparaison sans outil → <strong>Métaphore</strong>.' },

    // 3. PERSONNIFICATION (caractère humain donné à un objet/animal)
    { fn: 'Personnification', s: '[[Le sabre laser de Luke ronronnait de plaisir]] avant le duel.', hint: 'Un sabre laser est un objet : peut-il ressentir du plaisir ?', exp: 'On donne un sentiment humain à un objet → <strong>Personnification</strong> !' },
    { fn: 'Personnification', s: '[[La pioche en diamant de Steve suppliait]] pour qu’on la laisse dormir.', hint: 'Une pioche qui supplie comme une personne !', exp: 'Comportement humain attribué à un objet inanimé → <strong>Personnification</strong>.' },
    { fn: 'Personnification', s: '[[Le Faucon Millenium toussait et râlait]] à chaque décollage.', hint: 'Un vaisseau qui râle comme un humain !', exp: 'Attitudes humaines prêtées à un vaisseau → <strong>Personnification</strong>.' },

    // 4. ALLÉGORIE (représenter une idée abstraite sous les traits d'un personnage concret)
    { fn: 'Allégorie', s: '[[La Peur elle-même, vêtue de son manteau gris, s’enfuit en courant]] devant Saitama !', hint: 'La « Peur » est une IDÉE ABSTRAITE (avec majuscule) transformée en personnage concret !', exp: 'Une <strong>idée abstraite</strong> (la Peur) représentée comme un personnage concret → <strong>Allégorie</strong> !' },
    { fn: 'Allégorie', s: '[[La Victoire, couronnée d’or, tendit la main]] à Sangoku sur le ring.', hint: 'La « Victoire » (idée abstraite) apparaît comme une déesse couronnée !', exp: 'Représentation concrète d’une <strong>idée abstraite</strong> (la Victoire) → <strong>Allégorie</strong>.' },
    { fn: 'Allégorie', s: 'Sur l’Étoile de la Mort, [[la Justice aux yeux bandés tient sa balance]] face à l’Empire.', hint: 'La « Justice » (idée abstraite) représentée avec sa balance et son bandeau !', exp: 'Image concrète et symbolique d’une <strong>idée abstraite</strong> → <strong>Allégorie</strong>.' },

    // 5. PÉRIPHRASE (remplacer un mot par une expression qui le décrit)
    { fn: 'Périphrase', s: '[[Le seigneur noir au casque qui respire fort]] entra dans la salle.', hint: 'On remplace « Dark Vador » par une expression qui le décrit !', exp: 'Remplacer un nom simple (Dark Vador) par une expression descriptive → <strong>Périphrase</strong> !' },
    { fn: 'Périphrase', s: '[[Le héros chauve à la cape blanche]] a encore sauvé la ville en pyjama.', hint: 'On décrit Saitama sans prononcer son nom !', exp: 'Expression qui remplace un mot simple (Saitama) → <strong>Périphrase</strong>.' },
    { fn: 'Périphrase', s: '[[La petite créature jaune électrique]] refusa d’entrer dans sa Pokéball.', hint: 'Qui est décrit sans dire son nom ? Pikachu !', exp: 'Désignation par une formule descriptive → <strong>Périphrase</strong>.' },

    // 6. MÉTONYMIE (remplacer un mot par un autre qui lui est logiquement lié)
    { fn: 'Métonymie', s: 'Luffy a bu [[trois tonneaux entiers]] avant le combat !', hint: 'Il ne mange pas le bois du tonneau, mais ce qu’il y a DEDANS (contenant pour le contenu) !', exp: 'On désigne le contenu par le contenant (« trois tonneaux ») → <strong>Métonymie</strong> !' },
    { fn: 'Métonymie', s: '[[Tout Konoha]] a applaudi la victoire de Naruto.', hint: 'Ce ne sont pas les murs du village qui applaudissent, mais ses HABITANTS (lieu pour les habitants) !', exp: 'Le lieu (« Konoha ») remplace ses habitants → <strong>Métonymie</strong>.' },
    { fn: 'Métonymie', s: '[[Un sabre laser rouge]] entra dans le couloir en respirant bruyamment.', hint: 'On désigne le combattant (Dark Vador) par son arme !', exp: 'L’objet (« un sabre laser ») désigne la personne qui le porte → <strong>Métonymie</strong>.' },

    // 7. HYPERBOLE (énorme exagération)
    { fn: 'Hyperbole', s: 'Luffy a englouti [[dix milliards de tonnes de viande]] avant le dessert.', hint: 'Dix milliards de tonnes = énorme exagération !', exp: 'Exagération volontairement impossible → <strong>Hyperbole</strong> !' },
    { fn: 'Hyperbole', s: 'En ratant les promos, Saitama a [[pleuré des océans entiers]].', hint: 'Pleurer des océans = exagération géante !', exp: 'Exagération démesurée → <strong>Hyperbole</strong>.' },
    { fn: 'Hyperbole', s: 'Jar Jar Binks a [[fait exploser l’univers entier]] en trébuchant sur un caillou.', hint: 'L’univers entier pour un caillou = grosse exagération !', exp: 'Exagération extrême → <strong>Hyperbole</strong>.' },

    // 8. GRADATION (liste qui monte ou descend en intensité)
    { fn: 'Gradation', s: 'Sangoku [[s’énerve, crie, rugit et pulvérise la planète]] !', hint: 'L’intensité monte de plus en plus fort à chaque verbe !', exp: 'Termes rangés par <strong>intensité croissante</strong> → <strong>Gradation</strong> !' },
    { fn: 'Gradation', s: 'Chewbacca [[murmure, grogne, hurle et fait exploser les vitres]] du vaisseau !', hint: 'Du murmure à l’explosion : ça monte étape par étape !', exp: 'Suite d’éléments de plus en plus forts → <strong>Gradation</strong>.' },
    { fn: 'Gradation', s: 'Face à Saitama, le monstre [[hésite, recule, panique et s’évanouit]].', hint: 'La peur augmente crescendo !', exp: 'Progression croissante de la peur → <strong>Gradation</strong>.' },

    // 9. ACCUMULATION (longue liste / empilement d'éléments sans ordre d'intensité)
    { fn: 'Accumulation', s: 'Dans son sac, Titou a entassé [[des Pokéballs, un sabre laser, une pioche, trois mangas, des dés et un sandwich]].', hint: 'On empile une longue liste d’objets à la suite (sans montée d’intensité) !', exp: 'Empilement / longue liste d’éléments à la suite → <strong>Accumulation</strong> !' },
    { fn: 'Accumulation', s: 'Sur l’Étoile de la Mort, on croise [[des droïdes, des Stormtroopers, des officiers, des techniciens et des souris-robots]].', hint: 'On accumule une série de personnages en liste !', exp: 'Suite abondante d’éléments de même nature → <strong>Accumulation</strong>.' },

    // 10. EUPHÉMISME (adoucir une réalité brutale ou triste)
    { fn: 'Euphémisme', s: 'L’Étoile de la Mort a subi [[un léger incident technique]]… (elle vient d’exploser !)', hint: 'On adoucit une catastrophe énorme avec des mots très gentils !', exp: 'Adoucir une réalité brutale (l’explosion) → <strong>Euphémisme</strong> !' },
    { fn: 'Euphémisme', s: 'Après le Serious Punch de Saitama, le monstre [[nous a quittés]].', hint: '« nous a quittés » adoucit le mot « est mort / détruit » !', exp: 'Formule adoucie pour éviter un terme brutal → <strong>Euphémisme</strong>.' },

    // 11. LITOTE (dire MOINS pour faire entendre PLUS)
    { fn: 'Litote', s: 'En Super Saiyan 6, Sangoku [[n’est pas franchement faible]]…', hint: 'On dit « pas faible » pour faire entendre qu’il est SURPUISSANT !', exp: 'Dire <strong>moins</strong> pour suggérer <strong>beaucoup plus</strong> → <strong>Litote</strong> !' },
    { fn: 'Litote', s: 'Après 50 bols de ramens, Naruto [[n’a pas vraiment faim]].', hint: 'On minimise (« pas vraiment faim ») alors qu’il est plein à craquer !', exp: 'Expression atténuée pour suggérer bien plus → <strong>Litote</strong>.' },

    // 12. ANTITHÈSE (2 idées contraires SÉPARÉES dans la phrase)
    { fn: 'Antithèse', s: 'Maître Yoda est [[minuscule]] par la taille, mais [[gigantesque]] par la puissance.', hint: 'Deux contraires (minuscule / gigantesque) SÉPARÉS dans la phrase !', exp: 'Opposition de deux contraires <strong>séparés</strong> → <strong>Antithèse</strong> !' },
    { fn: 'Antithèse', s: 'Dark Vador choisit [[l’obscurité]] tandis que Luke combat pour [[la lumière]].', hint: 'Obscurité vs Lumière : deux notions opposées séparées dans la phrase.', exp: 'Contraste entre deux termes opposés séparés → <strong>Antithèse</strong>.' },

    // 13. OXYMORE (2 mots contraires COLLÉS côte à côte)
    { fn: 'Oxymore', s: 'Un [[silence assourdissant]] régna quand Saitama rata les soldes.', hint: '« silence » + « assourdissant » : deux contraires COLLÉS l’un à l’autre !', exp: 'Deux mots contraires <strong>collés côte à côte</strong> → <strong>Oxymore</strong> !' },
    { fn: 'Oxymore', s: 'Guts admire la [[douce brutalité]] de son épée Dragon Slayer.', hint: '« douce » et « brutalité » se touchent directement !', exp: 'Alliance de deux contraires collés → <strong>Oxymore</strong>.' },

    // 14. ANAPHORE (répétition au DÉBUT de plusieurs phrases/propositions)
    { fn: 'Anaphore', s: '[[Un coup]] pour le monstre. [[Un coup]] pour le boss. [[Un coup]] pour rentrer faire les courses.', hint: 'Regarde les mots répétés au tout DÉBUT de chaque phrase !', exp: 'Répétition du même groupe en <strong>début</strong> de phrases → <strong>Anaphore</strong> !' },
    { fn: 'Anaphore', s: '[[Que la Force]] guide ton sabre, [[que la Force]] éclaire ta copie, [[que la Force]] t’évite le hors-sujet !', hint: 'Même formule répétée au début de chaque partie !', exp: 'Répétition en tête de propositions → <strong>Anaphore</strong>.' },

    // 15. PARALLÉLISME (même construction grammaticale répétée dans deux morceaux)
    { fn: 'Parallélisme', s: '[[Dark Vador maîtrise la colère, Luke maîtrise l’espoir.]]', hint: 'Regarde la construction identique : Sujet + « maîtrise » + Nom / Sujet + « maîtrise » + Nom !', exp: 'Deux morceaux bâtis sur la <strong>même structure grammaticale</strong> (A-B / A’-B’) → <strong>Parallélisme</strong> !' },
    { fn: 'Parallélisme', s: '[[Saitama donne un coup, le monstre fait un vol plané.]]', hint: 'Même rythme et même construction symétrique dans les deux moitiés (Sujet + Verbe + COD) !', exp: 'Reprise de la même structure syntaxique → <strong>Parallélisme</strong>.' },

    // 16. CHIASME (structure croisée en miroir A-B / B-A)
    { fn: 'Chiasme', s: '[[Il faut manger pour combattre, et non combattre pour manger]], Luffy !', hint: 'Regarde l’ordre croisé en miroir : « manger → combattre » puis « combattre → manger » (A-B / B-A) !', exp: 'Construction croisée en miroir <strong>A-B / B-A</strong> → <strong>Chiasme</strong> !' },
    { fn: 'Chiasme', s: '[[Un sabre bleu pour le Jedi, pour le Sith un sabre rouge !]]', hint: 'Ordre inversé en miroir : « Sabre → Jedi » puis « Sith → Sabre » (A-B / B-A) !', exp: 'Structure symétrique croisée (en X : A-B / B-A) → <strong>Chiasme</strong>.' },

    // 17. ANTIPHRASE (dire le CONTRAIRE de ce qu'on pense — ironie !)
    { fn: 'Antiphrase', s: '[[Bravo Jar Jar Binks, quel immense génie tactique]] d’avoir cassé le vaisseau !', hint: 'On le félicite alors qu’il vient de faire une énorme bêtise : c’est de l’IRONIE !', exp: 'Dire le <strong>contraire</strong> de ce que l’on pense par ironie → <strong>Antiphrase</strong> !' },
    { fn: 'Antiphrase', s: '[[Génial, Zoro a encore pris la direction opposée, quel GPS infaillible !]]', hint: 'On dit « GPS infaillible » alors qu’il se perd tout le temps !', exp: 'Ironie qui dit l’exact inverse de la réalité → <strong>Antiphrase</strong>.' },

    // 18. PRÉTÉRITION (dire qu'on ne va PAS parler de quelque chose... tout en le disant quand même !)
    { fn: 'Prétérition', s: '[[Je ne parlerai même pas de la fois où Zoro s’est perdu]] dans un couloir tout droit…', hint: 'On annonce qu’on ne va PAS en parler… et on en parle juste après !', exp: 'Feindre de passer sous silence une chose <strong>tout en la disant</strong> → <strong>Prétérition</strong> !' },
    { fn: 'Prétérition', s: '[[Inutile de rappeler que les Stormtroopers ratent absolument tous leurs tirs !]]', hint: 'En disant « Inutile de rappeler que… », on vient justement de le rappeler !', exp: 'Prétendre ne pas vouloir dire quelque chose alors qu’on le dit → <strong>Prétérition</strong>.' }
  ];

  // ==================== BRIEFINGS PÉDAGOGIQUES CRESCENDO AVANT CHAQUE PALIER ====================
  function getBriefing(world, level) {
    if (world === 'fr_styles') {
      if (level <= 2) {
        return {
          title: `🌌 Palier ${level}/10 — Figures d’Analogie (1 à 4 / 18)`,
          bullets: [
            '<strong>Comparaison</strong> : rapproche 2 éléments <strong>AVEC un outil</strong> (<code>comme, tel, aussi...que</code>). Ex : <em>Vador respire <u>comme</u> un aspirateur.</em>',
            '<strong>Métaphore</strong> : rapproche 2 éléments <strong>SANS outil</strong>. Ex : <em>L’estomac de Luffy est un trou noir.</em>',
            '<strong>Personnification</strong> : donne une attitude humaine à un <strong>objet / animal</strong> (<em>Le sabre ronronnait de plaisir</em>).',
            '<strong>Allégorie</strong> : représente une <strong>idée abstraite</strong> (la Peur, la Victoire, la Justice) comme un personnage concret !'
          ],
          tip: '💡 Astuce : Objet humain = Personnification • Idée abstraite en personnage = Allégorie !'
        };
      }
      if (level <= 4) {
        return {
          title: `🌌 Palier ${level}/10 — Substitution : Périphrase & Métonymie (5 à 6 / 18)`,
          bullets: [
            '<strong>Périphrase</strong> : remplace un nom simple par une <strong>expression descriptive</strong> (<em>le seigneur noir au casque qui respire fort</em> = Dark Vador).',
            '<strong>Métonymie</strong> : remplace un mot par un autre mot qui lui est <strong>logiquement lié</strong> : le contenant pour le contenu (<em>boire trois tonneaux</em>), le lieu pour les habitants (<em>tout Konoha applaudit</em>), ou l’arme pour le guerrier (<em>un sabre rouge entra</em>) !',
            '<em>(+ révision des 4 premières figures : Comparaison, Métaphore, Personnification, Allégorie !)</em>'
          ],
          tip: '🎯 Périphrase = longue description • Métonymie = un mot lié (contenant, lieu, objet) !'
        };
      }
      if (level <= 6) {
        return {
          title: `🌌 Palier ${level}/10 — Amplification & Atténuation (7 à 11 / 18)`,
          bullets: [
            '<strong>Hyperbole</strong> : énorme exagération (<em>dix milliards de tonnes de viande</em>).',
            '<strong>Accumulation</strong> : longue liste d’éléments empilés ≠ <strong>Gradation</strong> : liste qui <strong>monte en intensité</strong> (<em>murmure, grogne, hurle, explose !</em>).',
            '<strong>Euphémisme</strong> : <strong>adoucir</strong> une réalité brutale (<em>un léger incident technique</em> = explosion totale).',
            '<strong>Litote</strong> : dire <strong>moins</strong> pour faire entendre <strong>plus</strong> (<em>Sangoku n’est pas faible</em> = il est surpuissant !).'
          ],
          tip: '⚡ Euphémisme = adoucir un choc • Litote = minimiser pour suggérer beaucoup plus !'
        };
      }
      if (level <= 8) {
        return {
          title: `🔥 Palier ${level}/10 — Opposition & Construction (12 à 16 / 18)`,
          bullets: [
            '<strong>Antithèse</strong> (2 contraires <strong>séparés</strong> : <em>minuscule... mais gigantesque</em>) ≠ <strong>Oxymore</strong> (2 contraires <strong>COLLÉS</strong> : <em>silence assourdissant</em>).',
            '<strong>Anaphore</strong> : répétition du même mot au <strong>DÉBUT</strong> de plusieurs phrases (<em>Un coup... Un coup...</em>).',
            '<strong>Parallélisme</strong> : même structure grammaticale répétée (<code>A-B / A’-B’</code> : <em>Vador maîtrise la colère, Luke maîtrise l’espoir</em>).',
            '<strong>Chiasme</strong> : structure croisée en <strong>miroir</strong> (<code>A-B / B-A</code> : <em>manger pour combattre, combattre pour manger</em>) !'
          ],
          tip: '🧠 Parallélisme = même ordre (AB / AB) • Chiasme = ordre croisé en miroir (AB / BA) !'
        };
      }
      return {
        title: `👑 BOSS FINAL (Palier ${level}/10) — Antiphrase, Prétérition & Les 18 Figures !`,
        bullets: [
          '<strong>Antiphrase</strong> : dire le <strong>CONTRAIRE</strong> de ce qu’on pense (ironie : <em>Bravo Jar Jar, quel génie d’avoir cassé le vaisseau !</em>).',
          '<strong>Prétérition</strong> : dire qu’on ne va <strong>PAS</strong> parler de quelque chose… tout en le disant quand même (<em>Je ne parlerai même pas de la fois où Zoro s’est perdu…</em>) !',
          '<strong>Défi ultime :</strong> toutes les <strong>18 figures de style</strong> de ton contrôle sont maintenant mélangées !'
        ],
        tip: '🏆 Si tu maîtrises les Paliers 9 et 10, tu es paré pour le 20/20 au contrôle !'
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
    'Comparaison': ['Métaphore', 'Allégorie', 'Personnification'],
    'Métaphore': ['Comparaison', 'Allégorie', 'Périphrase'],
    'Personnification': ['Allégorie', 'Métaphore', 'Comparaison'],
    'Allégorie': ['Personnification', 'Métaphore', 'Périphrase'],
    'Périphrase': ['Métonymie', 'Métaphore', 'Euphémisme'],
    'Métonymie': ['Périphrase', 'Métaphore', 'Personnification'],
    'Hyperbole': ['Gradation', 'Accumulation', 'Litote'],
    'Gradation': ['Accumulation', 'Hyperbole', 'Anaphore'],
    'Accumulation': ['Gradation', 'Anaphore', 'Hyperbole'],
    'Euphémisme': ['Litote', 'Antiphrase', 'Périphrase'],
    'Litote': ['Euphémisme', 'Antiphrase', 'Hyperbole'],
    'Antithèse': ['Oxymore', 'Chiasme', 'Parallélisme'],
    'Oxymore': ['Antithèse', 'Métaphore', 'Antiphrase'],
    'Anaphore': ['Parallélisme', 'Accumulation', 'Gradation'],
    'Parallélisme': ['Chiasme', 'Anaphore', 'Antithèse'],
    'Chiasme': ['Parallélisme', 'Antithèse', 'Oxymore'],
    'Antiphrase': ['Litote', 'Euphémisme', 'Prétérition'],
    'Prétérition': ['Antiphrase', 'Litote', 'Euphémisme']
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

  // ==================== DÉFIS EXCLUSIFS PALIER 10 (BOSS FINAL 20 PV — INÉDITS !) ====================
  const P10_STYLE_EXCLUSIVE = [
    { fn: 'Oxymore', s: '« Cette [[obscure clarté]] qui tombe des étoiles… » (Corneille, classique du contrôle !)', hint: 'Deux mots contraires collés côte à côte dans ce vers célèbre !', exp: '« obscure » + « clarté » collés = le plus célèbre <strong>Oxymore</strong> de la littérature !' },
    { fn: 'Antithèse', s: '« Je vis, je meurs ; je me brûle et me noie » (Louise Labé)', hint: 'Des verbes contraires (vivre/mourir, brûler/noyer) opposés dans le même vers !', exp: 'Opposition de termes contraires dans la phrase → <strong>Antithèse</strong> !' },
    { fn: 'Chiasme', s: '« [[Il faut manger pour vivre et non pas vivre pour manger.]] » (Molière)', hint: 'Ordre croisé en miroir : manger-vivre / vivre-manger (A-B / B-A) !', exp: 'Le grand classique du <strong>Chiasme</strong> (A-B / B-A) !' },
    { fn: 'Litote', s: '« Va, [[je ne te hais point]]. » (Corneille — pour dire : je t’aime passionnément !)', hint: 'Dire « je ne te hais point » pour faire entendre « je t’aime énormément » !', exp: 'La plus célèbre <strong>Litote</strong> du français !' },
    { fn: 'Métonymie', s: '« [[Boire un verre]] avec son équipage après la bataille ! »', hint: 'On ne boit pas le verre en cristal, mais la boisson dedans !', exp: 'Contenant pour le contenu → <strong>Métonymie</strong> !' },
    { fn: 'Allégorie', s: '« [[La Mort, drapée de noir et armée de sa faux]], avançait silencieusement. »', hint: 'Idée abstraite (la Mort) incarnée en personnage concret avec un attribut !', exp: 'Personnification symbolique d’une idée abstraite → <strong>Allégorie</strong> !' },
    { fn: 'Prétérition', s: '« [[Je ne vous rappellerai pas que Dark Vador est en réalité le père de Luke]]… »', hint: 'Dire qu’on ne va PAS le rappeler tout en le balançant en plein spoiler !', exp: 'Feindre de taire une info tout en la donnant → <strong>Prétérition</strong> !' },
    { fn: 'Antiphrase', s: '« [[Quelle brillante idée]] d’attaquer Ganon avec un bâton en bois cassé ! »', hint: 'Ironie pure : on dit « brillante idée » pour une catastrophe !', exp: 'Dire le contraire par ironie → <strong>Antiphrase</strong> !' },
    { fn: 'Parallélisme', s: '« [[Le Jedi protège la paix, le Sith nourrit la peur.]] »', hint: 'Même construction grammaticale exacte dans les deux moitiés (A-B / A’-B’) !', exp: 'Symétrie de construction (Sujet + Verbe + COD) → <strong>Parallélisme</strong> !' },
    { fn: 'Périphrase', s: '« [[L’astre du jour]] se couchait sur les deux soleils de Tatooine. »', hint: 'Expression descriptive qui remplace simplement le mot « le Soleil » !', exp: '« L’astre du jour » remplace « le soleil » → <strong>Périphrase</strong> !' },
    { fn: 'Gradation', s: '« Va, cours, vole, et nous venge ! » (Corneille)', hint: 'Les verbes de mouvement accélèrent de plus en plus fort !', exp: 'Montée croissante de vitesse/intensité → <strong>Gradation</strong> !' },
    { fn: 'Euphémisme', s: '« Le général impérial a été [[remercié]] par Dark Vador… » (il s’est fait éjecter !)', hint: 'Un mot tout doux (« remercié ») pour cacher une sanction brutale !', exp: 'Adoucir une réalité brutale → <strong>Euphémisme</strong> !' }
  ];

  // Questions inversées exclusives Palier 10 : « Laquelle de ces phrases contient un(e) X ? »
  function buildReverseStyleQuestions() {
    const targets = ['Oxymore', 'Chiasme', 'Métonymie', 'Allégorie', 'Prétérition', 'Antiphrase', 'Litote', 'Parallélisme', 'Anaphore', 'Gradation'];
    return targets.map((fnName) => {
      const goodItem = pick(STYLE_ITEMS.filter((x) => x.fn === fnName));
      const badItems = shuffle(STYLE_ITEMS.filter((x) => x.fn !== fnName)).slice(0, 3);
      const clean = (s) => s.replace(/\[\[|\]\]/g, '');
      const correctTxt = clean(goodItem.s);
      return {
        topic: 'fr_styles',
        category: '👑 BOSS FINAL (20 PV) • Défi Inversé',
        story: '👑 Dark Vador inverse les règles ! Trouve la bonne phrase :',
        prompt: `Laquelle de ces 4 phrases contient un(e) « ${fnName.toUpperCase()} » ?`,
        visualHtml: '',
        hint: goodItem.hint,
        answer: correctTxt,
        choices: shuffle([correctTxt, ...badItems.map((b) => clean(b.s))]),
        forceQcm: true,
        explain: `Bonne phrase : <em>« ${correctTxt} »</em>.<br>${goodItem.exp}`
      };
    });
  }

  function generateQuest(world, level = 1, count = 8) {
    const lvl = Math.max(1, Math.min(10, Number(level) || 1));
    if (lvl === 10 && world === 'fr_styles') {
      const allFns = [...new Set(STYLE_ITEMS.map((x) => x.fn))];
      const classicQs = P10_STYLE_EXCLUSIVE.map((it) => buildQuestion(it, 'fr_styles', 10, allFns));
      const revQs = buildReverseStyleQuestions();
      return shuffle([...classicQs, ...revQs]).slice(0, count);
    }
    const maxTier = lvl <= 3 ? 1 : lvl <= 6 ? 2 : 3;

    let source;
    let poolFns;

    if (world === 'fr_styles') {
      const g1 = ['Comparaison', 'Métaphore', 'Personnification', 'Allégorie'];
      const g2 = ['Périphrase', 'Métonymie'];
      const g3 = ['Hyperbole', 'Gradation', 'Accumulation', 'Euphémisme', 'Litote'];
      const g4 = ['Antithèse', 'Oxymore', 'Anaphore', 'Parallélisme', 'Chiasme'];
      const g5 = ['Antiphrase', 'Prétérition'];

      if (lvl <= 2) {
        poolFns = g1;
        source = STYLE_ITEMS.filter((it) => g1.includes(it.fn));
      } else if (lvl <= 4) {
        poolFns = [...g1, ...g2];
        const focus = STYLE_ITEMS.filter((it) => g2.includes(it.fn));
        const prev = STYLE_ITEMS.filter((it) => g1.includes(it.fn));
        source = [...focus, ...focus, ...prev];
      } else if (lvl <= 6) {
        poolFns = [...g1, ...g2, ...g3];
        const focus = STYLE_ITEMS.filter((it) => g3.includes(it.fn));
        const prev = STYLE_ITEMS.filter((it) => [...g1, ...g2].includes(it.fn));
        source = [...focus, ...focus, ...prev];
      } else if (lvl <= 8) {
        poolFns = [...g1, ...g2, ...g3, ...g4];
        const focus = STYLE_ITEMS.filter((it) => g4.includes(it.fn));
        const prev = STYLE_ITEMS.filter((it) => [...g1, ...g2, ...g3].includes(it.fn));
        source = [...focus, ...focus, ...prev];
      } else {
        poolFns = [...g1, ...g2, ...g3, ...g4, ...g5];
        const focus = STYLE_ITEMS.filter((it) => g5.includes(it.fn));
        source = lvl === 9 ? [...focus, ...focus, ...STYLE_ITEMS] : STYLE_ITEMS;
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
