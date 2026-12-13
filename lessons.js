// Parcours pédagogiques interactifs pas-à-pas (Le Dojo des Senseis)
// Conçu pour le TDAH : 4 micro-étapes visuelles + 1 mini-vérification guidée par chapitre

const MathLessons = (() => {
  const COURSES = {
    hg_frise: {
      id: 'hg_frise',
      title: '🗡️ Dojo Zelda : Frise des Libertés en France (1789 → 2013)',
      subtitle: 'Les 15 dates exactes de ta frise classées en 3 grandes époques !',
      steps: [
        {
          badge: 'ÉPOQUE 1 / 4 • 1789 → 1884',
          title: 'Les Fondations de la République et des Libertés',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>1789 :</strong> <strong>DDHC</strong> (Déclaration des droits de l’Homme et du citoyen — <em>expression, opinion, propriété</em>).</li>
              <li><strong>1848 :</strong> Suffrage universel masculin • <strong>1864 :</strong> Droit de grève.</li>
              <li><strong>Trio des années 1880 :</strong> <code>1881</code> Droit de réunion • <code>1882</code> <strong>Lois Ferry</strong> (école gratuite, laïque et obligatoire) • <code>1884</code> Droit de se syndiquer.</li>
            </ul>
          `
        },
        {
          badge: 'ÉPOQUE 2 / 4 • 1901 → 1946',
          title: 'Associations, Laïcité & Droit de vote des femmes',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>1901 :</strong> Droit d’association (la célèbre « loi 1901 »).</li>
              <li><strong>1905 :</strong> <strong>Loi de séparation de l’Église et de l’État</strong> (fondement de la laïcité).</li>
              <li><strong>1944 :</strong> <strong>Droit de vote des femmes</strong> (presque 100 ans après les hommes !).</li>
              <li><strong>1946 :</strong> Préambule de la Constitution de la IVᵉ République.</li>
            </ul>
          `
        },
        {
          badge: 'ÉPOQUE 3 / 4 • 1948 → 2013',
          title: 'Droits internationaux & Laïcité à l’école',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>1948 :</strong> <strong>DUDH</strong> (Déclaration <em>universelle</em> des droits de l’Homme).</li>
              <li><strong>1950 :</strong> Convention européenne des droits de l’Homme.</li>
              <li><strong>1989 :</strong> Convention internationale des droits de l’enfant (<em>pile 200 ans après 1789 !</em>).</li>
              <li><strong>2004 :</strong> <strong>Loi</strong> sur la laïcité à l’école • <strong>2013 :</strong> <strong>Charte</strong> de la laïcité à l’école.</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • ASTUCES ANTI-PIÈGES & MINI-TEST',
          title: 'Les 3 pièges à ne jamais confondre au contrôle !',
          body: `
            <div class="lesson-rule">
              🔺 <strong>1789</strong> = DDHC (France) ≠ <strong>1948</strong> = DUDH (Universelle / ONU)<br>
              🔺 <strong>1848</strong> = Vote des hommes ≠ <strong>1944</strong> = Vote des femmes<br>
              🔺 <strong>2004</strong> = LOI laïcité à l’école ≠ <strong>2013</strong> = CHARTE de la laïcité
            </div>
          `,
          check: {
            question: 'Mini-test Zelda : En quelle année a été adoptée la loi de séparation de l’Église et de l’État ?',
            options: ['1905 (4 ans après la loi 1901 sur les associations)', '1882', '2004'],
            correctIndex: 0,
            okMsg: 'Triforce complétée ! 1905 = séparation de l’Église et de l’État !',
            retryMsg: 'Retiens le duo du début du XXᵉ siècle : 1901 (associations) et 1905 (séparation Église/État) !'
          }
        }
      ]
    },

    fr_styles: {
      id: 'fr_styles',
      title: '🌌 Dojo Français : Les 18 Figures de Style (Star Wars & Mangas)',
      subtitle: 'Toutes les figures de ton contrôle expliquées simplement en 5 étapes !',
      steps: [
        {
          badge: 'ÉTAPE 1 / 5 • ANALOGIE (1 à 4)',
          title: 'Comparaison, Métaphore, Personnification & Allégorie',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Comparaison (AVEC outil) :</strong> <code>comme, tel, aussi...que</code> (<em>Vador respire comme un aspirateur</em>).</li>
              <li><strong>Métaphore (SANS outil) :</strong> image directe (<em>L’estomac de Luffy est un trou noir</em>).</li>
              <li><strong>Personnification :</strong> attitude humaine donnée à un <strong>objet/animal</strong> (<em>Le sabre ronronnait de plaisir</em>).</li>
              <li><strong>Allégorie :</strong> une <strong>idée abstraite</strong> (Peur, Victoire, Justice) représentée comme un personnage concret !</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 2 / 5 • SUBSTITUTION (5 à 6)',
          title: 'Périphrase & Métonymie',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Périphrase :</strong> remplacer un mot par une longue description (<em>le seigneur noir au casque qui respire fort</em> = Dark Vador).</li>
              <li><strong>Métonymie :</strong> remplacer un mot par un autre qui lui est <strong>lié</strong> (<em>boire trois tonneaux</em> = le contenu ; <em>tout Konoha applaudit</em> = les habitants).</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 3 / 5 • AMPLIFICATION & ATTÉNUATION (7 à 11)',
          title: 'Hyperbole, Gradation, Accumulation, Euphémisme & Litote',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Hyperbole :</strong> énorme exagération (<em>dix milliards de tonnes de viande</em>).</li>
              <li><strong>Accumulation :</strong> longue liste d’éléments ≠ <strong>Gradation :</strong> liste qui <strong>monte en intensité</strong> (<em>murmure, grogne, hurle, explose !</em>).</li>
              <li><strong>Euphémisme :</strong> adoucir une réalité brutale (<em>un léger incident technique</em>).</li>
              <li><strong>Litote :</strong> dire moins pour suggérer plus (<em>Sangoku n’est pas faible</em> = il est surpuissant !).</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 4 / 5 • OPPOSITION & CONSTRUCTION (12 à 16)',
          title: 'Antithèse, Oxymore, Anaphore, Parallélisme & Chiasme',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Antithèse</strong> (contraires séparés) ≠ <strong>Oxymore</strong> (contraires <strong>collés</strong> : <em>silence assourdissant</em>).</li>
              <li><strong>Anaphore :</strong> répétition au <strong>DÉBUT</strong> de plusieurs phrases (<em>Un coup... Un coup...</em>).</li>
              <li><strong>Parallélisme :</strong> même structure répétée (<code>A-B / A’-B’</code> : <em>Vador maîtrise la colère, Luke maîtrise l’espoir</em>).</li>
              <li><strong>Chiasme :</strong> structure croisée en <strong>miroir</strong> (<code>A-B / B-A</code> : <em>manger pour combattre, combattre pour manger</em>).</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 5 / 5 • IRONIE (17 à 18) & MINI-TEST',
          title: 'Antiphrase & Prétérition',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Antiphrase :</strong> dire le <strong>contraire</strong> de ce qu’on pense par ironie (<em>Bravo Jar Jar, quel génie d’avoir cassé le vaisseau !</em>).</li>
              <li><strong>Prétérition :</strong> dire qu’on ne va <strong>pas</strong> parler d’une chose… tout en la disant quand même (<em>Je ne parlerai même pas de la fois où Zoro s’est perdu…</em>).</li>
            </ul>
          `,
          check: {
            question: 'Mini-test : « Il faut manger pour combattre, et non combattre pour manger ! » Quelle figure est-ce ?',
            options: ['Chiasme (structure croisée en miroir A-B / B-A)', 'Oxymore', 'Prétérition'],
            correctIndex: 0,
            okMsg: 'Maître Jedi ! Manger-Combattre / Combattre-Manger (A-B / B-A) = Chiasme !',
            retryMsg: 'Regarde le miroir : « manger → combattre » puis « combattre → manger » (A-B / B-A) → Chiasme !'
          }
        }
      ]
    },

    ctrl_fractions: {
      id: 'ctrl_fractions',
      title: '🎯 Dojo Spécial Contrôle : Fractions Relatives (I + II + III)',
      subtitle: 'Tous les tuyaux 20/20 basés exactement sur ton cahier de cours !',
      steps: [
        {
          badge: 'PARTIE I • QUOTIENTS ÉGAUX & SIGNES',
          title: 'Enlever les virgules, simplifier & placer le signe (−)',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Virgules → Entiers :</strong> multiplie en haut et en bas par 10 ou 100 → <code>7,1 / 2,87 = 710 / 287</code>.</li>
              <li><strong>Simplifier :</strong> divise le haut et le bas par le même nombre → <code>-35 / 56 = (-35÷7)/(56÷7) = -5/8</code>.</li>
              <li><strong>Signes :</strong> <code>(-a)/b = a/(-b) = -(a/b)</code> et <code>(-a)/(-b) = +a/b</code> !</li>
            </ul>
          `
        },
        {
          badge: 'PARTIE II • ADDITIONS & SOUSTRACTIONS',
          title: 'Même dénominateur + Astuce PPCM + Entier ± Fraction',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Même dénominateur :</strong> garde le bas, calcule le haut → <code>(-4)/7 − (-5)/7 = (-4 + 5)/7 = 1/7</code>.</li>
              <li><strong>Dénominateurs différents (PPCM) :</strong> pour <code>14/9 − 7/6</code>, prends <code>18</code> → <code>28/18 − 21/18 = 7/18</code>.</li>
              <li><strong>Entier + Fraction :</strong> <code>2 + 1/7 = 2/1 + 1/7 = 14/7 + 1/7 = 15/7</code>.</li>
            </ul>
          `
        },
        {
          badge: 'PARTIE III • MULTIPLICATIONS DE FRACTIONS',
          title: 'Haut × Haut, Bas × Bas & Entier × Fraction',
          body: `
            <div class="lesson-big-formula">(a/b) × (c/d) = (a×c)/(b×d) &nbsp;•&nbsp; a × (c/d) = (a×c)/d</div>
            <ul class="lesson-steps-list">
              <li><code>(-5/7) × (3/4) = -15/28</code></li>
              <li><code>-2 × (-8/9) = (-2 × (-8)) / 9 = +16/9</code> (⚠️ on ne multiplie PAS le 9 par -2 !).</li>
            </ul>
          `
        },
        {
          badge: 'LE TUYAU 20/20 • EXEMPLE H DU CAHIER',
          title: 'Décomposer et BARRER avant de multiplier !',
          body: `
            <p>Ne calcule JAMAIS <code>36 × 72</code> ! Décompose avec les tables et barre les nombres identiques en haut et en bas :</p>
            <div class="lesson-big-formula">(36/63) × (72/48) = (6×<s>6</s>×<s>8</s>×<s>9</s>) / (7×<s>9</s>×<s>6</s>×<s>8</s>) = 6/7</div>
          `,
          check: {
            question: 'Mini-test (type Exemple G) : Combien vaut −2 × (−8/9) ?',
            options: ['16/9 (car (−2)×(−8) = +16 et on garde 9)', '−16/9', '16/18'],
            correctIndex: 0,
            okMsg: '20/20 ! Deux signes (−) donnent (+) et seul le numérateur est multiplié par −2 → 16/9 !',
            retryMsg: 'Attention ! (−2) × (−8) = +16, et le dénominateur 9 ne bouge pas → 16/9.'
          }
        }
      ]
    },

    pythagore: {
      id: 'pythagore',
      title: '⛏️ Dojo Pythagore (Minecraft)',
      subtitle: 'Comprendre le théorème de Pythagore en 4 étapes simples',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • LA BASE',
          title: 'Repérer l’Hypoténuse en 2 secondes',
          body: `
            <p>Le théorème de Pythagore ne fonctionne <strong>que dans un triangle rectangle</strong> (qui possède un petit carré d’angle droit).</p>
            <div class="lesson-visual">
              <svg viewBox="0 0 320 155" style="max-width:300px;width:100%;">
                <polygon points="50,25 50,130 250,130" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="3.5"/>
                <rect x="50" y="112" width="18" height="18" fill="none" stroke="#facc15" stroke-width="3"/>
                <line x1="72" y1="108" x2="145" y2="75" stroke="#facc15" stroke-width="2" stroke-dasharray="4 3"/>
                <text x="160" y="68" fill="#facc15" font-size="13" font-weight="900">HYPOTÉNUSE (le + grand)</text>
                <text x="40" y="84" text-anchor="end" fill="#86efac" font-size="12" font-weight="800">Côté 1</text>
                <text x="150" y="148" text-anchor="middle" fill="#86efac" font-size="12" font-weight="800">Côté 2</text>
              </svg>
            </div>
            <div class="lesson-rule">🎯 <strong>Règle d’or :</strong> L’hypoténuse est toujours le côté <strong>en face de l’angle droit</strong> (et c’est toujours le plus long !).</div>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • CALCULER L’HYPOTÉNUSE',
          title: 'Tu cherches le plus grand côté ? → ON ADDITIONNE (+)',
          body: `
            <p>Quand tu connais les 2 côtés de l’angle droit (exemple : <strong>3</strong> et <strong>4</strong>) et que tu cherches l’hypoténuse :</p>
            <ol class="lesson-steps-list">
              <li>Mets chaque côté au carré : <code>3² = 9</code> et <code>4² = 16</code></li>
              <li><strong>Additionne</strong> les deux : <code>9 + 16 = 25</code></li>
              <li>Prends la <strong>racine carrée (√)</strong> : <code>√25 = 5</code> !</li>
            </ol>
            <div class="lesson-rule">🧮 <strong>Astuce Calculatrice :</strong> Tape directement <code>√(3² + 4²)</code> puis <code>=</code> !</div>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • CALCULER UN PETIT CÔTÉ',
          title: 'Tu connais déjà l’hypoténuse ? → ON SOUSTRAIT (−)',
          body: `
            <p>C’est le piège classique ! Si tu connais déjà l’hypoténuse (ex : <strong>10</strong>) et un côté (ex : <strong>6</strong>), le côté manquant est forcément <strong>plus petit que 10</strong> :</p>
            <ol class="lesson-steps-list">
              <li>Mets les deux au carré : <code>10² = 100</code> et <code>6² = 36</code></li>
              <li><strong>Soustrais</strong> (le grand moins le petit) : <code>100 − 36 = 64</code></li>
              <li>Prends la <strong>racine carrée (√)</strong> : <code>√64 = 8</code> !</li>
            </ol>
            <div class="lesson-rule">💡 <strong>Astuce Calculatrice :</strong> Tape <code>√(10² − 6²)</code> puis <code>=</code> !</div>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • VÉRIFICATION RAPIDE',
          title: 'La Réciproque + ton Mini-Test !',
          body: `
            <p>Pour savoir si un triangle (ex : 6, 8 et 10) est <strong>rectangle</strong>, on compare séparément :</p>
            <div class="lesson-compare">
              <div><strong>Plus grand²</strong><br><code>10² = 100</code></div>
              <div class="lesson-vs">VS</div>
              <div><strong>Côté1² + Côté2²</strong><br><code>6² + 8² = 36 + 64 = 100</code></div>
            </div>
            <p style="margin-top:8px;">✅ C’est égal (<code>100 = 100</code>) → <strong>OUI, il est rectangle !</strong><br>❌ Pas égal → <strong>NON, pas rectangle !</strong></p>
          `,
          check: {
            question: 'Mini-test : Un triangle rectangle a pour côtés de l’angle droit 6 et 8. Que vaut l’hypoténuse ?',
            options: ['10 (car √(6² + 8²) = √100)', '14 (car 6 + 8)', '2 (car 8 − 6)'],
            correctIndex: 0,
            okMsg: 'Parfait ! 6² + 8² = 36 + 64 = 100, et √100 = 10. Tu es prêt pour la Forteresse !',
            retryMsg: 'Presque ! On met au carré puis on additionne : 6² + 8² = 36 + 64 = 100, puis √100 = 10.'
          }
        }
      ]
    },

    relatifs: {
      id: 'relatifs',
      title: '⚔️ Dojo des Nombres Relatifs (Berserk)',
      subtitle: 'Maîtriser les signes (+) et (−) sans jamais hésiter',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • ADDITION (+)',
          title: 'La technique de l’Ascenseur',
          body: `
            <p>Imagine un immeuble avec le <strong>rez-de-chaussée (0)</strong>, les étages au-dessus (<code>+</code>) et les sous-sols (<code>−</code>) :</p>
            <div class="lesson-elevator">
              <span>-8</span><span>-5</span><span class="zero">0</span><span>+3</span><span>+7</span>
            </div>
            <ul class="lesson-steps-list">
              <li><strong>Même signe :</strong> tu vas dans le même sens.<br>Ex : <code>−4 + (−5) = −9</code> (tu descends encore plus bas).</li>
              <li><strong>Signes différents :</strong> le plus fort gagne et on fait l’écart.<br>Ex : <code>−8 + 5 = −3</code> • <code>−4 + 10 = +6</code>.</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • SOUSTRACTION (−)',
          title: 'Le super-pouvoir de « − (−) »',
          body: `
            <p>En 4ème, le piège n°1 c’est quand il y a <strong>deux signes moins qui se suivent</strong> :</p>
            <div class="lesson-big-formula">a − (−b)  =  a + b</div>
            <ul class="lesson-steps-list">
              <li><code>7 − (−4)</code> se transforme en <code>7 + 4 = 11</code></li>
              <li><code>−5 − (−8)</code> se transforme en <code>−5 + 8 = +3</code></li>
            </ul>
            <div class="lesson-rule">⚔️ <strong>Astuce :</strong> Enlever un malus (un négatif), c’est gagner un bonus (+) !</div>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • MULTIPLICATION (×) ET DIVISION (÷)',
          title: 'La Règle des Signes (super facile !)',
          body: `
            <p>Pour <strong>×</strong> et <strong>÷</strong>, on s’occupe d’abord du <strong>signe</strong>, puis on calcule normalement :</p>
            <div class="sign-grid">
              <span class="sign-ok">(+) et (+) → (+)</span>
              <span class="sign-ok">(−) et (−) → (+)</span>
              <span class="sign-bad">(+) et (−) → (−)</span>
              <span class="sign-bad">(−) et (+) → (−)</span>
            </div>
            <div class="lesson-rule">🧠 <strong>À retenir en 1 phrase :</strong> Mêmes signes = <strong>+</strong> • Signes différents = <strong>−</strong>.<br>Ex : <code>(−4) × (−3) = +12</code> • <code>(−20) ÷ 5 = −4</code>.</div>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • PRIORITÉS & MINI-TEST',
          title: 'L’ordre d’attaque dans un grand calcul',
          body: `
            <p>Quand il y a plusieurs opérations mélangées, suis toujours cet ordre :</p>
            <ol class="lesson-steps-list">
              <li><strong>Parenthèses</strong> en premier : <code>( ... )</code></li>
              <li><strong>Multiplications et Divisions</strong> : <code>×</code> et <code>÷</code></li>
              <li><strong>Additions et Soustractions</strong> à la fin : <code>+</code> et <code>−</code></li>
            </ol>
            <p>Ex : <code>10 + (−3) × 4</code> → d’abord <code>(−3) × 4 = −12</code> → puis <code>10 + (−12) = −2</code>.</p>
          `,
          check: {
            question: 'Mini-test : Combien vaut (−5) × (−4) ?',
            options: ['+20 (deux signes − donnent +)', '−20', '−9'],
            correctIndex: 0,
            okMsg: 'Bien joué ! Deux signes (−) multipliés ensemble donnent toujours (+). En avant !',
            retryMsg: 'Rappel : (−) × (−) = (+) car ce sont les mêmes signes ! Donc 5 × 4 = +20.'
          }
        }
      ]
    },

    stats: {
      id: 'stats',
      title: '⚡ Dojo des Statistiques (Pokémon)',
      subtitle: 'Ne plus jamais confondre Moyenne, Médiane et Étendue',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • LA MOYENNE',
          title: 'La Moyenne = le partage équitable',
          body: `
            <p>Pour trouver la <strong>moyenne</strong> d’une équipe (exemple : 3 Pokémon avec <strong>20, 30 et 40 PV</strong>) :</p>
            <ol class="lesson-steps-list">
              <li>On <strong>additionne toutes les valeurs</strong> : <code>20 + 30 + 40 = 90</code></li>
              <li>On <strong>divise par le nombre de Pokémon</strong> (ici 3) : <code>90 ÷ 3 = 30</code></li>
            </ol>
            <div class="lesson-big-formula">Moyenne = Somme ÷ Effectif total</div>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • LA MÉDIANE',
          title: 'La Médiane = la valeur du MILIEU (après tri !)',
          body: `
            <div class="lesson-rule">⚠️ <strong>PIÈGE N°1 :</strong> Il faut TOUJOURS <strong>TRIER du plus petit au plus grand</strong> avant de chercher le milieu !</div>
            <ul class="lesson-steps-list" style="margin-top:10px;">
              <li><strong>Nombre impair</strong> (ex : 5 cartes triées <code>10 ; 20 ; [35] ; 50 ; 80</code>) → la médiane est pile celle du milieu : <strong>35</strong>.</li>
              <li><strong>Nombre pair</strong> (ex : 4 cartes triées <code>10 ; [20 ; 30] ; 50</code>) → on fait la moyenne des 2 du milieu : <code>(20 + 30) ÷ 2 = 25</code>.</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • L’ÉTENDUE',
          title: 'L’Étendue = l’écart entre le plus fort et le plus faible',
          body: `
            <p>C’est le calcul le plus rapide du programme de 4ème !</p>
            <div class="lesson-big-formula">Étendue = MAX − MIN</div>
            <p>Exemple avec les PV <code>15 ; 82 ; 40 ; 28</code> :</p>
            <ul class="lesson-steps-list">
              <li>Le plus grand (MAX) = <strong>82</strong></li>
              <li>Le plus petit (MIN) = <strong>15</strong></li>
              <li>Étendue = <code>82 − 15 = 67</code> !</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • EFFECTIFS & MINI-TEST',
          title: 'Moyenne pondérée (avec un tableau)',
          body: `
            <p>Quand plusieurs Pokémon ont la même puissance (ex : <strong>3 Pokémon à 10 PV</strong> et <strong>2 Pokémon à 20 PV</strong>) :</p>
            <ol class="lesson-steps-list">
              <li>Multiplie chaque valeur par son effectif : <code>(3 × 10) + (2 × 20) = 30 + 40 = 70</code></li>
              <li>Divise par le nombre total de Pokémon (<code>3 + 2 = 5</code>) : <code>70 ÷ 5 = 14</code> !</li>
            </ol>
          `,
          check: {
            question: 'Mini-test : Quelle est la MÉDIANE de cette série déjà triée : 12 ; 18 ; 25 ; 40 ; 90 ?',
            options: ['25 (c’est la valeur pile au milieu)', '78 (90 − 12)', '37 (la moyenne)'],
            correctIndex: 0,
            okMsg: 'Exact ! 25 est la 3ème valeur sur 5, pile au milieu. Tu gères les stats !',
            retryMsg: 'Attention à ne pas confondre ! 78 c’est l’étendue, 37 la moyenne. La médiane est la valeur du milieu : 25.'
          }
        }
      ]
    },

    fractions: {
      id: 'fractions',
      title: '💥 Dojo des Fractions (+ et −) — Smash Bros',
      subtitle: 'Maîtriser les additions et soustractions de fractions étape par étape',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • MÊME DÉNOMINATEUR',
          title: 'Règle n°1 : On ne touche JAMAIS au dénominateur commun !',
          body: `
            <p>Quand les deux fractions ont déjà le <strong>même nombre en bas</strong>, on additionne ou soustrait uniquement les nombres du haut :</p>
            <div class="lesson-big-formula">3/7 + 2/7 = (3 + 2)/7 = 5/7 &nbsp;•&nbsp; 5/8 − 1/8 = 4/8 = 1/2</div>
            <div class="lesson-rule">⚠️ <strong>Piège classique :</strong> <code>1/4 + 1/4</code> fait <code>2/4 = 1/2</code> (et JAMAIS 2/8 !).</div>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • DÉNOMINATEURS MULTIPLES & ENTIERS',
          title: 'Multiplier le HAUT et le BAS par le même nombre',
          body: `
            <p>Pour calculer <code>1/2 + 1/4</code>, on remarque que <code>4 = 2 × 2</code> :</p>
            <ol class="lesson-steps-list">
              <li>On transforme <code>1/2</code> en multipliant par 2 en haut et en bas : <code>(1×2)/(2×2) = 2/4</code></li>
              <li>On additionne : <code>2/4 + 1/4 = 3/4</code> !</li>
            </ol>
            <div class="lesson-rule">💡 <strong>Entier ± Fraction :</strong> <code>2 − 3/5</code> → écris <code>2 = 10/5</code> → <code>10/5 − 3/5 = 7/5</code> !</div>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • DÉNOMINATEURS DIFFÉRENTS',
          title: 'Trouver un dénominateur commun aux deux fractions',
          body: `
            <p>Pour <code>2/3 − 1/4</code>, on met les deux fractions sur <code>3 × 4 = 12</code> :</p>
            <ol class="lesson-steps-list">
              <li><code>2/3 = (2×4)/(3×4) = 8/12</code></li>
              <li><code>1/4 = (1×3)/(4×3) = 3/12</code></li>
              <li><code>8/12 − 3/12 = 5/12</code> !</li>
            </ol>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • SIGNES (−), 3 TERMES & MINI-TEST',
          title: 'Gérer les signes négatifs et les enchaînements',
          body: `
            <p>Avec 3 fractions (<code>1/2 + 1/3 − 1/6</code>), mets les 3 sur le même dénominateur (<code>6</code>) : <code>3/6 + 2/6 − 1/6 = 4/6 = 2/3</code>.</p>
            <p>Et avec un moins devant une fraction négative : <code>1/2 − (−1/4) = 1/2 + 1/4 = 3/4</code> !</p>
          `,
          check: {
            question: 'Mini-test : Combien vaut 1/2 + 1/3 ?',
            options: ['5/6 (car 3/6 + 2/6 = 5/6)', '2/5 (car 1+1 et 2+3)', '1/6'],
            correctIndex: 0,
            okMsg: 'FINAL SMASH ! On met sur 6 : 3/6 + 2/6 = 5/6 !',
            retryMsg: 'Attention ! On n’additionne jamais les dénominateurs : 1/2 = 3/6 et 1/3 = 2/6 → 3/6 + 2/6 = 5/6.'
          }
        }
      ]
    },

    rationnels: {
      id: 'rationnels',
      title: '🐉 Dojo des Nombres Rationnels (Dragon Ball)',
      subtitle: 'Maîtriser les fractions négatives, signes, comparaisons et priorités',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • QU’EST-CE QU’UN RATIONNEL ?',
          title: 'Un rationnel = un quotient de deux entiers (positif ou négatif)',
          body: `
            <p>Un <strong>nombre rationnel</strong> peut s’écrire sous forme de fraction <code>a / b</code> (avec <code>b ≠ 0</code>). Il peut être <strong>positif ou négatif</strong> !</p>
            <div class="lesson-big-formula">−(3 / 4)  =  (−3) / 4  =  3 / (−4)</div>
            <div class="lesson-rule">🐉 <strong>Règle des signes :</strong> Si le haut ET le bas sont négatifs, les deux moins s’annulent → <code>(−4) / (−6) = +4/6 = 2/3</code> !</div>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • COMPARER & DÉCIMAUX',
          title: 'Passer d’un décimal à une fraction (et comparer)',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Décimal → Fraction :</strong> <code>−0,5 = −1/2</code> • <code>−0,25 = −1/4</code> • <code>0,75 = 3/4</code>.</li>
              <li><strong>Comparer deux rationnels :</strong> mets-les au <strong>même dénominateur positif</strong>, puis compare les numérateurs !</li>
            </ul>
            <div class="lesson-rule">⚠️ <strong>Attention aux négatifs :</strong> <code>−2/3 = −4/6</code> est <strong>PLUS GRAND</strong> que <code>−5/6</code> (car −4 &gt; −5 !).</div>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • OPÉRATIONS AVEC DES SIGNES',
          title: 'Addition, Soustraction, Multiplication & Division de rationnels',
          body: `
            <ol class="lesson-steps-list">
              <li><strong>+ et − :</strong> même dénominateur, puis règle des relatifs au numérateur.<br>Ex : <code>−1/2 + 3/4 = −2/4 + 3/4 = 1/4</code>.</li>
              <li><strong>× et ÷ :</strong> règle des signes (mêmes signes = <code>+</code>, contraires = <code>−</code>), et pour <code>÷</code> on multiplie par l’<strong>inverse</strong> !</li>
            </ol>
            <div class="lesson-big-formula">(−2/3) × (−3/5)  =  +6/15  =  2/5</div>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • PRIORITÉS & MINI-TEST',
          title: 'Enchaîner plusieurs opérations sur les rationnels',
          body: `
            <p>Toujours le même ordre sacré : <strong>1. Parenthèses</strong> → <strong>2. × et ÷</strong> → <strong>3. + et −</strong>.</p>
            <p>Ex : <code>1/2 + (−2/3) × (3/4)</code> → d’abord <code>(−2/3) × (3/4) = −1/2</code> → puis <code>1/2 + (−1/2) = 0</code> !</p>
          `,
          check: {
            question: 'Mini-test : Simplifie le nombre rationnel (−6) / (−8) :',
            options: ['3/4 (les deux signes − donnent +)', '−3/4', '−6/8'],
            correctIndex: 0,
            okMsg: 'Kamehameha ! (−) ÷ (−) = (+), et 6/8 simplifié par 2 donne 3/4 !',
            retryMsg: 'Rappel : deux signes négatifs s’annulent ! (−6)/(−8) = +6/8 = 3/4.'
          }
        }
      ]
    },

    fr_objets: {
      id: 'fr_objets',
      title: '🥷 Dojo Français : COD, COI & Attribut du sujet',
      subtitle: 'La méthode imparable pour ne plus jamais les confondre au contrôle',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • LE COD',
          title: 'COD = Complément d’Objet DIRECT',
          body: `
            <p>Il complète directement le verbe (<strong>sans préposition</strong>) et répond à <strong>QUI ?</strong> ou <strong>QUOI ?</strong></p>
            <div class="lesson-big-formula">Sujet + Verbe + QUI / QUOI ? = COD</div>
            <ul class="lesson-steps-list">
              <li><em>Titou construit <u>une base</u>.</em> → Il construit QUOI ? → <strong>COD</strong>.</li>
              <li><strong>Piège Pronom :</strong> <em>Titou <u>la</u> construit.</em> → « la » = <strong>COD</strong> !</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • LE COI',
          title: 'COI = Complément d’Objet INDIRECT',
          body: `
            <p>Il est relié au verbe par une <strong>préposition</strong> (<code>à</code> ou <code>de</code>) et répond à <strong>À QUI ? À QUOI ? DE QUI ? DE QUOI ?</strong></p>
            <div class="lesson-big-formula">Verbe + à / de + QUI / QUOI ? = COI</div>
            <ul class="lesson-steps-list">
              <li><em>Il parle <u>à son ami</u>.</em> → Il parle À QUI ? → <strong>COI</strong>.</li>
              <li><strong>Piège Pronoms :</strong> <code>lui, leur, en, y</code> → <em>Il <u>lui</u> parle</em> (à lui) = <strong>COI</strong> !</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • L’ATTRIBUT DU SUJET',
          title: 'Attribut du sujet = Verbe d’ÉTAT + qualité du sujet !',
          body: `
            <p>L’attribut du sujet donne une caractéristique au <strong>SUJET</strong> grâce à un <strong>verbe d’état</strong> :</p>
            <div class="lesson-rule">🧠 <strong>Les verbes d’état à connaître par cœur :</strong><br><em>être, sembler, paraître, devenir, rester, demeurer, avoir l’air, passer pour</em>.</div>
            <p style="margin-top:8px;">Ex : <em>Sangoku devient <u>invincible</u>.</em> → « invincible » qualifie Sangoku (pas un objet !) → <strong>Attribut du sujet</strong>.</p>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • MINI-TEST DE CONTRÔLE',
          title: 'Vérifie que tu évites le piège n°1 !',
          body: `
            <p><strong>Astuce ultime :</strong> Si tu peux remplacer le verbe par <code>est</code> et que le groupe qualifie le sujet, c’est un <strong>Attribut du sujet</strong> (JAMAIS un COD !).</p>
          `,
          check: {
            question: 'Dans « Le boss final semble terrifiant », quelle est la fonction de « terrifiant » ?',
            options: ['Attribut du sujet (car « semble » est un verbe d’état)', 'COD', 'CC de Manière'],
            correctIndex: 0,
            okMsg: 'Bravo ! « sembler » est un verbe d’état → « terrifiant » est Attribut du sujet !',
            retryMsg: 'Attention ! « semble » est un verbe d’état (on peut dire « le boss EST terrifiant ») → Attribut du sujet.'
          }
        }
      ]
    },

    fr_cc: {
      id: 'fr_cc',
      title: '🏴‍☠️ Dojo Français : Les 7 Compléments Circonstantiels',
      subtitle: 'Lieu, Temps, Manière, Moyen, Cause, Conséquence & But',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • RECONNAÎTRE UN CC',
          title: 'Le test magique du Complément Circonstantiel',
          body: `
            <p>Un <strong>Complément Circonstantiel (CC)</strong> précise les circonstances de l’action. Contrairement au COD/COI, on peut presque toujours le <strong>déplacer</strong> ou le <strong>supprimer</strong> !</p>
            <ul class="lesson-steps-list">
              <li><strong>CC de Lieu :</strong> <code>OÙ ? / D’OÙ ?</code> (<em>dans la grotte, sous la mer</em>)</li>
              <li><strong>CC de Temps :</strong> <code>QUAND ? / COMBIEN DE TEMPS ?</code> (<em>demain, pendant 2 heures</em>)</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • MANIÈRE vs MOYEN',
          title: 'Ne plus confondre Manière et Moyen !',
          body: `
            <div class="lesson-compare">
              <div><strong>CC de Manière</strong><br>Façon / Attitude<br><code>avec courage, vite, calmement</code></div>
              <div class="lesson-vs">VS</div>
              <div><strong>CC de Moyen</strong><br>Objet / Outil / Transport<br><code>avec une pioche, en bateau</code></div>
            </div>
            <div class="lesson-rule">🎯 <strong>Astuce :</strong> Si tu peux toucher l’objet (une pioche, une épée, une calculatrice), c’est un <strong>CC de Moyen</strong> !</div>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • CAUSE vs CONSÉQUENCE vs BUT',
          title: 'Le trio le plus important du contrôle de 4ème !',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>CC de Cause (le POURQUOI, AVANT) :</strong> <em>parce que, à cause de, grâce à, comme, faute de</em>.</li>
              <li><strong>CC de Conséquence (le RÉSULTAT, APRÈS) :</strong> <em>si... que, tellement... que, si bien que, au point de, trop... pour</em>.</li>
              <li><strong>CC de But (l’OBJECTIF voulu) :</strong> <em>pour, afin de, pour que, <strong>de peur de</strong> (but à éviter !)</em>.</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • MINI-TEST DE CONTRÔLE',
          title: 'Teste ton réflexe Cause / Conséquence / But !',
          body: `
            <p><strong>Chronologie :</strong> <code>Cause (avant)</code> → <code>Action</code> → <code>Conséquence (résultat)</code> ou <code>But (objectif visé)</code>.</p>
          `,
          check: {
            question: 'Dans « Il parle doucement de peur de réveiller le dragon », quelle est la fonction de « de peur de réveiller le dragon » ?',
            options: ['CC de But (objectif à éviter)', 'CC de Cause', 'CC de Conséquence'],
            correctIndex: 0,
            okMsg: 'EXACT ! Tu as déjoué le plus gros piège de 4ème : « de peur de » = CC de But !',
            retryMsg: 'Piège classique ! « de peur de » exprime un objectif qu’on veut éviter → c’est un CC de But !'
          }
        }
      ]
    },

    pc_elec: {
      id: 'pc_elec',
      title: '⚡ Dojo Physique : Électricité & Loi d’Ohm (4ème)',
      subtitle: 'Unités, lois en série / dérivation et formule U = R × I',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • GRANDEURS & APPAREILS',
          title: 'Les 3 grandeurs à connaître par cœur',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Intensité I</strong> → en <code>Ampères (A)</code> → <strong>Ampèremètre en SÉRIE</strong>.</li>
              <li><strong>Tension U</strong> → en <code>Volts (V)</code> → <strong>Voltmètre en DÉRIVATION</strong>.</li>
              <li><strong>Résistance R</strong> → en <code>Ohms (Ω)</code> → <strong>Ohmmètre</strong> (hors circuit).</li>
            </ul>
            <div class="lesson-rule">⚡ <strong>Astuce :</strong> 1 A = 1 000 mA (pour passer de mA à A, on divise par 1 000).</div>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • CIRCUIT EN SÉRIE',
          title: 'Une seule boucle : I est unique, U s’additionne !',
          body: `
            <div class="lesson-big-formula">I = I₁ = I₂ &nbsp;•&nbsp; U_gén = U₁ + U₂</div>
            <p>Ex : Si le générateur donne 12 V et la lampe 1 prend 5 V, alors la lampe 2 reçoit <code>12 − 5 = 7 V</code>.</p>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • CIRCUIT EN DÉRIVATION',
          title: 'Plusieurs branches : U est unique, I s’additionne !',
          body: `
            <div class="lesson-big-formula">U_gén = U₁ = U₂ &nbsp;•&nbsp; I_tot = I₁ + I₂</div>
            <p>C’est l’inverse du circuit en série ! Toutes les branches ont la même tension, et les courants s’additionnent aux nœuds.</p>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • LOI D’OHM & MINI-TEST',
          title: 'La formule incontournable de 4ème',
          body: `
            <div class="lesson-big-formula">U = R × I &nbsp;(R = U ÷ I &nbsp;•&nbsp; I = U ÷ R)</div>
            <p>Avec U en <strong>V</strong>, R en <strong>Ω</strong> et I en <strong>A</strong>.</p>
          `,
          check: {
            question: 'Mini-test : Une résistance de 50 Ω est traversée par I = 0,2 A. Quelle est la tension U ?',
            options: ['10 V (car 50 × 0,2 = 10)', '250 V', '50,2 V'],
            correctIndex: 0,
            okMsg: 'Parfait ! U = R × I = 50 × 0,2 = 10 V !',
            retryMsg: 'Applique la Loi d’Ohm : U = R × I = 50 × 0,2 = 10 V.'
          }
        }
      ]
    },

    pc_chimie: {
      id: 'pc_chimie',
      title: '🧪 Dojo Chimie : Atomes, Molécules & Combustions',
      subtitle: 'Composition de l’air, formules chimiques, Lavoisier et masse volumique',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • L’AIR & LES ATOMES',
          title: 'L’air = 78 % N₂ + 21 % O₂',
          body: `
            <p>L’air est un <strong>mélange</strong> composé d’environ <strong>78 % de diazote (N₂)</strong> et <strong>21 % de dioxygène (O₂)</strong>.</p>
            <ul class="lesson-steps-list">
              <li><code>C</code> = Carbone (noir) • <code>H</code> = Hydrogène (blanc) • <code>O</code> = Oxygène (rouge) • <code>N</code> = Azote (bleu).</li>
              <li>Formules clés : <code>H₂O</code> (eau), <code>CO₂</code> (dioxyde de carbone), <code>CH₄</code> (méthane).</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • COMBUSTIONS & TESTS',
          title: 'Triangle du feu & Tests de laboratoire',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Triangle du feu :</strong> Combustible + Comburant (<code>O₂</code>) + Chaleur.</li>
              <li><strong>CO₂</strong> trouble l’eau de chaux • <strong>H₂O</strong> bleuit le sulfate de cuivre anhydre • <strong>O₂</strong> rallume une bûchette.</li>
              <li>Manque de O₂ = combustion <strong>incomplète</strong> → forme du <code>CO</code> (gaz mortel !).</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • CONSERVATION & ÉQUATIONS',
          title: 'Loi de Lavoisier : rien ne se perd !',
          body: `
            <p>Dans une réaction chimique, les atomes se réarrangent : la <strong>masse totale</strong> et le <strong>nombre de chaque atome</strong> sont conservés !</p>
            <div class="lesson-big-formula">CH₄ + 2 O₂ → CO₂ + 2 H₂O</div>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • MASSE VOLUMIQUE & MINI-TEST',
          title: 'Identifier une matière avec ρ = m ÷ V',
          body: `
            <div class="lesson-big-formula">ρ = m ÷ V</div>
            <p>Ex : un objet de 54 g et 20 cm³ a une masse volumique de <code>54 ÷ 20 = 2,7 g/cm³</code> (c’est de l’aluminium !).</p>
          `,
          check: {
            question: 'Mini-test : Quel gaz trouble l’eau de chaux ?',
            options: ['Le dioxyde de carbone (CO₂)', 'Le dioxygène (O₂)', 'Le diazote (N₂)'],
            correctIndex: 0,
            okMsg: 'Exact ! Le CO₂ trouble toujours l’eau de chaux !',
            retryMsg: 'Retiens-le bien : c’est le dioxyde de carbone (CO₂) qui trouble l’eau de chaux.'
          }
        }
      ]
    },

    pc_mouv: {
      id: 'pc_mouv',
      title: '🚀 Dojo Physique : Vitesse, Son & Lumière',
      subtitle: 'Formule v = d ÷ t, conversions km/h ↔ m/s, son et lumière',
      steps: [
        {
          badge: 'ÉTAPE 1 / 4 • LA VITESSE',
          title: 'Le triangle magique de la vitesse',
          body: `
            <div class="lesson-big-formula">v = d ÷ t &nbsp;•&nbsp; d = v × t &nbsp;•&nbsp; t = d ÷ v</div>
            <p>Ex : 180 km en 3 h → <code>v = 180 ÷ 3 = 60 km/h</code>.</p>
          `
        },
        {
          badge: 'ÉTAPE 2 / 4 • SON vs LUMIÈRE',
          title: 'Deux vitesses très différentes !',
          body: `
            <ul class="lesson-steps-list">
              <li><strong>Son dans l’air :</strong> <code>340 m/s</code> (ne voyage <strong>PAS dans le vide</strong> !).</li>
              <li><strong>Lumière dans le vide :</strong> <code>300 000 km/s</code> (en ligne droite).</li>
              <li><strong>Année-lumière :</strong> unité de <strong>DISTANCE</strong> (et non de temps !).</li>
            </ul>
          `
        },
        {
          badge: 'ÉTAPE 3 / 4 • CONVERSIONS km/h ↔ m/s',
          title: 'Le nombre magique : 3,6 !',
          body: `
            <div class="lesson-big-formula">m/s × 3,6 = km/h &nbsp;•&nbsp; km/h ÷ 3,6 = m/s</div>
            <p>Ex : <code>10 m/s = 36 km/h</code> • <code>72 km/h = 20 m/s</code>.</p>
          `
        },
        {
          badge: 'ÉTAPE 4 / 4 • ORAGE, ÉCHO & MINI-TEST',
          title: 'Calculer une distance avec le son',
          body: `
            <p><strong>Orage :</strong> <code>d = 340 × t</code> • <strong>Écho / Sonar (aller-retour) :</strong> <code>d = (340 × t) ÷ 2</code> !</p>
          `,
          check: {
            question: 'Mini-test : Tu entends le tonnerre 3 secondes après l’éclair (v = 340 m/s). À quelle distance est l’orage ?',
            options: ['1 020 m (car 340 × 3 = 1 020)', '343 m', '113 m'],
            correctIndex: 0,
            okMsg: 'Super ! d = v × t = 340 × 3 = 1 020 m (~1 km) !',
            retryMsg: 'On fait d = v × t = 340 × 3 = 1 020 m !'
          }
        }
      ]
    }
  };

  return { COURSES };
})();
