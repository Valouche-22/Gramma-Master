import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

const NATURES_SHEETS = [
  {
    id: 'determinant',
    name: 'Le Déterminant',
    shortName: 'Déterminant',
    category: 'variable',
    summary: 'Il précède toujours un nom (parfois séparé par un adjectif) et s\'accorde en genre et en nombre avec lui.',
    pitfalls: 'Devant un verbe, « le, la, les, l\', leur » ne sont PAS des déterminants mais des pronoms personnels (Je le vois / Je leur parle). Attention aussi à « du » (contracté = de + le vs partitif = un peu de).',
    items: [
      { title: 'Article défini', desc: 'Précise le nom', words: 'le, la, les, l\'', example: 'Le chien joue.' },
      { title: 'Article indéfini', desc: 'Ne précise pas le nom', words: 'un, une, des, de, d\'', example: 'Un chien joue.' },
      { title: 'Article défini contracté', desc: 'Contraction préposition + article défini', words: 'du (de+le), des (de+les), au (à+le), aux (à+les)', example: 'Il parle du contrôle.' },
      { title: 'Article partitif', desc: 'Quantité indénombrable', words: 'du, de la, de l\'', example: 'Donne-moi du sel.' },
      { title: 'Déterminant possessif', desc: 'Appartenance ou lien', words: 'mon, ma, mes, ton, ta, tes, son, sa, ses, notre, nos, votre, vos, leur, leurs', example: 'Voici ma sœur.' },
      { title: 'Déterminant démonstratif', desc: 'Précise un nom en particulier (+ -ci / -là possibles)', words: 'ce, cet, cette, ces', example: 'Cette voiture m\'appartient.' },
      { title: 'Déterminant indéfini', desc: 'Ne précise pas le nom (autres que un, une, des)', words: 'chaque, aucun, nul(le), tous, tout(es), certain(es), quelque(s), plusieurs, divers(es)...', example: 'Certaines personnes me comprennent.' },
      { title: 'Déterminant numéral cardinal', desc: 'Désigne un nombre', words: 'zéro, deux, vingt, soixante, deux-millions...', example: 'J\'ai trouvé deux crayons.' },
      { title: 'Déterminant numéral ordinal', desc: 'Désigne un ordre / classement', words: 'premier, deuxième, second, dixième...', example: 'Le dixième coureur.' },
      { title: 'Déterminant interrogatif', desc: 'Phrases interrogatives directes ou indirectes', words: 'quel, quelle, quels, quelles', example: 'Je me demande quel âge il a.' },
      { title: 'Déterminant exclamatif', desc: 'Phrases exclamatives', words: 'quel, quelle, quels, quelles', example: 'Quelle merveilleuse surprise !' }
    ]
  },
  {
    id: 'nom',
    name: 'Le Nom (ou Substantif)',
    shortName: 'Nom',
    category: 'variable',
    summary: 'Il désigne une personne, un animal, une chose, un lieu, une fête ou une idée.',
    pitfalls: 'Le nom commun est presque toujours précédé d\'un déterminant. Le nom propre désigne un être, un lieu ou une fête unique et prend une majuscule.',
    items: [
      { title: 'Nom propre', desc: 'Personne, fête, lieu unique (majuscule)', words: 'Jean, Noël, Paris, France...', example: 'Jean fête Noël.' },
      { title: 'Nom commun', desc: 'Désignation générale', words: 'table, chien, voiture, liberté...', example: 'J\'ai acheté une table.' },
      { title: 'Groupe nominal (GN)', desc: 'Organisé autour d\'un nom noyau', words: 'Noyau = le nom', example: '... le grand chien de mon voisin...' }
    ]
  },
  {
    id: 'adjectif',
    name: 'L\'Adjectif',
    shortName: 'Adjectif',
    category: 'variable',
    summary: 'Il caractérise un nom (ou un pronom) et s\'accorde en genre et en nombre avec lui.',
    pitfalls: 'Ne confonds pas l\'adjectif (variable, caractérise un nom : « des voitures rouges ») avec l\'adverbe (invariable, modifie un verbe ou un adjectif : « elles roulent vite »).',
    items: [
      { title: 'L\'adjectif', desc: 'Caractérise un nom et s\'accorde avec lui', words: 'rouge, grand, nouvelle, content, calme...', example: 'Une voiture rouge.' },
      { title: 'Groupe adjectival (GAdj)', desc: 'Organisé autour d\'un adjectif noyau', words: 'Noyau = l\'adjectif', example: '... très content de son succès...' }
    ]
  },
  {
    id: 'pronom',
    name: 'Le Pronom',
    shortName: 'Pronom',
    category: 'variable',
    summary: 'Il remplace un nom (ou un groupe nominal) ou désigne directement une personne. Il n\'est pas suivi d\'un nom.',
    pitfalls: 'Devant un verbe, « le, la, les, l\' » sont des pronoms personnels (COD) car ils remplacent un nom (« Je le regarde », « Je les aime »). Et si un mot comme « plusieurs », « aucun » ou « deux » est seul (sans nom après), c\'est un pronom !',
    items: [
      { title: 'Pronom personnel', desc: 'Renvoie à une personne ou remplace un nom devant un verbe', words: 'je, tu, il, me, moi, te, le, la, les, l\', lui, leur, nous, eux, en, y...', example: 'Je le lui ai déjà répété !' },
      { title: 'Pronom possessif', desc: 'Renvoie à une appartenance (avec article)', words: 'le mien, le tien, le sien, le nôtre, la mienne, les leurs...', example: 'Ce crayon est le mien.' },
      { title: 'Pronom démonstratif', desc: 'Renvoie à un nom en particulier', words: 'celui, celle, ceux, celles, celui-ci, celle-ci, celle-là, ce, ceci, cela, ça...', example: 'Je préfère celle-ci.' },
      { title: 'Pronom relatif', desc: 'Reprend un nom (antécédent) et introduit une proposition', words: 'qui, que, dont, où, lequel...', example: 'L\'homme qui t\'a parlé est mon frère.' },
      { title: 'Pronom interrogatif', desc: 'Mot interrogatif qui renvoie à un nom', words: 'qui, que, quoi, qu\', lequel, laquelle, auquel...', example: 'Qui veut prendre sa douche ?' },
      { title: 'Pronom indéfini', desc: 'Renvoie à un nom non précisé', words: 'aucun, chacun, plusieurs, tout, personne, rien...', example: 'Chacun est concerné par le cours !' },
      { title: 'Pronom numéral cardinal', desc: 'Renvoie à une quantité d\'éléments repris', words: 'zéro, un, deux, vingt, soixante...', example: 'Les élèves sont là. Deux n\'ont pas l\'air réveillés.' },
      { title: 'Pronom numéral ordinal', desc: 'Renvoie à un nom qui a subi un classement', words: 'premier, deuxième, second, dixième...', example: 'Il est arrivé dixième.' }
    ]
  },
  {
    id: 'verbe',
    name: 'Le Verbe',
    shortName: 'Verbe',
    category: 'variable',
    summary: 'Il se conjugue (varie en temps, mode, personne) et exprime une action, un état ou sert d\'auxiliaire.',
    pitfalls: '« être » et « avoir » sont des auxiliaires UNIQUEMENT quand ils sont suivis d\'un participe passé (« J\'ai acheté », « Il est parti »). Employés seuls, ce sont des verbes (état pour être, action pour avoir).',
    items: [
      { title: 'Verbe d\'état', desc: 'Désigne un état (selon le sens de la phrase)', words: 'être, (ap)paraître, sembler, (re)devenir, avoir l\'air, demeurer, rester, se révéler, se trouver, tomber, naître, mourir, se montrer, s\'avérer', example: 'J\'ai l\'air malade.' },
      { title: 'Verbe d\'action', desc: 'Désigne une action', words: 'jouer, manger, acheter, courir...', example: 'Cet enfant joue beaucoup.' },
      { title: 'Auxiliaire', desc: 'Verbe conjugué suivi d\'un participe passé', words: 'être, avoir', example: 'J\'ai acheté une nouvelle maison.' },
      { title: 'Groupe verbal (GV)', desc: 'Organisé autour d\'un verbe noyau', words: 'Noyau = le verbe', example: '... mange son repas...' }
    ]
  },
  {
    id: 'conj_coord',
    name: 'La Conjonction de coordination',
    shortName: 'Conj. de coordination',
    category: 'invariable',
    summary: 'Sert à coordonner des mots ou des propositions de même fonction.',
    pitfalls: 'Ne confonds pas « ou » sans accent (conjonction de coordination = ou bien) avec « où » avec accent (pronom relatif ou adverbe de lieu).',
    items: [
      { title: 'Les 7 mots à savoir par cœur', desc: 'Astuce : « Mais où est donc Ornicar ? »', words: 'mais, ou, et, donc, or, ni, car', example: 'Veux-tu du riz ou des pâtes ?' }
    ]
  },
  {
    id: 'adverbe',
    name: 'L\'Adverbe',
    shortName: 'Adverbe',
    category: 'invariable',
    summary: 'Sert à nuancer ou modifier le sens d\'un verbe, d\'un adjectif, d\'un autre adverbe ou d\'une phrase.',
    pitfalls: 'Contrairement à l\'adjectif, l\'adverbe est toujours invariable (« Elles roulent vite » → jamais de « s »).',
    items: [
      { title: 'Rôle et exemples', desc: 'Toujours invariable', words: 'vite, demain, très, beaucoup, déjà, ne... pas...', example: 'Il roule vite pour arriver demain.' }
    ]
  },
  {
    id: 'preposition',
    name: 'La Préposition',
    shortName: 'Préposition',
    category: 'invariable',
    summary: 'Sert à relier des mots ou des parties de phrase en introduisant un complément.',
    pitfalls: 'Attention à « en » : devant un nom ou un verbe en -ant (« en train », « en courant ») c\'est une préposition ; devant un verbe conjugué (« J\'en veux ») c\'est un pronom personnel.',
    items: [
      { title: 'Liste de la fiche', desc: 'Astuce : « Adam part pour Anvers avec deux cents sous sûrs chez Contre »', words: 'à, dans, par, pour, en, vers, avec, de, sans, sous, chez, sur, contre...', example: 'Une planche à repasser.' },
      { title: 'Groupe prépositionnel (GP)', desc: 'Commence par une préposition suivie d\'un complément', words: 'Préposition + complément', example: '... avec beaucoup d\'enthousiasme...' }
    ]
  },
  {
    id: 'interjection',
    name: 'L\'Interjection',
    shortName: 'Interjection',
    category: 'invariable',
    summary: 'Sert à exprimer une émotion spontanée, un ordre bref ou une exclamation.',
    pitfalls: 'Elle est souvent suivie d\'un point d\'exclamation (!) et fonctionne de manière autonome.',
    items: [
      { title: 'Exemples de la fiche', desc: 'Émotion spontanée', words: 'ah, oh, zut, hélas, chut, mince...', example: 'Mince ! Tu n\'as pas pris le pain.' }
    ]
  },
  {
    id: 'conj_sub',
    name: 'La Conjonction de subordination',
    shortName: 'Conj. de subordination',
    category: 'invariable',
    summary: 'Sert à relier une proposition subordonnée à une proposition principale.',
    pitfalls: 'Ne confonds pas « que » après un verbe (« Je pense que... » → conj. de subordination) avec « que » après un nom (« Le livre que je lis » → pronom relatif).',
    items: [
      { title: 'Liste de la fiche', desc: 'Introduisant une proposition (sujet + verbe)', words: 'que, comme, lorsque, puisque, quand, quoique, si...', example: 'Je pense que tu ne devrais pas faire cela !' }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  { word: 'le / la / les / l\'', caseA: 'Article défini : devant un NOM (Le chien joue.)', caseB: 'Pronom personnel (COD) : devant un VERBE, remplace un nom (Je le lui ai répété. / Il la regarde. / Je les aime.)' },
  { word: 'leur / leurs', caseA: 'Déterminant possessif : devant un NOM, prend un -s au pluriel (Leurs amis.)', caseB: 'Pronom personnel : devant un VERBE (= à eux), jamais de -s (Je leur parle.)' },
  { word: 'du', caseA: 'Article défini contracté = de + le (Il parle du contrôle.)', caseB: 'Article partitif = un peu de, indénombrable (Donne-moi du sel.)' },
  { word: 'des', caseA: 'Article défini contracté = de + les (Elle revient des montagnes.)', caseB: 'Article indéfini pluriel = pluriel de « un/une » (J\'ai des crayons.)' },
  { word: 'ce', caseA: 'Déterminant démonstratif : devant un NOM (Ce livre.)', caseB: 'Pronom démonstratif : devant un VERBE (Ce sont mes amis. / C\'est vrai.)' },
  { word: 'plusieurs / aucun / tout', caseA: 'Déterminant indéfini : suivi d\'un NOM (Plusieurs élèves.)', caseB: 'Pronom indéfini : employé SEUL sans nom après (Plusieurs ont fini. / Tout est prêt.)' },
  { word: 'deux / dixième', caseA: 'Déterminant numéral : suivi d\'un NOM (Deux crayons. / Le dixième coureur.)', caseB: 'Pronom numéral : employé SEUL sans nom après (Deux dorment. / Il est arrivé dixième.)' },
  { word: 'que / qu\'', caseA: 'Pronom relatif : juste après un NOM qu\'il reprend (Le film que j\'ai vu.)', caseB: 'Conjonction de subordination : après un VERBE (Je pense que tu viens.) — ou Pronom interrogatif dans une question (Que fais-tu ?)' },
  { word: 'qui', caseA: 'Pronom relatif : juste après un NOM antécédent (L\'homme qui t\'a parlé.)', caseB: 'Pronom interrogatif : dans une question, sans nom avant (Qui veut venir ?)' },
  { word: 'en', caseA: 'Préposition : introduit un nom ou un verbe en -ant (Il voyage en train.)', caseB: 'Pronom personnel : devant un VERBE conjugué, remplace « de cela » (J\'en parle.)' },
  { word: 'être / avoir', caseA: 'Auxiliaire : suivi d\'un PARTICIPE PASSÉ (J\'ai acheté. / Il est parti.)', caseB: 'Verbe (d\'état pour être / d\'action pour avoir) : employé SEUL (Il est grand. / J\'ai un chien.)' }
];

// ============================================================================
// 2. PARCOURS DES 10 NATURES (8 ÉTAPES AVEC EXERCICES SUR ARDOISE INTÉGRÉS)
// ============================================================================

const STEPS_DATA = [
  {
    id: 1,
    title: 'Les 2 grandes familles',
    subtitle: 'Variables vs Invariables — poser les fondations',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 1',
        title: '5 mots Variables + 5 mots Invariables = 10 natures',
        body: '• LES 5 VARIABLES (changent de forme — accord ou conjugaison) :\n  Déterminant, Nom, Adjectif, Pronom, Verbe.\n\n• LES 5 INVARIABLES (orthographe toujours identique) :\n  Conjonction de coordination, Adverbe, Préposition, Interjection, Conjonction de subordination.',
        tip: 'Astuce infaillible : mets la phrase au pluriel ou au passé. Si le mot peut changer de forme, il est variable !'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        prompt: 'Le Déterminant appartient à la famille des mots...',
        options: ['Variables', 'Invariables'],
        answer: 0,
        hint: 'Essaie de passer « le chien » au féminin ou au pluriel : le déterminant bouge-t-il ?',
        explanationRight: 'Exact ! Le déterminant s\'accorde toujours en genre et en nombre avec le nom qu\'il accompagne (le → la → les).',
        explanationWrong: 'Un mot invariable ne change jamais d\'orthographe. Or le déterminant change selon le nom (un / une / des) : il est donc variable.',
        testTip: 'Test : change le nom au pluriel (le chien → les chiens). Le déterminant change = variable.'
      },
      {
        type: 'qcm',
        natureId: 'preposition',
        prompt: 'La Préposition (à, dans, par, pour, avec...) est un mot...',
        options: ['Variable', 'Invariable'],
        answer: 1,
        hint: 'Peut-on mettre « avec » ou « dans » au féminin ou au pluriel ?',
        explanationRight: 'Bien vu ! Une préposition ne prend jamais de « s » ni de féminin, quel que soit le mot qui suit.',
        explanationWrong: 'On ne peut jamais accorder « dans » ou « avec » (on ne dit jamais « avecs »). C\'est un mot invariable.',
        testTip: 'Test : « avec un ami » / « avec des amies » → « avec » ne bouge pas = invariable.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        prompt: 'Le Pronom (je, lui, celui-ci, le mien...) est un mot...',
        options: ['Variable', 'Invariable'],
        answer: 0,
        hint: 'Pense à « celui-ci » au féminin ou au pluriel.',
        explanationRight: 'Exact ! Le pronom varie selon la personne, le genre et le nombre (celui-ci → celle-ci → ceux-ci).',
        explanationWrong: 'Le pronom remplace un nom et s\'adapte à son genre et son nombre (il → elle → ils). Il est donc variable.',
        testTip: 'Test : « celui-ci » devient « celles-ci » au féminin pluriel = variable.'
      },
      {
        type: 'qcm',
        natureId: 'adverbe',
        prompt: 'L\'Adverbe (vite, demain, très, beaucoup...) est un mot...',
        options: ['Variable', 'Invariable'],
        answer: 1,
        hint: 'Dans « Elles courent vite », met-on un « s » à « vite » ?',
        explanationRight: 'Parfait ! L\'adverbe ne s\'accorde jamais, même si le sujet est au pluriel.',
        explanationWrong: 'Attention : même dans « Elles courent vite », « vite » ne prend jamais de « s ». L\'adverbe est toujours invariable.',
        testTip: 'Test : passe la phrase au pluriel (Il court vite → Ils courent vite). Aucun changement = invariable.'
      },
      {
        type: 'qcm',
        natureId: 'adjectif',
        prompt: 'Parmi ces 4 natures, laquelle est VARIABLE ?',
        options: ['Interjection', 'Adjectif', 'Conjonction de coordination', 'Préposition'],
        answer: 1,
        hint: 'Cherche la seule nature qui s\'accorde avec un nom.',
        explanationRight: 'Exact ! L\'adjectif s\'accorde en genre et en nombre avec le nom (une voiture rouge → des voitures rouges).',
        explanationWrong: 'L\'interjection (mince !), la conjonction de coordination (mais, ou, et...) et la préposition (dans, sur...) ne changent jamais. Seul l\'adjectif s\'accorde.',
        testTip: 'Test : « un vélo rouge » → « des vélos rouges » : l\'adjectif varie.'
      },
      {
        type: 'qcm',
        natureId: 'conj_sub',
        prompt: 'Parmi ces 4 natures, laquelle est INVARIABLE ?',
        options: ['Verbe', 'Nom', 'Conjonction de subordination', 'Pronom'],
        answer: 2,
        hint: 'Trois de ces mots se conjuguent ou s\'accordent. Lequel reste toujours figé ?',
        explanationRight: 'Exact ! Les conjonctions de subordination (que, lorsque, puisque, quand, si...) ne changent jamais de forme.',
        explanationWrong: 'Le verbe se conjugue, le nom et le pronom varient en genre/nombre. Seule la conjonction de subordination est invariable.',
        testTip: 'Test : « lorsque je viens » / « lorsque nous venons » → « lorsque » ne bouge pas.'
      },
      {
        type: 'qcm',
        natureId: 'interjection',
        sentence: 'Mince ! Tu n\'as pas pris le pain.',
        target: 'Mince',
        prompt: 'Le mot surligné est une interjection. Est-il variable ou invariable ?',
        options: ['Variable', 'Invariable'],
        answer: 1,
        hint: 'Une émotion spontanée comme « ah ! », « zut ! », « mince ! » s\'accorde-t-elle ?',
        explanationRight: 'Oui ! L\'interjection exprime une émotion spontanée et fait partie des 5 natures invariables.',
        explanationWrong: '« Mince ! » (en tant qu\'interjection) ne s\'accorde jamais : c\'est un mot invariable.',
        testTip: 'Retiens les 5 invariables : Conj. coordination, Adverbe, Préposition, Interjection, Conj. subordination.'
      },
      {
        type: 'ardoise',
        natureId: 'general',
        title: 'Exercice sur ardoise — Les 2 colonnes',
        prompt: 'Prends ton ardoise et écris de mémoire les 5 natures variables et les 5 natures invariables.',
        checklist: [
          'Variables (5) : Déterminant, Nom, Adjectif, Pronom, Verbe',
          'Invariables (5) : Conj. de coordination, Adverbe, Préposition, Interjection, Conj. de subordination'
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Le Nom et l\'Adjectif',
    subtitle: 'Nom propre/commun, l\'adjectif et leurs groupes (GN, GAdj)',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 2',
        title: 'Le Nom et l\'Adjectif',
        body: '• LE NOM : Nom propre (personne, fête, lieu unique : Jean fête Noël) / Nom commun (une table) / Groupe nominal (GN) = organisé autour d\'un nom noyau (« ... le grand chien de mon voisin... »).\n\n• L\'ADJECTIF : Caractérise un nom et s\'accorde avec lui (Une voiture rouge, une nouvelle maison) / Groupe adjectival (GAdj) = autour d\'un adjectif noyau (« ... très content de son succès... »).',
        tip: 'Pour vérifier un adjectif, essaie souvent de placer « très » devant ou de le mettre au féminin/pluriel avec le nom.'
      },
      {
        type: 'clickword',
        natureId: 'nom',
        prompt: 'Clique sur le NOM PROPRE dans cette phrase :',
        tokens: ['Jean', 'a', 'acheté', 'une', 'table.'],
        correctIndex: 0,
        hint: 'Le nom propre désigne une personne, une fête ou un lieu unique et porte une majuscule.',
        explanationRight: 'Exact ! « Jean » désigne une personne unique avec une majuscule : c\'est un nom propre.',
        explanationWrong: 'Le mot que tu as choisi n\'est pas un nom propre. Cherche le nom de personne qui prend une majuscule : « Jean ».',
        testTip: 'Personne, fête ou lieu unique + majuscule = nom propre.'
      },
      {
        type: 'clickword',
        natureId: 'nom',
        prompt: 'Clique sur le NOM COMMUN dans cette phrase :',
        tokens: ['J\'ai', 'acheté', 'une', 'table.'],
        correctIndex: 3,
        hint: 'Le nom commun est précédé d\'un déterminant (« une »).',
        explanationRight: 'Bien joué ! « table » est une désignation générale précédée de l\'article « une » : c\'est un nom commun.',
        explanationWrong: 'Un nom commun désigne un objet/être en général et suit un déterminant. Ici, « une » introduit le nom commun « table ».',
        testTip: 'Test : on peut mettre un déterminant devant (une table, la table, ma table).'
      },
      {
        type: 'qcm',
        natureId: 'nom',
        sentence: 'Jean fête Noël.',
        target: 'Noël',
        prompt: 'Quelle est la nature précise de « Noël » ?',
        options: ['Nom commun', 'Nom propre', 'Adjectif'],
        answer: 1,
        hint: 'C\'est le nom d\'une fête unique avec une majuscule.',
        explanationRight: 'Exact ! Les fêtes uniques (comme Noël) sont des noms propres.',
        explanationWrong: '« Noël » porte une majuscule et désigne une fête unique : ce n\'est ni un nom commun ni un adjectif, c\'est un nom propre.',
        testTip: 'Personne, fête, lieu unique = Nom propre.'
      },
      {
        type: 'clickword',
        natureId: 'adjectif',
        prompt: 'Clique sur l\'ADJECTIF dans cette phrase :',
        tokens: ['Une', 'voiture', 'rouge', 'passe.'],
        correctIndex: 2,
        hint: 'Quel mot caractérise le nom « voiture » ?',
        explanationRight: 'Exact ! « rouge » caractérise le nom « voiture » : c\'est un adjectif.',
        explanationWrong: 'Cherche le mot qui donne une caractéristique au nom « voiture » : c\'est « rouge ».',
        testTip: 'Test : on peut dire « une voiture très rouge ».'
      },
      {
        type: 'qcm',
        natureId: 'adjectif',
        sentence: 'Cet élève semble très attentif.',
        target: 'attentif',
        prompt: 'Quelle est la nature de « attentif » ?',
        options: ['Adverbe', 'Adjectif', 'Nom commun'],
        answer: 1,
        hint: 'Il caractérise « Cet élève » et s\'accorde au féminin (« attentive »).',
        explanationRight: 'Bravo ! « attentif » caractérise le nom « élève » et varie en genre et en nombre : c\'est un adjectif.',
        explanationWrong: 'Un adverbe est invariable, alors que « attentif » devient « attentive » au féminin. C\'est un adjectif.',
        testTip: 'Test : mets au féminin (Cette élève est attentive) → il s\'accorde = Adjectif.'
      },
      {
        type: 'qcm',
        natureId: 'nom',
        sentence: '... le grand chien de mon voisin...',
        target: 'le grand chien de mon voisin',
        prompt: 'Quel groupe syntaxique est surligné ?',
        options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe verbal (GV)'],
        answer: 0,
        hint: 'Quel est le mot noyau indispensable (de quoi parle-t-on) ?',
        explanationRight: 'Exact ! Le mot noyau est le nom « chien » : tout le groupe autour de lui est un groupe nominal (GN).',
        explanationWrong: 'Même s\'il y a l\'adjectif « grand », le mot central (noyau) est le nom « chien ». C\'est donc un groupe nominal.',
        testTip: 'Test : enlève les détails → il reste « le chien » (nom noyau) = GN.'
      },
      {
        type: 'qcm',
        natureId: 'adjectif',
        sentence: '... très content de son succès...',
        target: 'très content de son succès',
        prompt: 'Quel groupe syntaxique est surligné ?',
        options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe prépositionnel (GP)'],
        answer: 1,
        hint: 'Quel est le mot noyau (le mot principal) de ce groupe ?',
        explanationRight: 'Parfait ! Le noyau est l\'adjectif « content » (modifié par « très » et complété par « de son succès ») : c\'est un groupe adjectival.',
        explanationWrong: 'Le groupe ne commence pas par une préposition et son noyau n\'est pas un nom : le mot central est l\'adjectif « content » → groupe adjectival.',
        testTip: 'Test : noyau = adjectif (« content ») = GAdj.'
      },
      {
        type: 'clickword',
        natureId: 'adjectif',
        prompt: 'Clique sur l\'ADJECTIF dans cette phrase :',
        tokens: ['J\'ai', 'acheté', 'une', 'nouvelle', 'maison.'],
        correctIndex: 3,
        hint: 'Quel mot précise comment est la maison ?',
        explanationRight: 'Exact ! « nouvelle » caractérise le nom « maison » : c\'est un adjectif.',
        explanationWrong: '« maison » est le nom commun et « une » est le déterminant. Le mot qui caractérise la maison est l\'adjectif « nouvelle ».',
        testTip: 'Test : on peut supprimer « nouvelle » (« une maison ») et l\'accorder (« un nouveau vélo »).'
      },
      {
        type: 'qcm',
        natureId: 'nom',
        sentence: 'Le dixième coureur franchit la ligne.',
        target: 'coureur',
        prompt: 'Quelle est la nature de « coureur » ?',
        options: ['Adjectif', 'Nom commun', 'Verbe'],
        answer: 1,
        hint: 'Il est précédé de « Le dixième » et désigne une personne de manière générale.',
        explanationRight: 'Exact ! « coureur » est précédé d\'un déterminant (« Le ») et désigne une personne de façon générale : nom commun.',
        explanationWrong: '« coureur » ne se conjugue pas (pas un verbe) et ne caractérise pas un autre nom : c\'est le nom noyau du sujet (« Le dixième coureur »).',
        testTip: 'Test : on peut le remplacer par « athlète » ou « élève » = nom commun.'
      },
      {
        type: 'ardoise',
        natureId: 'nom',
        title: 'Exercice sur ardoise — Nom & Adjectif',
        prompt: 'Écris sur ton ardoise 2 noms propres, 2 noms communs, puis un groupe nominal (GN) qui contient un adjectif.',
        checklist: [
          '2 noms propres avec majuscule (personne, fête ou lieu unique : ex. Jean, Noël, Paris)',
          '2 noms communs précédés d\'un déterminant (ex. une table, le chien)',
          'Un groupe nominal avec un adjectif accordé (ex. une voiture rouge, le grand chien)'
        ],
        tip: 'L\'adjectif caractérise le nom noyau et s\'accorde toujours en genre et en nombre avec lui.'
      }
    ]
  },
  {
    id: 3,
    title: 'Le Déterminant (11 types)',
    subtitle: 'Les 4 articles et les 7 autres déterminants sans rien oublier',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 3',
        title: 'Les 11 sous-catégories du Déterminant',
        body: '• 4 ARTICLES : défini (le, la, les, l\'), indéfini (un, une, des, de, d\'), défini contracté (du, des, au, aux), partitif (du, de la, de l\' = indénombrable).\n• 7 DÉTERMINANTS : possessif (mon, ma...), démonstratif (ce, cette...), indéfini (chaque, aucun, certains...), numéral cardinal (deux, vingt...), numéral ordinal (premier, dixième...), interrogatif (quel ?), exclamatif (quel !).',
        tip: 'Un déterminant est TOUJOURS suivi d\'un nom (parfois séparé par un adjectif).'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Le chien joue.',
        target: 'Le',
        prompt: 'Quelle est la sous-nature précise de « Le » ?',
        options: ['Article défini', 'Article indéfini', 'Article partitif'],
        answer: 0,
        hint: 'Il désigne un chien précis devant le nom « chien ».',
        explanationRight: 'Exact ! « le, la, les, l\' » devant un nom sont des articles définis : ils précisent le nom.',
        explanationWrong: 'L\'article indéfini serait « un/une/des » et le partitif concerne une quantité non comptable. « Le » précise le nom : article défini.',
        testTip: 'le, la, les, l\' + NOM = Article défini.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Il parle du contrôle.',
        target: 'du',
        prompt: 'Quelle est la sous-nature précise de « du » ?',
        options: ['Article partitif', 'Article défini contracté', 'Article indéfini'],
        answer: 1,
        hint: 'Peut-on décomposer « du » en « de + le » ?',
        explanationRight: 'Bravo ! On dit « parler de + le contrôle » : « du » est la contraction de la préposition « de » + l\'article défini « le ».',
        explanationWrong: 'Ici on ne peut pas remplacer « du » par « un peu de » (« Il parle un peu de contrôle » ne marche pas). C\'est « de + le » : article défini contracté.',
        testTip: 'Test : si tu peux remplacer par « de la » au féminin (Il parle de la leçon), c\'est un article défini contracté.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Donne-moi du sel.',
        target: 'du',
        prompt: 'Quelle est la sous-nature précise de « du » ?',
        options: ['Article défini contracté', 'Article partitif', 'Déterminant indéfini'],
        answer: 1,
        hint: 'Peut-on compter le sel ? Essaie de remplacer par « un peu de ».',
        explanationRight: 'Exact ! Le sel est une quantité indénombrable (on peut dire « un peu de sel ») : c\'est un article partitif.',
        explanationWrong: 'On ne dit pas « donner de + le sel », donc ce n\'est pas un article contracté. Comme le sel ne se compte pas, « du » est un article partitif.',
        testTip: 'Test : remplaçable par « un peu de » = Article partitif.'
      },
      {
        type: 'clickword',
        natureId: 'determinant',
        prompt: 'Clique sur le DÉTERMINANT POSSESSIF :',
        tokens: ['Voici', 'ma', 'sœur', 'qui', 'arrive.'],
        correctIndex: 1,
        hint: 'Quel mot devant « sœur » indique un lien d\'appartenance ?',
        explanationRight: 'Exact ! « ma » précède le nom « sœur » et marque l\'appartenance : déterminant possessif.',
        explanationWrong: 'Le déterminant possessif précède le nom pour indiquer à qui il appartient : c\'est « ma » devant « sœur ».',
        testTip: 'mon, ma, mes, ton, ta, tes, son, sa, ses, notre, votre, leur + NOM = Déterminant possessif.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Cette voiture m\'appartient.',
        target: 'Cette',
        prompt: 'Quelle est la sous-nature de « Cette » ?',
        options: ['Déterminant démonstratif', 'Déterminant possessif', 'Déterminant indéfini'],
        answer: 0,
        hint: 'Tu peux montrer la voiture du doigt et ajouter « -ci » ou « -là ».',
        explanationRight: 'Parfait ! « ce, cet, cette, ces » devant un nom désignent un nom en particulier : déterminant démonstratif.',
        explanationWrong: '« Cette » n\'indique pas à qui appartient la voiture (possessif) et ne la laisse pas floue (indéfini) : il la montre du doigt = démonstratif.',
        testTip: 'Test : on peut ajouter « -ci » ou « -là » après le nom (Cette voiture-ci).'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Certaines personnes me comprennent.',
        target: 'Certaines',
        prompt: 'Quelle est la sous-nature de « Certaines » ?',
        options: ['Article indéfini', 'Déterminant indéfini', 'Déterminant démonstratif'],
        answer: 1,
        hint: 'Il ne précise pas quelles personnes, et ce n\'est pas « un, une, des ».',
        explanationRight: 'Exact ! Les mots qui ne précisent pas le nom autres que « un, une, des » (chaque, aucun, plusieurs, certains...) sont des déterminants indéfinis.',
        explanationWrong: 'Attention : seuls « un, une, des, de, d\' » sont des articles indéfinis. « Certaines » est un déterminant indéfini.',
        testTip: 'Autres que un/une/des (chaque, aucun, plusieurs, certains, quelques...) = Déterminant indéfini.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'J\'ai trouvé deux crayons.',
        target: 'deux',
        prompt: 'Quelle est la sous-nature de « deux » ?',
        options: ['Déterminant numéral cardinal', 'Déterminant numéral ordinal', 'Déterminant indéfini'],
        answer: 0,
        hint: 'Désigne-t-il un nombre (quantité) ou un ordre (classement) ?',
        explanationRight: 'Exact ! « deux » indique un nombre précis devant le nom « crayons » : déterminant numéral cardinal.',
        explanationWrong: '« Ordinal » indique un ordre (premier, deuxième). Ici « deux » indique une quantité : c\'est un déterminant numéral cardinal.',
        testTip: 'Cardinal = Quantité (un, deux, vingt) / Ordinal = Ordre (premier, deuxième).'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Le dixième coureur arrive.',
        target: 'dixième',
        prompt: 'Quelle est la sous-nature de « dixième » ?',
        options: ['Déterminant numéral cardinal', 'Déterminant numéral ordinal', 'Adjectif'],
        answer: 1,
        hint: 'Il indique la place dans un classement devant le nom « coureur ».',
        explanationRight: 'Bien vu ! « dixième » indique un ordre (classement) devant le nom « coureur » : déterminant numéral ordinal.',
        explanationWrong: 'Contrairement au cardinal (dix), « dixième » indique un rang dans un classement : c\'est un déterminant numéral ordinal.',
        testTip: 'Ordre / classement devant un nom = Déterminant numéral ordinal.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Je me demande quel âge il a.',
        target: 'quel',
        prompt: 'Quelle est la sous-nature de « quel » ?',
        options: ['Déterminant exclamatif', 'Déterminant interrogatif', 'Déterminant indéfini'],
        answer: 1,
        hint: 'La phrase pose une question indirecte (« Je me demande... »).',
        explanationRight: 'Exact ! Même sans point d\'interrogation final, « Je me demande quel âge il a » est une interrogation indirecte → déterminant interrogatif.',
        explanationWrong: 'Il n\'y a pas d\'exclamation ici, mais une question indirecte introduite par « Je me demande ». C\'est donc un déterminant interrogatif.',
        testTip: 'Phrase interrogative directe (?) OU indirecte (Je me demande...) = Déterminant interrogatif.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Quelle merveilleuse surprise !',
        target: 'Quelle',
        prompt: 'Quelle est la sous-nature de « Quelle » ?',
        options: ['Déterminant interrogatif', 'Déterminant exclamatif', 'Déterminant démonstratif'],
        answer: 1,
        hint: 'Regarde la ponctuation et l\'émotion de la phrase.',
        explanationRight: 'Parfait ! « Quelle » accompagne le nom « surprise » dans une phrase exclamative (!) : déterminant exclamatif.',
        explanationWrong: 'Ici on ne pose pas de question : on exprime une émotion forte (!). « Quelle » est donc un déterminant exclamatif.',
        testTip: 'quel(s)/quelle(s) + nom + (!) = Déterminant exclamatif.'
      },
      {
        type: 'ardoise',
        natureId: 'determinant',
        title: 'Exercice sur ardoise — Les 4 articles',
        prompt: 'Écris sur ton ardoise les 4 types d\'articles avec un exemple pour chacun.',
        checklist: [
          'Article défini (le, la, les, l\')',
          'Article indéfini (un, une, des, de, d\')',
          'Article défini contracté (du, des, au, aux)',
          'Article partitif (du, de la, de l\' — quantité indénombrable)'
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Le Pronom (8 familles)',
    subtitle: 'Remplacer un nom — toutes les sous-catégories de la fiche',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 4',
        title: 'Les 8 familles de Pronoms',
        body: '• Personnel : je, tu, il, me, moi, te, le, la, les, l\', lui, leur, nous, eux, en, y...\n• Possessif : le mien, la tienne, les leurs...\n• Démonstratif : celui, celle-ci, ceux-là, ce, ceci, cela, ça...\n• Relatif (après un nom) : qui, que, dont, où...\n• Interrogatif (question) : qui, que, quoi, lequel, auquel...\n• Indéfini : aucun, chacun, plusieurs, tout...\n• Numéral cardinal (Deux dorment) & ordinal (Il est arrivé dixième).',
        tip: 'PRO-NOM = « POUR le NOM ». Devant un verbe, « le, la, les, l\' » remplacent un nom : ce sont des pronoms personnels (COD) !'
      },
      {
        type: 'clickword',
        natureId: 'pronom',
        prompt: 'Clique sur le PRONOM PERSONNEL COD (qui remplace ce qui a été répété) :',
        tokens: ['Je', 'le', 'lui', 'ai', 'déjà', 'répété !'],
        correctIndex: 1,
        hint: '« Je » et « lui » renvoient à des personnes. Lequel est devant le verbe et remplace la chose répétée ?',
        explanationRight: 'Exact ! Placé devant le verbe « ai répété », « le » remplace un nom (ce qui a été répété) : c\'est un pronom personnel (COD).',
        explanationWrong: '« Je » et « lui » sont aussi des pronoms personnels, mais celui qui remplace la chose répétée (« cela ») est « le ».',
        testTip: 'le, la, les, l\' + VERBE = Pronom personnel (COD).'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Ce crayon est le mien.',
        target: 'le mien',
        prompt: 'Quelle est la sous-nature de « le mien » ?',
        options: ['Adjectif', 'Pronom possessif', 'Déterminant possessif'],
        answer: 1,
        hint: 'Il est précédé de « le » et remplace « mon crayon ».',
        explanationRight: 'Exact ! « le mien » remplace le groupe nominal « mon crayon » et marque l\'appartenance : pronom possessif.',
        explanationWrong: 'Un déterminant possessif serait devant un nom (« mon crayon »). Ici « le mien » remplace tout le groupe nominal : c\'est un pronom possessif.',
        testTip: 'le mien, la mienne, les leurs... = Pronom possessif.'
      },
      {
        type: 'clickword',
        natureId: 'pronom',
        prompt: 'Clique sur le PRONOM DÉMONSTRATIF :',
        tokens: ['Je', 'préfère', 'celle-ci.'],
        correctIndex: 2,
        hint: 'Quel mot renvoie à un objet particulier qu\'on pourrait montrer ?',
        explanationRight: 'Bien joué ! « celle-ci » remplace un nom en particulier : c\'est un pronom démonstratif.',
        explanationWrong: '« Je » est un pronom personnel et « préfère » est un verbe. Le mot qui montre un objet précis en le remplaçant est « celle-ci ».',
        testTip: 'celui, celle, ceux, celles, -ci/-là, ceci, cela, ça = Pronom démonstratif.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'L\'homme qui t\'a parlé est mon frère.',
        target: 'qui',
        prompt: 'Quelle est la sous-nature de « qui » ?',
        options: ['Pronom interrogatif', 'Pronom relatif', 'Pronom personnel'],
        answer: 1,
        hint: 'Il est placé juste après le nom « L\'homme » qu\'il reprend.',
        explanationRight: 'Exact ! « qui » reprend l\'antécédent « L\'homme » et introduit une proposition subordonnée relative : pronom relatif.',
        explanationWrong: 'La phrase ne pose pas de question (donc pas interrogatif). Comme « qui » reprend le nom « L\'homme » juste avant, c\'est un pronom relatif.',
        testTip: 'Nom (antécédent) + qui/que/dont/où = Pronom relatif.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Qui veut prendre sa douche ?',
        target: 'Qui',
        prompt: 'Quelle est la sous-nature de « Qui » ?',
        options: ['Pronom relatif', 'Pronom interrogatif', 'Pronom indéfini'],
        answer: 1,
        hint: 'La phrase est une question et « Qui » n\'a pas de nom avant lui.',
        explanationRight: 'Parfait ! « Qui » sert à poser une question en remplaçant la personne recherchée : pronom interrogatif.',
        explanationWrong: 'Un pronom relatif a toujours un nom juste avant lui (antécédent). Ici « Qui » démarre une question : c\'est un pronom interrogatif.',
        testTip: 'Pas d\'antécédent + question (?) = Pronom interrogatif.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Chacun est concerné par le cours !',
        target: 'Chacun',
        prompt: 'Quelle est la sous-nature de « Chacun » ?',
        options: ['Pronom personnel', 'Pronom indéfini', 'Déterminant indéfini'],
        answer: 1,
        hint: 'Y a-t-il un nom juste après « Chacun » ? Désigne-t-il quelqu\'un de précis ?',
        explanationRight: 'Exact ! « Chacun » est employé seul (donc pronom) et renvoie à des personnes non précisées : pronom indéfini.',
        explanationWrong: 'Il n\'y a pas de nom après « Chacun », donc ce n\'est pas un déterminant. Comme il renvoie à un nom non précisé, c\'est un pronom indéfini.',
        testTip: 'aucun, chacun, plusieurs, tout (employés SEULS) = Pronom indéfini.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Les élèves sont là. Deux n\'ont pas l\'air réveillés.',
        target: 'Deux',
        prompt: 'Quelle est la sous-nature de « Deux » ?',
        options: ['Déterminant numéral cardinal', 'Pronom numéral cardinal', 'Pronom numéral ordinal'],
        answer: 1,
        hint: 'Regarde s\'il y a un nom après « Deux » : non, il reprend « deux élèves ».',
        explanationRight: 'Bravo ! « Deux » reprend une quantité d\'éléments (« deux élèves ») sans nom derrière lui : pronom numéral cardinal.',
        explanationWrong: 'S\'il y avait écrit « Deux élèves », ce serait un déterminant. Ici « Deux » est seul devant le verbe : c\'est un pronom numéral cardinal.',
        testTip: 'Nombre SEUL (sans nom après) = Pronom numéral cardinal.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Il est arrivé dixième.',
        target: 'dixième',
        prompt: 'Quelle est la sous-nature de « dixième » ?',
        options: ['Déterminant numéral ordinal', 'Pronom numéral ordinal', 'Pronom numéral cardinal'],
        answer: 1,
        hint: 'Il indique un classement et n\'est suivi d\'aucun nom.',
        explanationRight: 'Exact ! « dixième » renvoie à un classement sans nom après lui : pronom numéral ordinal.',
        explanationWrong: 'Dans « Le dixième coureur », c\'est un déterminant. Ici, « dixième » est employé seul : c\'est un pronom numéral ordinal.',
        testTip: 'Rang / classement SEUL (sans nom après) = Pronom numéral ordinal.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Lequel de ces deux livres préfères-tu ?',
        target: 'Lequel',
        prompt: 'Quelle est la sous-nature de « Lequel » ?',
        options: ['Pronom interrogatif', 'Pronom relatif', 'Déterminant interrogatif'],
        answer: 0,
        hint: 'Il pose une question et remplace « quel livre ».',
        explanationRight: 'Parfait ! « lequel, laquelle, auquel... » dans une question sont des pronoms interrogatifs.',
        explanationWrong: 'Un déterminant interrogatif serait « Quel livre ». Ici « Lequel » remplace directement le livre dans une question : pronom interrogatif.',
        testTip: 'lequel / laquelle / auquel dans une question = Pronom interrogatif.'
      },
      {
        type: 'ardoise',
        natureId: 'pronom',
        title: 'Exercice sur ardoise — Les 8 familles de pronoms',
        prompt: 'Écris sur ton ardoise les 8 familles de pronoms avec un exemple pour chacune.',
        checklist: [
          'Personnel (je, le, lui, en, y...) & Possessif (le mien, les leurs...)',
          'Démonstratif (celui-ci, cela, ça...)',
          'Relatif (qui, que, dont, où...) & Interrogatif (qui ?, lequel ?)',
          'Indéfini (chacun, plusieurs, tout...)',
          'Numéral cardinal (Deux dorment) & ordinal (Il est arrivé dixième)'
        ],
        tip: 'Compare avec le déterminant : ce sont presque les mêmes familles, mais le pronom remplace le nom (pas de nom derrière lui).'
      }
    ]
  },
  {
    id: 5,
    title: 'Le Verbe',
    subtitle: 'Verbe d\'état, verbe d\'action, auxiliaire et groupe verbal',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 5',
        title: 'Action, État, Auxiliaire et GV',
        body: '• Verbe d\'action : exprime ce que fait le sujet (Cet enfant joue beaucoup).\n• Verbe d\'état : être, (ap)paraître, sembler, (re)devenir, avoir l\'air, demeurer, rester, se révéler, se trouver, tomber, naître, mourir, se montrer, s\'avérer (J\'ai l\'air malade).\n• Auxiliaire : être ou avoir conjugué suivi d\'un participe passé (J\'ai acheté...).\n• Groupe verbal (GV) : organisé autour du verbe noyau (« ... mange son repas... »).',
        tip: 'Pour savoir si un verbe est un verbe d\'état, essaie de le remplacer par « être » !'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: 'J\'ai l\'air malade.',
        target: 'ai l\'air',
        prompt: 'Quelle est la sous-nature de « ai l\'air » ?',
        options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire'],
        answer: 1,
        hint: 'Peux-tu remplacer « ai l\'air » par « suis » (« Je suis malade ») ?',
        explanationRight: 'Exact ! « avoir l\'air » relie le sujet « Je » à son état « malade » : c\'est un verbe d\'état.',
        explanationWrong: 'Il n\'y a pas de participe passé après (donc pas auxiliaire) et aucune action physique. On peut dire « Je suis malade » : c\'est un verbe d\'état.',
        testTip: 'Test : remplaçable par « être » = Verbe d\'état.'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: 'Cet enfant joue beaucoup.',
        target: 'joue',
        prompt: 'Quelle est la sous-nature de « joue » ?',
        options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire'],
        answer: 0,
        hint: 'L\'enfant accomplit une action.',
        explanationRight: 'Exact ! « jouer » exprime une action réalisée par le sujet : verbe d\'action.',
        explanationWrong: 'On ne peut pas remplacer « joue » par « est ». C\'est un verbe d\'action.',
        testTip: 'Exprime ce que fait le sujet = Verbe d\'action.'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: 'J\'ai acheté une nouvelle maison.',
        target: 'ai',
        prompt: 'Quelle est la sous-nature de « ai » ?',
        options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire'],
        answer: 2,
        hint: 'Regarde le mot juste après « ai » : c\'est le participe passé « acheté ».',
        explanationRight: 'Parfait ! « ai » sert à conjuguer « acheter » au passé composé : c\'est l\'auxiliaire avoir.',
        explanationWrong: 'Dès que « être » ou « avoir » est suivi d\'un participe passé (« acheté »), il joue le rôle d\'auxiliaire.',
        testTip: 'être / avoir + participe passé = Auxiliaire.'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: 'Cette histoire semble incroyable.',
        target: 'semble',
        prompt: 'Quelle est la sous-nature de « semble » ?',
        options: ['Verbe d\'état', 'Verbe d\'action', 'Auxiliaire'],
        answer: 0,
        hint: 'Essaie de remplacer « semble » par « est ».',
        explanationRight: 'Exact ! « sembler » fait partie de la liste des verbes d\'état et peut se remplacer par « être ».',
        explanationWrong: '« sembler » n\'exprime pas une action mais un état du sujet (« Cette histoire est incroyable ») : verbe d\'état.',
        testTip: 'être, paraître, sembler, devenir, rester, demeurer... = Verbes d\'état.'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: 'Elle est partie très tôt ce matin.',
        target: 'est',
        prompt: 'Quelle est la sous-nature de « est » ?',
        options: ['Verbe d\'état', 'Auxiliaire', 'Verbe d\'action'],
        answer: 1,
        hint: 'Est-il suivi d\'un participe passé ?',
        explanationRight: 'Bravo ! « est » est suivi du participe passé « partie » pour former le passé composé : c\'est l\'auxiliaire être.',
        explanationWrong: '« être » est un verbe d\'état quand il est seul (« Elle est grande »), mais ici il est suivi du participe passé « partie » → auxiliaire.',
        testTip: 'être + participe passé = Auxiliaire.'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: 'Son plan s\'avère efficace.',
        target: 's\'avère',
        prompt: 'Quelle est la sous-nature de « s\'avère » ?',
        options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire'],
        answer: 1,
        hint: 'Peut-on dire « Son plan est efficace » ?',
        explanationRight: 'Exact ! « s\'avérer » est dans la liste des verbes d\'état (on peut le remplacer par « être »).',
        explanationWrong: '« s\'avérer » relie le sujet « Son plan » à l\'adjectif « efficace » : c\'est un verbe d\'état.',
        testTip: 'Test : « Son plan est efficace » → Verbe d\'état.'
      },
      {
        type: 'qcm',
        natureId: 'verbe',
        sentence: '... mange son repas...',
        target: 'mange son repas',
        prompt: 'Quel groupe syntaxique est surligné ?',
        options: ['Groupe nominal (GN)', 'Groupe verbal (GV)', 'Groupe prépositionnel (GP)'],
        answer: 1,
        hint: 'Quel est le mot noyau de ce groupe ?',
        explanationRight: 'Exact ! Le noyau est le verbe « mange » suivi de son complément : c\'est un groupe verbal (GV).',
        explanationWrong: 'Le groupe s\'organise autour du verbe conjugué « mange » : c\'est donc un groupe verbal.',
        testTip: 'Noyau = verbe = Groupe verbal (GV).'
      },
      {
        type: 'clickword',
        natureId: 'verbe',
        prompt: 'Clique sur le VERBE D\'ÉTAT dans cette phrase :',
        tokens: ['Mon', 'ami', 'reste', 'calme', 'toujours.'],
        correctIndex: 2,
        hint: 'Quel mot peut être remplacé par « est » ?',
        explanationRight: 'Bien vu ! « reste » relie « Mon ami » à « calme » (« Mon ami est calme ») : verbe d\'état.',
        explanationWrong: 'Cherche le verbe conjugué qui peut se remplacer par « est » : c\'est « reste ».',
        testTip: 'rester + adjectif = Verbe d\'état.'
      },
      {
        type: 'ardoise',
        natureId: 'verbe',
        title: 'Exercice sur ardoise — Les verbes d\'état',
        prompt: 'Écris au moins 6 verbes d\'état de mémoire sur ton ardoise.',
        checklist: [
          'être, paraître / apparaître, sembler, devenir / redevenir',
          'avoir l\'air, demeurer, rester, se révéler, s\'avérer, se montrer...'
        ]
      }
    ]
  },
  {
    id: 6,
    title: 'Les 5 Mots Invariables',
    subtitle: 'Coordination, Adverbe, Préposition (+ GP), Interjection, Subordination',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 6',
        title: 'Les 5 natures invariables par cœur',
        body: '• Conjonction de coordination : mais, ou, et, donc, or, ni, car.\n• Adverbe : nuance un mot (vite, demain, très, beaucoup...).\n• Préposition : à, dans, par, pour, en, vers, avec, de, sans, sous, chez, sur, contre... (+ Groupe prépositionnel : « ... avec beaucoup d\'enthousiasme... »).\n• Interjection : émotion spontanée (ah, oh, zut, hélas, chut, mince...).\n• Conjonction de subordination : que, comme, lorsque, puisque, quand, quoique, si...',
        tip: 'Coordination = 7 mots fixes (« Mais où est donc Ornicar ? »). Subordination = introduit toujours un sujet + verbe.'
      },
      {
        type: 'clickword',
        natureId: 'conj_coord',
        prompt: 'Clique sur la CONJONCTION DE COORDINATION :',
        tokens: ['Veux-tu', 'du', 'riz', 'ou', 'des', 'pâtes ?'],
        correctIndex: 3,
        hint: 'Pense à « Mais où est donc Ornicar ? ».',
        explanationRight: 'Exact ! « ou » coordonne les deux groupes nominaux « du riz » et « des pâtes » : conjonction de coordination.',
        explanationWrong: 'Les 7 conjonctions de coordination sont : mais, ou, et, donc, or, ni, car. Ici c\'est « ou ».',
        testTip: 'Liste fermée : mais, ou, et, donc, or, ni, car.'
      },
      {
        type: 'clickword',
        natureId: 'preposition',
        prompt: 'Clique sur la PRÉPOSITION :',
        tokens: ['Une', 'planche', 'à', 'repasser.'],
        correctIndex: 2,
        hint: 'Quel petit mot relie « planche » et « repasser » ?',
        explanationRight: 'Exact ! « à » fait partie de la liste des prépositions (à, dans, par, pour...) et relie deux mots.',
        explanationWrong: '« Une » est un article, « planche » un nom et « repasser » un verbe à l\'infinitif. Le mot de liaison est la préposition « à ».',
        testTip: 'Astuce : « Adam part pour Anvers avec deux cents sous sûrs chez Contre ».'
      },
      {
        type: 'qcm',
        natureId: 'adverbe',
        sentence: 'Il roule vite pour arriver demain.',
        target: 'vite',
        prompt: 'Quelle est la nature de « vite » ?',
        options: ['Adjectif', 'Adverbe', 'Préposition'],
        answer: 1,
        hint: 'Il est invariable et précise la manière de rouler.',
        explanationRight: 'Parfait ! « vite » nuance le verbe « roule » et ne s\'accorde jamais : c\'est un adverbe.',
        explanationWrong: 'Un adjectif s\'accorde avec un nom. Ici « vite » modifie le verbe « roule » de façon invariable : c\'est un adverbe.',
        testTip: 'Modifie un verbe et reste invariable au pluriel = Adverbe.'
      },
      {
        type: 'qcm',
        natureId: 'adverbe',
        sentence: 'Il roule vite pour arriver demain.',
        target: 'demain',
        prompt: 'Quelle est la nature de « demain » ?',
        options: ['Nom commun', 'Préposition', 'Adverbe'],
        answer: 2,
        hint: 'Il précise le moment de manière invariable, sans déterminant.',
        explanationRight: 'Exact ! « demain » nuance le sens du verbe « arriver » (temps) et est invariable : c\'est un adverbe.',
        explanationWrong: 'Il n\'y a pas de déterminant devant « demain » et il n\'introduit pas de complément : c\'est un adverbe de temps.',
        testTip: 'hier, aujourd\'hui, demain, toujours, jamais = Adverbes.'
      },
      {
        type: 'qcm',
        natureId: 'interjection',
        sentence: 'Mince ! Tu n\'as pas pris le pain.',
        target: 'Mince',
        prompt: 'Quelle est la nature de « Mince » ?',
        options: ['Interjection', 'Adverbe', 'Conjonction de coordination'],
        answer: 0,
        hint: 'Il exprime une émotion spontanée, suivi d\'un point d\'exclamation.',
        explanationRight: 'Exact ! « Mince ! » exprime une émotion spontanée (contrariété) : c\'est une interjection.',
        explanationWrong: 'Un adverbe nuance un mot dans la phrase, alors que « Mince ! » est un cri d\'émotion autonome : interjection.',
        testTip: 'ah, oh, zut, hélas, chut, mince (!) = Interjections.'
      },
      {
        type: 'qcm',
        natureId: 'conj_sub',
        sentence: 'Je pense que tu ne devrais pas faire cela !',
        target: 'que',
        prompt: 'Quelle est la nature de « que » ?',
        options: ['Conjonction de coordination', 'Conjonction de subordination', 'Préposition'],
        answer: 1,
        hint: 'Placé après le verbe « pense », il introduit une proposition subordonnée (tu ne devrais pas...).',
        explanationRight: 'Parfait ! « que » relie la proposition principale « Je pense » à la subordonnée « tu ne devrais pas faire cela » : conjonction de subordination.',
        explanationWrong: '« que » n\'est pas dans « mais, ou, et, donc, or, ni, car ». Il introduit une proposition avec un sujet et un verbe : conjonction de subordination.',
        testTip: 'Verbe + que + sujet + verbe = Conjonction de subordination.'
      },
      {
        type: 'qcm',
        natureId: 'preposition',
        sentence: '... avec beaucoup d\'enthousiasme...',
        target: 'avec beaucoup d\'enthousiasme',
        prompt: 'Quel groupe syntaxique est surligné ?',
        options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe prépositionnel (GP)'],
        answer: 2,
        hint: 'Par quelle nature de mot commence ce groupe ?',
        explanationRight: 'Exact ! Ce groupe commence par la préposition « avec » suivie de son complément : c\'est un groupe prépositionnel (GP).',
        explanationWrong: 'Dès qu\'un groupe commence par une préposition (à, de, avec, pour, sans, dans...), c\'est un groupe prépositionnel.',
        testTip: 'Préposition + complément = Groupe prépositionnel (GP).'
      },
      {
        type: 'qcm',
        natureId: 'conj_sub',
        sentence: 'Nous sortirons lorsque la pluie s\'arrêtera.',
        target: 'lorsque',
        prompt: 'Quelle est la nature de « lorsque » ?',
        options: ['Préposition', 'Conjonction de subordination', 'Conjonction de coordination'],
        answer: 1,
        hint: 'Il introduit une proposition subordonnée de temps (sujet + verbe).',
        explanationRight: 'Exact ! « lorsque » fait partie des conjonctions de subordination (que, comme, lorsque, puisque, quand, quoique, si).',
        explanationWrong: 'Une préposition introduit un nom/infinitif, pas une proposition conjuguée. « lorsque » relie deux propositions : conjonction de subordination.',
        testTip: 'que, comme, lorsque, puisque, quand, quoique, si = Conjonctions de subordination.'
      },
      {
        type: 'ardoise',
        natureId: 'conj_coord',
        title: 'Exercice sur ardoise — Les 7 conjonctions de coordination',
        prompt: 'Écris sur ton ardoise les 7 conjonctions de coordination sans oublier l\'orthographe de « ou ».',
        checklist: ['mais', 'ou (sans accent)', 'et', 'donc', 'or', 'ni', 'car'],
        tip: 'Astuce : « Mais où est donc Ornicar ? » (avec « ou » sans accent).'
      },
      {
        type: 'ardoise',
        natureId: 'preposition',
        title: 'Exercice sur ardoise — Prépositions & Subordonnants',
        prompt: 'Écris sur ton ardoise au moins 8 prépositions, puis 5 conjonctions de subordination.',
        checklist: [
          'Prépositions (ex : à, dans, par, pour, en, vers, avec, de, sans, sous, chez, sur, contre)',
          'Conjonctions de subordination (ex : que, comme, lorsque, puisque, quand, quoique, si)'
        ],
        tip: 'Astuce prépositions : « Adam part pour Anvers avec deux cents sous sûrs chez Contre ».'
      }
    ]
  },
  {
    id: 7,
    title: 'Pièges & Homonymes — Partie 1',
    subtitle: 'le/la/les (article vs pronom COD), leur, du/des, ce, plusieurs/deux',
    cards: [
      {
        type: 'memo',
        tag: 'Anti-Pièges 1/2',
        title: 'Un même mot peut changer de nature !',
        body: 'La règle d\'or : regarde TOUJOURS le mot qui suit !\n• Devant un NOM → DÉTERMINANT (Le chien / Leur sac / Ce livre / Deux crayons).\n• Devant un VERBE ou SEUL → PRONOM (Je le regarde / Je leur parle / Ce sont eux / Deux dorment).\n  → Rappel clé : devant un verbe, « le, la, les, l\' » remplacent un nom : ce sont des PRONOMS PERSONNELS (COD) !\n• « du » : de + le = article défini contracté / un peu de = article partitif.',
        tip: 'Ne devine jamais un mot isolé : lis toujours le mot juste après lui !'
      },
      {
        type: 'duel',
        natureId: 'pronom',
        word: 'le',
        sentenceA: 'Le chien joue dans le jardin.',
        sentenceB: 'Je le lui ai déjà répété !',
        prompt: 'Dans quelle phrase « le » est-il un PRONOM PERSONNEL (COD) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Un pronom personnel est placé devant un verbe et remplace un nom ; un article défini est placé devant un nom.',
        explanationRight: 'Exact ! Dans la phrase B, « le » est placé devant le verbe « ai répété » et remplace la chose répétée : c\'est un pronom personnel (COD).',
        explanationWrong: 'Dans la phrase A, « Le » est devant le nom « chien » (article défini). C\'est dans la phrase B qu\'il remplace un nom devant le verbe.',
        testTip: 'le + NOM = Article défini / le + VERBE = Pronom personnel (COD).'
      },
      {
        type: 'duel',
        natureId: 'pronom',
        word: 'la',
        sentenceA: 'Il la regarde avec admiration.',
        sentenceB: 'La voiture rouge arrive.',
        prompt: 'Dans quelle phrase « la » est-il un PRONOM PERSONNEL (COD) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Regarde le mot juste après « la » : un verbe ou un nom ?',
        explanationRight: 'Bravo ! Dans la phrase A, « la » est devant le verbe « regarde » et remplace une personne ou une chose : pronom personnel (COD).',
        explanationWrong: 'Dans la phrase B, « La » accompagne le nom « voiture » (article défini). En A, « la » est devant le verbe « regarde » = pronom personnel.',
        testTip: 'la + VERBE = Pronom personnel (COD).'
      },
      {
        type: 'duel',
        natureId: 'determinant',
        word: 'leur',
        sentenceA: 'Je leur parle de l\'évaluation.',
        sentenceB: 'Leur chien dort tranquillement.',
        prompt: 'Dans quelle phrase « leur » est-il un DÉTERMINANT POSSESSIF ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Le déterminant possessif précède toujours un nom.',
        explanationRight: 'Bravo ! Dans la phrase B, « Leur » précède le nom « chien » (on pourrait le remplacer par « Mon chien ») : déterminant possessif.',
        explanationWrong: 'Dans la phrase A, « leur » est devant le verbe « parle » (remplaçable par « lui ») : c\'est un pronom personnel. Le déterminant est en B.',
        testTip: 'leur + NOM = Déterminant possessif / leur + VERBE (= à eux) = Pronom personnel.'
      },
      {
        type: 'duel',
        natureId: 'determinant',
        word: 'du',
        sentenceA: 'Il parle du contrôle.',
        sentenceB: 'Donne-moi du sel.',
        prompt: 'Dans quelle phrase « du » est-il un ARTICLE PARTITIF ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Essaie de remplacer « du » par « un peu de ».',
        explanationRight: 'Exact ! Dans la phrase B, « du sel » désigne une quantité indénombrable (« un peu de sel ») : article partitif.',
        explanationWrong: 'Dans la phrase A, « parler du contrôle » = « parler de + le contrôle » (article défini contracté). Le partitif est en B.',
        testTip: '« un peu de » marche = Partitif / « de + le » = Défini contracté.'
      },
      {
        type: 'qcm',
        natureId: 'determinant',
        sentence: 'Elle revient des montagnes.',
        target: 'des',
        prompt: 'Ici, « des » est un...',
        options: ['Article indéfini pluriel', 'Article défini contracté (de + les)', 'Article partitif'],
        answer: 1,
        hint: 'On dit « revenir de + les montagnes ».',
        explanationRight: 'Parfait ! « revenir de + les montagnes » se contracte en « des » : c\'est un article défini contracté.',
        explanationWrong: 'Si c\'était un article indéfini pluriel, on pourrait le mettre au singulier avec « une » (« Elle revient une montagne » ne marche pas !). C\'est « de + les » = contracté.',
        testTip: 'Test : mets au singulier. « de la montagne » = contracté / « une montagne » = indéfini.'
      },
      {
        type: 'duel',
        natureId: 'pronom',
        word: 'ce',
        sentenceA: 'Ce crayon est le mien.',
        sentenceB: 'Ce sont mes meilleurs amis.',
        prompt: 'Dans quelle phrase « ce » est-il un PRONOM DÉMONSTRATIF ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Regarde le mot juste après « ce » : un nom ou un verbe ?',
        explanationRight: 'Exact ! Dans la phrase B, « Ce » est suivi du verbe « sont » (il remplace des personnes) : pronom démonstratif.',
        explanationWrong: 'Dans la phrase A, « Ce » accompagne le nom « crayon » : c\'est un déterminant démonstratif. En B, il est devant le verbe « sont » = pronom.',
        testTip: 'ce + NOM = Déterminant démonstratif / ce + VERBE (c\'est, ce sont) = Pronom démonstratif.'
      },
      {
        type: 'duel',
        natureId: 'pronom',
        word: 'plusieurs',
        sentenceA: 'Plusieurs élèves ont compris.',
        sentenceB: 'Plusieurs ont déjà fini.',
        prompt: 'Dans quelle phrase « plusieurs » est-il un PRONOM INDÉFINI ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Le pronom est employé SEUL, sans nom derrière lui.',
        explanationRight: 'Exact ! Dans la phrase B, « Plusieurs » est seul devant le verbe « ont fini » : c\'est un pronom indéfini.',
        explanationWrong: 'Dans la phrase A, « Plusieurs » accompagne le nom « élèves » (déterminant indéfini). En B, il remplace le nom : c\'est un pronom.',
        testTip: 'plusieurs + NOM = Déterminant indéfini / plusieurs SEUL = Pronom indéfini.'
      },
      {
        type: 'duel',
        natureId: 'pronom',
        word: 'deux',
        sentenceA: 'J\'ai trouvé deux crayons.',
        sentenceB: 'Les élèves sont là. Deux n\'ont pas l\'air réveillés.',
        prompt: 'Dans quelle phrase « deux » est-il un PRONOM NUMÉRAL CARDINAL ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Cherche la phrase où « deux » n\'a PAS de nom juste après lui.',
        explanationRight: 'Exact ! Dans la phrase B, « Deux » est seul et reprend « deux élèves » : pronom numéral cardinal.',
        explanationWrong: 'Dans la phrase A, « deux » est suivi du nom « crayons » : c\'est un déterminant numéral cardinal. Le pronom est en B.',
        testTip: 'deux + NOM = Déterminant / deux SEUL = Pronom.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Je les aime beaucoup.',
        target: 'les',
        prompt: 'Quelle est la nature précise de « les » ici ?',
        options: ['Article défini', 'Pronom personnel', 'Déterminant démonstratif'],
        answer: 1,
        hint: 'Regarde le mot juste après « les » : « aime » est un verbe !',
        explanationRight: 'Exact ! Placé devant le verbe « aime », « les » remplace des personnes ou des choses : pronom personnel (COD).',
        explanationWrong: 'Un article défini est toujours devant un nom (« les amis »). Ici « les » est devant le verbe « aime » : c\'est un pronom personnel.',
        testTip: 'les + VERBE = Pronom personnel (COD).'
      },
      {
        type: 'ardoise',
        natureId: 'pronom',
        title: 'Exercice sur ardoise — Pièges « le » et « du »',
        prompt: 'Écris sur ton ardoise : 2 phrases avec « le » (article défini puis pronom personnel COD), puis 2 phrases avec « du » (contracté puis partitif).',
        checklist: [
          '« le » devant un NOM = article défini (ex : Le chien joue.)',
          '« le » devant un VERBE = pronom personnel COD (ex : Je le regarde.)',
          '« du » = de + le = article défini contracté (ex : Il parle du contrôle.)',
          '« du » = un peu de = article partitif (ex : Donne-moi du sel.)'
        ],
        tip: 'Regarde toujours le mot juste après !'
      }
    ]
  },
  {
    id: 8,
    title: 'Pièges & Homonymes — Partie 2',
    subtitle: 'que, qui, quel, en, être/avoir, quand/comme/si — niveau maîtrise',
    cards: [
      {
        type: 'memo',
        tag: 'Anti-Pièges 2/2',
        title: 'Les pièges des mots invariables, relatifs et verbes',
        body: '• « que » : après un NOM = Pronom relatif (Le livre que je lis) / après un VERBE = Conjonction de subordination (Je pense que tu viens) / en début de question = Pronom interrogatif (Que fais-tu ?).\n• « qui » : après un NOM = Pronom relatif / dans une question = Pronom interrogatif.\n• « en » : devant un NOM ou verbe en -ant = Préposition (en train) / devant un VERBE conjugué = Pronom personnel (J\'en parle).\n• « être / avoir » : + participe passé = Auxiliaire / seul = Verbe d\'état ou d\'action.',
        tip: 'Pour « que », regarde toujours le mot qui est juste AVANT lui (nom ou verbe) !'
      },
      {
        type: 'duel',
        natureId: 'conj_sub',
        word: 'que',
        sentenceA: 'Le livre que tu lis est passionnant.',
        sentenceB: 'Je pense que tu ne devrais pas faire cela !',
        prompt: 'Dans quelle phrase « que » est-il une CONJONCTION DE SUBORDINATION ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Regarde le mot placé juste AVANT « que » : un nom ou un verbe ?',
        explanationRight: 'Exact ! Dans la phrase B, « que » suit le verbe « pense » (aucun nom repris) : c\'est une conjonction de subordination.',
        explanationWrong: 'Dans la phrase A, « que » suit le nom « livre » qu\'il reprend (pronom relatif). La conjonction de subordination suit le verbe « pense » (phrase B).',
        testTip: 'NOM + que = Pronom relatif / VERBE + que = Conjonction de subordination.'
      },
      {
        type: 'qcm',
        natureId: 'pronom',
        sentence: 'Que fais-tu ce week-end ?',
        target: 'Que',
        prompt: 'Quelle est la nature précise de « Que » ici ?',
        options: ['Pronom relatif', 'Pronom interrogatif', 'Conjonction de subordination'],
        answer: 1,
        hint: 'Il démarre une question et remplace la chose que tu fais.',
        explanationRight: 'Parfait ! « Que » pose une question en remplaçant un nom inconnu : c\'est un pronom interrogatif.',
        explanationWrong: 'Il n\'y a ni nom avant (pas relatif) ni verbe principal avant (pas subordination). Il sert à poser la question : pronom interrogatif.',
        testTip: 'Que + question (?) = Pronom interrogatif.'
      },
      {
        type: 'duel',
        natureId: 'pronom',
        word: 'qui',
        sentenceA: 'L\'homme qui t\'a parlé est mon frère.',
        sentenceB: 'Qui veut prendre sa douche ?',
        prompt: 'Dans quelle phrase « qui » est-il un PRONOM RELATIF ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Le pronom relatif a toujours un antécédent (un nom) juste avant lui.',
        explanationRight: 'Exact ! Dans la phrase A, « qui » reprend le nom « L\'homme » : c\'est un pronom relatif.',
        explanationWrong: 'Dans la phrase B, « Qui » pose une question sans nom avant lui (pronom interrogatif). Le pronom relatif est en A.',
        testTip: 'Antécédent (nom) + qui = Pronom relatif.'
      },
      {
        type: 'duel',
        natureId: 'determinant',
        word: 'quel',
        sentenceA: 'Je me demande quel âge il a.',
        sentenceB: 'Quel beau paysage !',
        prompt: 'Dans quelle phrase « quel » est-il un DÉTERMINANT EXCLAMATIF ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'L\'une pose une question indirecte, l\'autre exprime l\'admiration (!).',
        explanationRight: 'Exact ! Dans la phrase B, « Quel » exprime une émotion forte devant « paysage » (!) : déterminant exclamatif.',
        explanationWrong: 'Dans la phrase A, « Je me demande... » est une interrogation indirecte (déterminant interrogatif). L\'exclamatif est en B.',
        testTip: 'Phrase exclamative (!) = Déterminant exclamatif.'
      },
      {
        type: 'duel',
        natureId: 'preposition',
        word: 'en',
        sentenceA: 'Il voyage en train.',
        sentenceB: 'J\'en parle souvent avec lui.',
        prompt: 'Dans quelle phrase « en » est-il une PRÉPOSITION ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'La préposition introduit un nom (« train ») ; le pronom personnel se place devant un verbe (« parle »).',
        explanationRight: 'Bravo ! Dans la phrase A, « en » introduit le nom « train » (groupe prépositionnel) : c\'est une préposition.',
        explanationWrong: 'Dans la phrase B, « en » est devant le verbe « parle » et remplace « de cela » : c\'est un pronom personnel. La préposition est en A.',
        testTip: 'en + NOM = Préposition / en + VERBE = Pronom personnel.'
      },
      {
        type: 'duel',
        natureId: 'verbe',
        word: 'est',
        sentenceA: 'Il est très content de son succès.',
        sentenceB: 'Il est arrivé dixième.',
        prompt: 'Dans quelle phrase « est » est-il un AUXILIAIRE ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Un auxiliaire est suivi d\'un participe passé.',
        explanationRight: 'Exact ! Dans la phrase B, « est » est suivi du participe passé « arrivé » (passé composé) : c\'est l\'auxiliaire être.',
        explanationWrong: 'Dans la phrase A, « est » est suivi de l\'adjectif « content » (verbe d\'état). L\'auxiliaire est suivi d\'un participe passé (phrase B).',
        testTip: 'est + adjectif = Verbe d\'état / est + participe passé = Auxiliaire.'
      },
      {
        type: 'duel',
        natureId: 'verbe',
        word: 'ai',
        sentenceA: 'J\'ai acheté une nouvelle maison.',
        sentenceB: 'J\'ai deux crayons dans ma trousse.',
        prompt: 'Dans quelle phrase « ai » est-il un VERBE D\'ACTION (et non un auxiliaire) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Cherche la phrase où « ai » n\'est PAS suivi d\'un participe passé.',
        explanationRight: 'Exact ! Dans la phrase B, « ai » (posséder) est employé seul sans participe passé : c\'est un verbe d\'action.',
        explanationWrong: 'Dans la phrase A, « ai » est suivi du participe passé « acheté » (auxiliaire). En B, « ai » est le seul verbe de la phrase.',
        testTip: 'avoir seul (sans participe passé) = Verbe d\'action.'
      },
      {
        type: 'qcm',
        natureId: 'conj_sub',
        sentence: 'Nous partirons quand tu seras prêt.',
        target: 'quand',
        prompt: 'Quelle est la nature de « quand » dans cette phrase ?',
        options: ['Conjonction de subordination', 'Préposition', 'Conjonction de coordination'],
        answer: 0,
        hint: 'Il relie deux propositions et figure dans la liste de ta fiche.',
        explanationRight: 'Exact ! « quand » introduit la proposition subordonnée « tu seras prêt » : conjonction de subordination.',
        explanationWrong: '« quand » est suivi d\'un sujet + verbe (« tu seras ») et fait partie de la liste : que, comme, lorsque, puisque, quand, quoique, si.',
        testTip: 'quand + sujet + verbe = Conjonction de subordination.'
      },
      {
        type: 'ardoise',
        natureId: 'conj_sub',
        title: 'Exercice sur ardoise — Défi « que »',
        prompt: 'Écris sur ton ardoise 2 phrases avec « que » : une fois pronom relatif, une fois conjonction de subordination.',
        checklist: [
          'Pronom relatif : « que » juste après un NOM (ex : Le film que j\'ai vu.)',
          'Conjonction de subordination : « que » juste après un VERBE (ex : Je pense que tu vas réussir.)'
        ],
        tip: 'Pour « que », regarde toujours le mot juste AVANT : nom ou verbe.'
      },
      {
        type: 'ardoise',
        natureId: 'verbe',
        title: 'Exercice sur ardoise — Piège « être / avoir »',
        prompt: 'Écris sur ton ardoise 2 phrases avec « est » : une fois verbe d\'état, une fois auxiliaire.',
        checklist: [
          'Verbe d\'état : « est » suivi d\'un adjectif ou nom (ex : Il est content.)',
          'Auxiliaire : « est » suivi d\'un participe passé (ex : Il est arrivé.)'
        ],
        tip: 'être / avoir + participe passé = Auxiliaire.'
      }
    ]
  }
];

// ============================================================================
// 3. BANQUES D'EXAMEN /20 — 10 NATURES (SÉRIE 1 & SÉRIE 2)
// ============================================================================

const EXAM_BANK_L1 = [
  { natureId: 'determinant', sentence: 'Le chien joue.', target: 'Le', options: ['Déterminant', 'Pronom', 'Nom', 'Adjectif'], answer: 0, hint: 'Placé devant le nom « chien ».', expRight: '« Le » précède le nom « chien » : c\'est un déterminant (article défini).', expWrong: 'Un mot placé juste devant un nom pour l\'introduire est un déterminant, pas un pronom.', testTip: 'le + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Un chien joue.', target: 'Un', options: ['Pronom', 'Déterminant', 'Préposition', 'Adverbe'], answer: 1, hint: 'Il accompagne le nom « chien ».', expRight: '« Un » introduit le nom « chien » : c\'est un déterminant (article indéfini).', expWrong: '« Un » est suivi d\'un nom : c\'est un déterminant.', testTip: 'un/une/des + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Il parle du contrôle.', target: 'du', options: ['Préposition', 'Déterminant', 'Pronom', 'Conjonction de coordination'], answer: 1, hint: '« du » = de + le devant un nom.', expRight: '« du » est un article défini contracté, qui appartient à la classe des déterminants.', expWrong: 'Même s\'il contient « de », « du » est classé dans les articles (donc déterminant).', testTip: 'du, au, aux + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Donne-moi du sel.', target: 'du', options: ['Déterminant', 'Adverbe', 'Nom', 'Pronom'], answer: 0, hint: 'Il introduit une quantité indénombrable.', expRight: '« du » est un article partitif, donc un déterminant.', expWrong: '« du » introduit le nom « sel » : c\'est un déterminant.', testTip: 'du (= un peu de) + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Voici ma sœur.', target: 'ma', options: ['Pronom', 'Adjectif', 'Déterminant', 'Nom'], answer: 2, hint: 'Il précède le nom « sœur ».', expRight: '« ma » précède le nom « sœur » : c\'est un déterminant (possessif).', expWrong: 'Un mot devant un nom qui indique l\'appartenance est un déterminant.', testTip: 'mon/ma/mes + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Cette voiture m\'appartient.', target: 'Cette', options: ['Pronom', 'Déterminant', 'Adjectif', 'Adverbe'], answer: 1, hint: 'Il accompagne le nom « voiture ».', expRight: '« Cette » précède le nom « voiture » : c\'est un déterminant (démonstratif).', expWrong: 'Suivi du nom « voiture », « Cette » est un déterminant.', testTip: 'ce/cet/cette/ces + NOM = Déterminant.' },
  { natureId: 'nom', sentence: 'Jean fête Noël.', target: 'Jean', options: ['Pronom', 'Adjectif', 'Nom', 'Déterminant'], answer: 2, hint: 'Désigne une personne unique avec une majuscule.', expRight: '« Jean » est un nom (nom propre).', expWrong: 'Un prénom avec majuscule est un nom propre, donc un nom.', testTip: 'Personne unique + majuscule = Nom.' },
  { natureId: 'nom', sentence: 'J\'ai acheté une table.', target: 'table', options: ['Adjectif', 'Nom', 'Verbe', 'Adverbe'], answer: 1, hint: 'Précédé de l\'article « une ».', expRight: '« table » est un nom (nom commun).', expWrong: 'Précédé du déterminant « une », « table » désigne un objet : c\'est un nom.', testTip: 'Déterminant + objet = Nom.' },
  { natureId: 'adjectif', sentence: 'Une voiture rouge.', target: 'rouge', options: ['Nom', 'Adverbe', 'Adjectif', 'Déterminant'], answer: 2, hint: 'Caractérise le nom « voiture ».', expRight: '« rouge » caractérise le nom « voiture » : c\'est un adjectif.', expWrong: 'Un mot qui caractérise un nom et s\'accorde avec lui est un adjectif.', testTip: 'On peut dire « très rouge » = Adjectif.' },
  { natureId: 'adjectif', sentence: 'J\'ai acheté une nouvelle maison.', target: 'nouvelle', options: ['Adjectif', 'Pronom', 'Déterminant', 'Nom'], answer: 0, hint: 'Caractérise le nom « maison ».', expRight: '« nouvelle » caractérise le nom « maison » et s\'accorde avec lui : c\'est un adjectif.', expWrong: 'Un mot qui précise comment est la maison et s\'accorde au féminin est un adjectif.', testTip: 'Caractérise un nom + s\'accorde = Adjectif.' },
  { natureId: 'pronom', sentence: 'Je le lui ai déjà répété !', target: 'le', options: ['Déterminant', 'Pronom', 'Préposition', 'Adverbe'], answer: 1, hint: 'Placé devant un verbe, il remplace une chose.', expRight: 'Placé devant un verbe, « le » remplace un nom : c\'est un pronom personnel (COD).', expWrong: 'Un déterminant est devant un nom. Ici « le » est devant le verbe : c\'est un pronom.', testTip: 'le + VERBE = Pronom.' },
  { natureId: 'pronom', sentence: 'Ce crayon est le mien.', target: 'le mien', options: ['Adjectif', 'Déterminant', 'Pronom', 'Nom'], answer: 2, hint: 'Il remplace « mon crayon ».', expRight: '« le mien » remplace « mon crayon » : c\'est un pronom (possessif).', expWrong: 'Avec l\'article « le », « le mien » remplace un nom : c\'est un pronom.', testTip: 'le mien / la mienne = Pronom.' },
  { natureId: 'pronom', sentence: 'Je préfère celle-ci.', target: 'celle-ci', options: ['Déterminant', 'Pronom', 'Adjectif', 'Adverbe'], answer: 1, hint: 'Il remplace un objet précis.', expRight: '« celle-ci » remplace un nom en particulier : c\'est un pronom.', expWrong: 'Il n\'y a pas de nom après « celle-ci » : il remplace le nom, c\'est un pronom.', testTip: 'celui-ci / celle-ci = Pronom.' },
  { natureId: 'pronom', sentence: 'L\'homme qui t\'a parlé est mon frère.', target: 'qui', options: ['Conjonction de subordination', 'Pronom', 'Préposition', 'Déterminant'], answer: 1, hint: 'Il reprend le nom « L\'homme » juste avant.', expRight: '« qui » reprend « L\'homme » : c\'est un pronom (relatif).', expWrong: 'Un mot qui reprend un nom juste avant lui est un pronom relatif.', testTip: 'NOM + qui = Pronom.' },
  { natureId: 'pronom', sentence: 'Qui veut prendre sa douche ?', target: 'Qui', options: ['Déterminant', 'Pronom', 'Adverbe', 'Interjection'], answer: 1, hint: 'Il remplace la personne recherchée dans la question.', expRight: '« Qui » renvoie à une personne inconnue : c\'est un pronom (interrogatif).', expWrong: '« Qui » est sujet du verbe « veut » et remplace une personne : c\'est un pronom.', testTip: 'Qui + verbe (?) = Pronom.' },
  { natureId: 'pronom', sentence: 'Chacun est concerné par le cours !', target: 'Chacun', options: ['Pronom', 'Déterminant', 'Nom', 'Adverbe'], answer: 0, hint: 'Employé seul devant le verbe.', expRight: '« Chacun » s\'emploie seul devant le verbe : c\'est un pronom (indéfini).', expWrong: 'Sans nom après lui, « Chacun » est un pronom.', testTip: 'Chacun + verbe = Pronom.' },
  { natureId: 'verbe', sentence: 'J\'ai l\'air malade.', target: 'ai l\'air', options: ['Adjectif', 'Nom', 'Verbe', 'Adverbe'], answer: 2, hint: 'On peut le conjuguer (j\'avais l\'air).', expRight: '« avoir l\'air » est un verbe (d\'état).', expWrong: 'On peut le conjuguer au passé ou au futur : c\'est un verbe.', testTip: 'Remplaçable par « suis » = Verbe.' },
  { natureId: 'verbe', sentence: 'Cet enfant joue beaucoup.', target: 'joue', options: ['Nom', 'Verbe', 'Adjectif', 'Adverbe'], answer: 1, hint: 'On peut l\'encadrer par « ne ... pas ».', expRight: '« joue » se conjugue et exprime une action : c\'est un verbe.', expWrong: 'On peut dire « ne joue pas » : c\'est un verbe.', testTip: 'ne ... pas = Verbe.' },
  { natureId: 'verbe', sentence: 'J\'ai acheté une nouvelle maison.', target: 'ai', options: ['Verbe', 'Pronom', 'Préposition', 'Déterminant'], answer: 0, hint: 'C\'est l\'auxiliaire avoir.', expRight: '« ai » est un auxiliaire, qui appartient à la classe des verbes.', expWrong: 'Les auxiliaires être et avoir appartiennent à la nature « Verbe ».', testTip: 'Auxiliaire = Verbe.' },
  { natureId: 'conj_coord', sentence: 'Veux-tu du riz ou des pâtes ?', target: 'ou', options: ['Préposition', 'Conjonction de coordination', 'Conjonction de subordination', 'Adverbe'], answer: 1, hint: 'Pense à « Mais où est donc Ornicar ? ».', expRight: '« ou » fait partie des 7 conjonctions de coordination.', expWrong: 'Retiens la liste exacte : mais, ou, et, donc, or, ni, car.', testTip: 'mais, ou, et, donc, or, ni, car = Conj. de coordination.' },
  { natureId: 'adverbe', sentence: 'Il roule vite pour arriver demain.', target: 'vite', options: ['Adjectif', 'Adverbe', 'Préposition', 'Verbe'], answer: 1, hint: 'Invariable, nuance le verbe « roule ».', expRight: '« vite » est invariable et nuance le verbe : c\'est un adverbe.', expWrong: 'Il ne s\'accorde jamais et modifie un verbe : c\'est un adverbe.', testTip: 'Modifie un verbe + invariable = Adverbe.' },
  { natureId: 'adverbe', sentence: 'Il roule vite pour arriver demain.', target: 'demain', options: ['Nom', 'Préposition', 'Adverbe', 'Conjonction de coordination'], answer: 2, hint: 'Précise le temps sans déterminant.', expRight: '« demain » précise le temps de manière invariable : c\'est un adverbe.', expWrong: 'Sans déterminant, « demain » nuance le verbe : c\'est un adverbe.', testTip: 'hier, aujourd\'hui, demain = Adverbes.' },
  { natureId: 'preposition', sentence: 'Une planche à repasser.', target: 'à', options: ['Préposition', 'Conjonction de coordination', 'Adverbe', 'Déterminant'], answer: 0, hint: 'Relie « planche » et « repasser ».', expRight: '« à » relie deux mots : c\'est une préposition.', expWrong: '« à » fait partie de « à, dans, par, pour, en, vers, avec, de, sans, sous... ».', testTip: 'à, dans, par, pour... = Préposition.' },
  { natureId: 'interjection', sentence: 'Mince ! Tu n\'as pas pris le pain.', target: 'Mince', options: ['Adverbe', 'Adjectif', 'Interjection', 'Nom'], answer: 2, hint: 'Exprime une émotion spontanée (!).', expRight: '« Mince » exprime une émotion spontanée : c\'est une interjection.', expWrong: 'Un mot autonome exprimant une émotion (!) est une interjection.', testTip: 'ah, oh, zut, hélas, chut, mince = Interjection.' },
  { natureId: 'conj_sub', sentence: 'Je pense que tu ne devrais pas faire cela !', target: 'que', options: ['Pronom', 'Conjonction de subordination', 'Préposition', 'Conjonction de coordination'], answer: 1, hint: 'Placé après le verbe « pense ».', expRight: 'Placé après le verbe « pense », « que » introduit une subordonnée : conjonction de subordination.', expWrong: '« que » ne reprend pas un nom ici, il suit le verbe « pense » : conjonction de subordination.', testTip: 'VERBE + que = Conjonction de subordination.' }
];

const EXAM_BANK_L2 = [
  { natureId: 'determinant', sentence: 'Il parle du contrôle.', target: 'du', options: ['Article partitif', 'Article défini contracté', 'Article indéfini', 'Préposition'], answer: 1, hint: 'Essaie « parler de + le contrôle ».', expRight: '« du » = de + le : article défini contracté.', expWrong: 'On ne peut pas dire « un peu de contrôle ». C\'est la contraction de « de + le ».', testTip: 'de + le = Article défini contracté.' },
  { natureId: 'determinant', sentence: 'Donne-moi du sel.', target: 'du', options: ['Article défini contracté', 'Article partitif', 'Article indéfini', 'Déterminant indéfini'], answer: 1, hint: 'Le sel est indénombrable.', expRight: 'Quantité indénombrable (« un peu de sel ») : article partitif.', expWrong: 'On ne peut pas compter le sel : c\'est un article partitif.', testTip: '« un peu de » = Article partitif.' },
  { natureId: 'determinant', sentence: 'Certaines personnes me comprennent.', target: 'Certaines', options: ['Déterminant indéfini', 'Pronom indéfini', 'Article indéfini', 'Adjectif'], answer: 0, hint: 'Devant le nom « personnes », autre que un/une/des.', expRight: 'Accompagne « personnes » sans le préciser : déterminant indéfini.', expWrong: 'Suivi d\'un nom, c\'est un déterminant (pas un pronom) et ce n\'est pas un/une/des.', testTip: 'certain(es), plusieurs, chaque + NOM = Déterminant indéfini.' },
  { natureId: 'determinant', sentence: 'J\'ai trouvé deux crayons.', target: 'deux', options: ['Déterminant numéral cardinal', 'Déterminant numéral ordinal', 'Pronom numéral cardinal', 'Déterminant indéfini'], answer: 0, hint: 'Un nombre devant un nom.', expRight: 'Indique un nombre devant le nom « crayons » : déterminant numéral cardinal.', expWrong: 'Suivi du nom « crayons », c\'est un déterminant ; comme il indique une quantité, il est cardinal.', testTip: 'Nombre + NOM = Déterminant numéral cardinal.' },
  { natureId: 'determinant', sentence: 'Le dixième coureur.', target: 'dixième', options: ['Déterminant numéral cardinal', 'Déterminant numéral ordinal', 'Pronom numéral ordinal', 'Adjectif'], answer: 1, hint: 'Un ordre devant un nom.', expRight: 'Indique un ordre devant le nom « coureur » : déterminant numéral ordinal.', expWrong: 'Suivi du nom « coureur » et indiquant un classement : déterminant numéral ordinal.', testTip: 'Ordre + NOM = Déterminant numéral ordinal.' },
  { natureId: 'determinant', sentence: 'Je me demande quel âge il a.', target: 'quel', options: ['Déterminant exclamatif', 'Déterminant interrogatif', 'Pronom interrogatif', 'Pronom relatif'], answer: 1, hint: 'Question indirecte devant « âge ».', expRight: 'Interrogation indirecte devant « âge » : déterminant interrogatif.', expWrong: 'Devant le nom « âge » dans une question indirecte, c\'est un déterminant interrogatif.', testTip: 'Je me demande quel + NOM = Déterminant interrogatif.' },
  { natureId: 'determinant', sentence: 'Quelle merveilleuse surprise !', target: 'Quelle', options: ['Déterminant interrogatif', 'Déterminant exclamatif', 'Interjection', 'Pronom interrogatif'], answer: 1, hint: 'Phrase exclamative (!) devant un nom.', expRight: 'Phrase exclamative devant « surprise » : déterminant exclamatif.', expWrong: 'Avec le point d\'exclamation devant un nom, c\'est un déterminant exclamatif.', testTip: 'quel + NOM + (!) = Déterminant exclamatif.' },
  { natureId: 'adjectif', sentence: '... très content de son succès...', target: 'très content de son succès', options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe verbal (GV)', 'Groupe prépositionnel (GP)'], answer: 1, hint: 'Le noyau est l\'adjectif « content ».', expRight: 'Organisé autour de l\'adjectif noyau « content » : groupe adjectival (GAdj).', expWrong: 'Le mot central indispensable est l\'adjectif « content » : groupe adjectival.', testTip: 'Noyau = adjectif = GAdj.' },
  { natureId: 'pronom', sentence: 'Je le lui ai déjà répété !', target: 'le', options: ['Article défini', 'Pronom personnel', 'Pronom démonstratif', 'Déterminant démonstratif'], answer: 1, hint: 'Placé devant un verbe.', expRight: 'Placé devant un verbe, il remplace une chose : pronom personnel (COD).', expWrong: 'Un article défini est devant un nom. Devant un verbe, « le » est un pronom personnel.', testTip: 'le + VERBE = Pronom personnel (COD).' },
  { natureId: 'pronom', sentence: 'Je leur parle souvent.', target: 'leur', options: ['Déterminant possessif', 'Pronom personnel', 'Pronom possessif', 'Pronom indéfini'], answer: 1, hint: 'Placé devant le verbe « parle » (= à eux).', expRight: 'Devant un verbe et remplaçable par « lui », « leur » est un pronom personnel.', expWrong: 'Le déterminant possessif est devant un nom (« leur chien »). Devant un verbe, c\'est un pronom personnel.', testTip: 'leur + VERBE = Pronom personnel.' },
  { natureId: 'pronom', sentence: 'Ce crayon est le mien.', target: 'le mien', options: ['Adjectif', 'Déterminant possessif', 'Pronom possessif', 'Pronom démonstratif'], answer: 2, hint: 'Avec l\'article « le », remplace « mon crayon ».', expRight: 'Remplace « mon crayon » avec l\'article « le » : pronom possessif.', expWrong: 'Avec l\'article « le », il remplace tout le groupe nominal : pronom possessif.', testTip: 'le mien = Pronom possessif.' },
  { natureId: 'pronom', sentence: 'Je préfère celle-ci.', target: 'celle-ci', options: ['Déterminant démonstratif', 'Pronom démonstratif', 'Pronom personnel', 'Pronom indéfini'], answer: 1, hint: 'Remplace un nom en particulier.', expRight: 'Remplace un nom en particulier : pronom démonstratif.', expWrong: 'Il n\'y a pas de nom après « celle-ci » : c\'est un pronom démonstratif.', testTip: 'celui-ci / celle-ci = Pronom démonstratif.' },
  { natureId: 'pronom', sentence: 'L\'homme qui t\'a parlé est mon frère.', target: 'qui', options: ['Pronom interrogatif', 'Pronom relatif', 'Conjonction de subordination', 'Pronom indéfini'], answer: 1, hint: 'Juste après le nom « L\'homme ».', expRight: 'Reprend l\'antécédent « L\'homme » : pronom relatif.', expWrong: 'Il ne pose pas de question et reprend le nom juste avant : pronom relatif.', testTip: 'NOM + qui = Pronom relatif.' },
  { natureId: 'pronom', sentence: 'Qui veut prendre sa douche ?', target: 'Qui', options: ['Pronom relatif', 'Pronom interrogatif', 'Déterminant interrogatif', 'Pronom indéfini'], answer: 1, hint: 'Pose une question sans antécédent.', expRight: 'Pose une question en remplaçant un nom : pronom interrogatif.', expWrong: 'Pas de nom avant lui + point d\'interrogation : pronom interrogatif.', testTip: 'Qui + verbe (?) = Pronom interrogatif.' },
  { natureId: 'pronom', sentence: 'Chacun est concerné par le cours !', target: 'Chacun', options: ['Déterminant indéfini', 'Pronom indéfini', 'Pronom personnel', 'Pronom démonstratif'], answer: 1, hint: 'Seul devant le verbe.', expRight: 'S\'emploie seul sans nom après lui : pronom indéfini.', expWrong: 'Sans nom derrière lui, c\'est un pronom indéfini.', testTip: 'Chacun SEUL = Pronom indéfini.' },
  { natureId: 'pronom', sentence: 'Les élèves sont là. Deux n\'ont pas l\'air réveillés.', target: 'Deux', options: ['Déterminant numéral cardinal', 'Pronom numéral cardinal', 'Pronom numéral ordinal', 'Pronom indéfini'], answer: 1, hint: 'Pas de nom après « Deux ».', expRight: 'Reprend une quantité sans nom après lui : pronom numéral cardinal.', expWrong: 'Sans nom derrière lui, « Deux » remplace « deux élèves » : pronom numéral cardinal.', testTip: 'Nombre SEUL = Pronom numéral cardinal.' },
  { natureId: 'pronom', sentence: 'Il est arrivé dixième.', target: 'dixième', options: ['Déterminant numéral ordinal', 'Pronom numéral ordinal', 'Adjectif', 'Adverbe'], answer: 1, hint: 'Classement sans nom après lui.', expRight: 'Renvoie à un classement sans nom après lui : pronom numéral ordinal.', expWrong: 'Sans nom après lui, « dixième » est un pronom numéral ordinal.', testTip: 'Rang SEUL = Pronom numéral ordinal.' },
  { natureId: 'verbe', sentence: 'J\'ai l\'air malade.', target: 'ai l\'air', options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire', 'Groupe verbal'], answer: 1, hint: 'Remplaçable par « suis ».', expRight: '« avoir l\'air » exprime un état : verbe d\'état.', expWrong: 'Il relie le sujet à l\'attribut « malade » : verbe d\'état.', testTip: 'Remplaçable par être = Verbe d\'état.' },
  { natureId: 'verbe', sentence: 'J\'ai acheté une nouvelle maison.', target: 'ai', options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire', 'Pronom personnel'], answer: 2, hint: 'Suivi du participe passé « acheté ».', expRight: 'Suivi du participe passé « acheté » : auxiliaire.', expWrong: '« avoir » suivi d\'un participe passé est toujours un auxiliaire.', testTip: 'avoir + participe passé = Auxiliaire.' },
  { natureId: 'nom', sentence: '... le grand chien de mon voisin...', target: 'le grand chien de mon voisin', options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe verbal (GV)', 'Groupe prépositionnel (GP)'], answer: 0, hint: 'Le mot noyau est le nom « chien ».', expRight: 'Organisé autour du nom noyau « chien » : groupe nominal.', expWrong: 'Le mot central indispensable est le nom « chien » : GN.', testTip: 'Noyau = nom = GN.' },
  { natureId: 'preposition', sentence: '... avec beaucoup d\'enthousiasme...', target: 'avec beaucoup d\'enthousiasme', options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe verbal (GV)', 'Groupe prépositionnel (GP)'], answer: 3, hint: 'Commence par la préposition « avec ».', expRight: 'Commence par la préposition « avec » : groupe prépositionnel.', expWrong: 'Un groupe introduit par une préposition est un groupe prépositionnel.', testTip: 'Préposition + complément = GP.' },
  { natureId: 'conj_sub', sentence: 'Je pense que tu ne devrais pas faire cela !', target: 'que', options: ['Pronom relatif', 'Pronom interrogatif', 'Conjonction de subordination', 'Conjonction de coordination'], answer: 2, hint: 'Placé après le verbe « pense ».', expRight: 'Placé après le verbe « pense » : conjonction de subordination.', expWrong: 'Un pronom relatif suit un nom. Après un verbe, « que » est une conjonction de subordination.', testTip: 'VERBE + que = Conjonction de subordination.' },
  { natureId: 'pronom', sentence: 'Le film que nous avons vu était génial.', target: 'que', options: ['Conjonction de subordination', 'Pronom relatif', 'Pronom interrogatif', 'Pronom personnel'], answer: 1, hint: 'Placé juste après le nom « film ».', expRight: 'Reprend le nom « film » (antécédent) : pronom relatif.', expWrong: 'Juste après un nom qu\'il reprend, « que » est un pronom relatif.', testTip: 'NOM + que = Pronom relatif.' },
  { natureId: 'pronom', sentence: 'J\'en ai parlé au professeur.', target: 'en', options: ['Préposition', 'Pronom personnel', 'Adverbe', 'Conjonction de subordination'], answer: 1, hint: 'Placé devant le verbe « ai parlé ».', expRight: 'Placé devant un verbe (= de cela), « en » est un pronom personnel.', expWrong: 'Une préposition introduit un nom (« en France »). Devant un verbe, « en » est un pronom personnel.', testTip: 'en + VERBE = Pronom personnel.' }
];

const EXAM_BANK_L1_S2 = [
  { natureId: 'determinant', sentence: 'Ces cahiers sont bien rangés.', target: 'Ces', options: ['Pronom', 'Déterminant', 'Adjectif', 'Adverbe'], answer: 1, hint: 'Placé juste devant le nom « cahiers ».', expRight: '« Ces » accompagne le nom « cahiers » : c\'est un déterminant (démonstratif).', expWrong: 'Devant un nom, « ces » est un déterminant, pas un pronom.', testTip: 'ces + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Chaque élève prépare son exposé.', target: 'Chaque', options: ['Déterminant', 'Pronom', 'Adverbe', 'Préposition'], answer: 0, hint: 'Il précède le nom « élève ».', expRight: '« Chaque » précède toujours un nom : c\'est un déterminant (indéfini).', expWrong: '« Chaque » ne s\'emploie jamais seul : devant un nom, c\'est un déterminant.', testTip: 'chaque + NOM = Déterminant.' },
  { natureId: 'determinant', sentence: 'Nous allons au cinéma ce soir.', target: 'au', options: ['Préposition', 'Déterminant', 'Conjonction de coordination', 'Adverbe'], answer: 1, hint: '« au » = à + le devant le nom « cinéma ».', expRight: '« au » est un article défini contracté, classé parmi les déterminants.', expWrong: '« au » contracte « à + le » devant un nom : c\'est un déterminant.', testTip: 'au / aux / du + NOM = Déterminant.' },
  { natureId: 'nom', sentence: 'La Bretagne attire de nombreux visiteurs.', target: 'Bretagne', options: ['Adjectif', 'Nom', 'Pronom', 'Verbe'], answer: 1, hint: 'Désigne une région unique avec une majuscule.', expRight: '« Bretagne » est un nom (nom propre).', expWrong: 'Un lieu unique avec majuscule est un nom propre, donc un nom.', testTip: 'Lieu unique + majuscule = Nom.' },
  { natureId: 'nom', sentence: 'Son courage force le respect.', target: 'courage', options: ['Adjectif', 'Verbe', 'Nom', 'Adverbe'], answer: 2, hint: 'Précédé du déterminant possessif « Son ».', expRight: 'Précédé du déterminant « Son », « courage » désigne une qualité/idée : c\'est un nom.', expWrong: 'Un mot précédé d\'un déterminant (« Son ») est le noyau d\'un GN : c\'est un nom.', testTip: 'Déterminant + idée abstraite = Nom.' },
  { natureId: 'adjectif', sentence: 'Un vent glacial souffle depuis l\'aube.', target: 'glacial', options: ['Nom', 'Adverbe', 'Adjectif', 'Verbe'], answer: 2, hint: 'Caractérise le nom « vent » et s\'accorde au féminin (« glaciale »).', expRight: '« glacial » caractérise le nom « vent » et varie en genre et en nombre : c\'est un adjectif.', expWrong: 'Il s\'accorde avec le nom « vent » (une brise glaciale) : c\'est un adjectif.', testTip: 'S\'accorde avec un nom = Adjectif.' },
  { natureId: 'adjectif', sentence: 'Les exercices paraissent simples aujourd\'hui.', target: 'simples', options: ['Adverbe', 'Adjectif', 'Nom', 'Déterminant'], answer: 1, hint: 'S\'accorde au pluriel avec « Les exercices ».', expRight: '« simples » caractérise le sujet « Les exercices » après le verbe d\'état « paraissent » : c\'est un adjectif.', expWrong: 'Un adverbe serait invariable (jamais de -s). « simples » s\'accorde : c\'est un adjectif.', testTip: 'Verbe d\'état + mot accordé = Adjectif.' },
  { natureId: 'pronom', sentence: 'Elle nous racontera son voyage demain.', target: 'nous', options: ['Déterminant', 'Pronom', 'Préposition', 'Conjonction de coordination'], answer: 1, hint: 'Renvoie à des personnes devant le verbe « racontera ».', expRight: '« nous » désigne des personnes devant le verbe : c\'est un pronom (personnel).', expWrong: 'Placé devant un verbe pour désigner des personnes, « nous » est un pronom.', testTip: 'je, tu, il, nous, vous, ils = Pronoms.' },
  { natureId: 'pronom', sentence: 'J\'ai oublié mes clés, prête-moi les tiennes.', target: 'les tiennes', options: ['Déterminant', 'Adjectif', 'Pronom', 'Nom'], answer: 2, hint: 'Remplace « tes clés ».', expRight: '« les tiennes » remplace le groupe nominal « tes clés » : c\'est un pronom (possessif).', expWrong: 'Il n\'y a pas de nom derrière « les tiennes » : il remplace un nom, donc c\'est un pronom.', testTip: 'le mien / les tiennes = Pronom.' },
  { natureId: 'pronom', sentence: 'C\'est le roman dont je t\'ai parlé.', target: 'dont', options: ['Préposition', 'Conjonction de subordination', 'Pronom', 'Adverbe'], answer: 2, hint: 'Reprend le nom « roman » juste avant lui.', expRight: '« dont » reprend l\'antécédent « roman » : c\'est un pronom (relatif).', expWrong: '« qui, que, dont, où » après un nom antécédent sont des pronoms relatifs.', testTip: 'NOM + dont = Pronom.' },
  { natureId: 'pronom', sentence: 'Personne n\'a encore ouvert cette lettre.', target: 'Personne', options: ['Nom', 'Pronom', 'Adverbe', 'Déterminant'], answer: 1, hint: 'Sans déterminant devant lui, sujet du verbe « a ouvert ».', expRight: 'Sans déterminant, « Personne » renvoie à un être non précisé : c\'est un pronom (indéfini).', expWrong: 'Un nom commun aurait un déterminant (« une personne »). Employé seul, « Personne » est un pronom.', testTip: 'Personne / Rien sans déterminant = Pronom.' },
  { natureId: 'verbe', sentence: 'Les feuilles deviennent dorées en automne.', target: 'deviennent', options: ['Adjectif', 'Verbe', 'Nom', 'Adverbe'], answer: 1, hint: 'Se conjugue (devenaient, deviendront).', expRight: '« deviennent » se conjugue et exprime un état : c\'est un verbe (d\'état).', expWrong: 'On peut le conjuguer à un autre temps (« devenaient ») : c\'est un verbe.', testTip: 'Se conjugue = Verbe.' },
  { natureId: 'verbe', sentence: 'Nous sommes partis dès le lever du jour.', target: 'sommes', options: ['Verbe', 'Pronom', 'Déterminant', 'Préposition'], answer: 0, hint: 'C\'est l\'auxiliaire être conjugué.', expRight: '« sommes » est l\'auxiliaire être : il appartient à la nature « Verbe ».', expWrong: 'Les auxiliaires être et avoir font partie de la classe des verbes.', testTip: 'Auxiliaire = Verbe.' },
  { natureId: 'conj_coord', sentence: 'Il a révisé sérieusement, donc il réussira.', target: 'donc', options: ['Adverbe', 'Conjonction de coordination', 'Conjonction de subordination', 'Préposition'], answer: 1, hint: 'Pense à « Mais où est donc Ornicar ? ».', expRight: '« donc » fait partie des 7 conjonctions de coordination.', expWrong: 'Liste à connaître : mais, ou, et, donc, or, ni, car.', testTip: 'mais, ou, et, donc, or, ni, car = Conj. de coordination.' },
  { natureId: 'conj_coord', sentence: 'Il voulait sortir, mais la pluie redoublait.', target: 'mais', options: ['Conjonction de subordination', 'Préposition', 'Conjonction de coordination', 'Adverbe'], answer: 2, hint: 'Le tout premier mot de « Mais où est donc Ornicar ? ».', expRight: '« mais » coordonne deux propositions : c\'est une conjonction de coordination.', expWrong: '« mais » appartient aux 7 conjonctions de coordination.', testTip: 'mais = Conj. de coordination.' },
  { natureId: 'adverbe', sentence: 'Elle répond toujours avec beaucoup de calme.', target: 'toujours', options: ['Adverbe', 'Adjectif', 'Préposition', 'Nom'], answer: 0, hint: 'Invariable, précise la fréquence du verbe « répond ».', expRight: '« toujours » est invariable et nuance le verbe : c\'est un adverbe.', expWrong: 'Il ne s\'accorde jamais et modifie le verbe : c\'est un adverbe.', testTip: 'toujours, jamais, souvent, vite = Adverbes.' },
  { natureId: 'preposition', sentence: 'Le chat dort sous la table en bois.', target: 'sous', options: ['Adverbe', 'Préposition', 'Conjonction de coordination', 'Déterminant'], answer: 1, hint: 'Introduit le groupe nominal « la table ».', expRight: '« sous » relie le verbe au complément « la table » : c\'est une préposition.', expWrong: '« sous » introduit un complément (liste : à, dans, par, pour, en, vers, avec, de, sans, sous...).', testTip: 'sous + GN = Préposition.' },
  { natureId: 'preposition', sentence: 'Nous marchons vers la plage malgré le vent.', target: 'vers', options: ['Nom', 'Verbe', 'Préposition', 'Conjonction de subordination'], answer: 2, hint: 'Introduit le lieu « la plage ».', expRight: '« vers » fait partie de la liste des prépositions et introduit « la plage ».', expWrong: '« vers » relie « marchons » à « la plage » : c\'est une préposition.', testTip: 'Adam part pour Anvers (en, vers) = Préposition.' },
  { natureId: 'interjection', sentence: 'Chut ! Le spectacle va commencer.', target: 'Chut', options: ['Adverbe', 'Interjection', 'Nom', 'Verbe'], answer: 1, hint: 'Ordre bref autonome suivi d\'un point d\'exclamation.', expRight: '« Chut ! » fonctionne de façon autonome pour demander le silence : c\'est une interjection.', expWrong: 'Un mot invariable autonome suivi d\'un (!) exprimant une émotion ou un ordre bref est une interjection.', testTip: 'ah, oh, chut, zut, hélas, mince = Interjection.' },
  { natureId: 'conj_sub', sentence: 'Puisque tu insistes, je viens avec toi.', target: 'Puisque', options: ['Conjonction de coordination', 'Préposition', 'Conjonction de subordination', 'Adverbe'], answer: 2, hint: 'Introduit la proposition subordonnée de cause « tu insistes ».', expRight: '« Puisque » relie une subordonnée (sujet + verbe) à la principale : conjonction de subordination.', expWrong: 'Il n\'est pas dans « mais, ou, et, donc, or, ni, car » et introduit un sujet + verbe : conjonction de subordination.', testTip: 'que, comme, lorsque, puisque, quand, quoique, si = Conj. de subordination.' }
];

const EXAM_BANK_L2_S2 = [
  { natureId: 'determinant', sentence: 'Elle a bu de l\'eau fraîche après sa course.', target: 'de l\'', options: ['Article défini contracté', 'Article partitif', 'Article indéfini', 'Préposition'], answer: 1, hint: 'Peut-on compter l\'eau ? Essaie « un peu d\'eau ».', expRight: 'L\'eau est indénombrable (« un peu d\'eau ») : article partitif.', expWrong: 'On ne dit pas « boire de + l\'eau » au sens d\'une contraction : c\'est une quantité non comptable → article partitif.', testTip: 'du / de la / de l\' (= un peu de) = Article partitif.' },
  { natureId: 'determinant', sentence: 'Il revient du stade à vélo.', target: 'du', options: ['Article partitif', 'Article défini contracté', 'Article indéfini', 'Pronom personnel'], answer: 1, hint: 'On dit « revenir de + le stade ».', expRight: '« du » contracte « de + le » devant « stade » : article défini contracté.', expWrong: 'On ne peut pas dire « revenir un peu de stade » : c\'est la contraction de + le = article défini contracté.', testTip: 'de + le = Article défini contracté.' },
  { natureId: 'determinant', sentence: 'Aucun participant n\'a abandonné la course.', target: 'Aucun', options: ['Pronom indéfini', 'Déterminant indéfini', 'Article indéfini', 'Adjectif'], answer: 1, hint: 'Regarde le mot juste après « Aucun » : le nom « participant ».', expRight: 'Suivi du nom « participant », « Aucun » est un déterminant indéfini.', expWrong: 'Il n\'est pas employé seul (il y a « participant » après) : c\'est donc un déterminant indéfini.', testTip: 'aucun + NOM = Déterminant indéfini.' },
  { natureId: 'pronom', sentence: 'Parmi tous ces candidats, aucun n\'a hésité.', target: 'aucun', options: ['Déterminant indéfini', 'Pronom indéfini', 'Pronom personnel', 'Adverbe'], answer: 1, hint: 'Aucun nom juste après « aucun » !', expRight: 'Employé seul devant le verbe, « aucun » reprend « aucun candidat » : pronom indéfini.', expWrong: 'Sans nom derrière lui, « aucun » remplace le nom : c\'est un pronom indéfini.', testTip: 'aucun SEUL = Pronom indéfini.' },
  { natureId: 'determinant', sentence: 'Trois coureurs ont franchi la ligne ensemble.', target: 'Trois', options: ['Pronom numéral cardinal', 'Déterminant numéral cardinal', 'Déterminant numéral ordinal', 'Déterminant indéfini'], answer: 1, hint: 'Indique une quantité juste devant le nom « coureurs ».', expRight: 'Quantité précise devant le nom « coureurs » : déterminant numéral cardinal.', expWrong: 'Il est suivi du nom « coureurs » (donc déterminant) et indique un nombre (donc cardinal).', testTip: 'Nombre + NOM = Déterminant numéral cardinal.' },
  { natureId: 'pronom', sentence: 'Dix élèves se sont inscrits ; trois sont déjà prêts.', target: 'trois', options: ['Déterminant numéral cardinal', 'Pronom numéral cardinal', 'Pronom numéral ordinal', 'Pronom indéfini'], answer: 1, hint: 'Y a-t-il un nom juste après « trois » ?', expRight: 'Employé seul sans nom après lui, « trois » reprend « trois élèves » : pronom numéral cardinal.', expWrong: 'Devant le verbe « sont », sans nom derrière, c\'est un pronom numéral cardinal.', testTip: 'Nombre SEUL = Pronom numéral cardinal.' },
  { natureId: 'pronom', sentence: 'Je la vois tous les matins à l\'arrêt de bus.', target: 'la', options: ['Article défini', 'Pronom personnel', 'Déterminant démonstratif', 'Pronom démonstratif'], answer: 1, hint: 'Regarde le mot juste après « la » : le verbe « vois ».', expRight: 'Devant le verbe « vois », « la » remplace une personne : pronom personnel (COD).', expWrong: 'Un article défini est devant un nom. Devant un verbe, « la » est un pronom personnel.', testTip: 'le / la / les + VERBE = Pronom personnel (COD).' },
  { natureId: 'determinant', sentence: 'Leurs résultats progressent chaque semaine.', target: 'Leurs', options: ['Pronom personnel', 'Déterminant possessif', 'Pronom possessif', 'Adjectif'], answer: 1, hint: 'Placé devant le nom « résultats » et prend un -s !', expRight: 'Devant le nom « résultats » (avec un -s d\'accord), « Leurs » est un déterminant possessif.', expWrong: 'Le pronom personnel « leur » est devant un verbe et ne prend jamais de -s. Ici c\'est un déterminant possessif.', testTip: 'leur(s) + NOM = Déterminant possessif.' },
  { natureId: 'pronom', sentence: 'Ces valises sont les leurs.', target: 'les leurs', options: ['Déterminant possessif', 'Pronom personnel', 'Pronom possessif', 'Pronom démonstratif'], answer: 2, hint: 'Précédé de l\'article « les », remplace « leurs valises ».', expRight: 'Avec l\'article « les », « les leurs » remplace « leurs valises » : pronom possessif.', expWrong: 'Il n\'y a pas de nom après « les leurs » et il porte l\'article « les » : pronom possessif.', testTip: 'le mien / le nôtre / les leurs = Pronom possessif.' },
  { natureId: 'pronom', sentence: 'Ce sont les exercices que je préfère.', target: 'Ce', options: ['Déterminant démonstratif', 'Pronom démonstratif', 'Pronom personnel', 'Pronom relatif'], answer: 1, hint: 'Suivi du verbe « sont », pas d\'un nom.', expRight: 'Placé devant le verbe « sont », « Ce » est un pronom démonstratif.', expWrong: 'Un déterminant démonstratif précède un nom (« Ce livre »). Devant un verbe (« Ce sont »), c\'est un pronom démonstratif.', testTip: 'ce + VERBE (c\'est / ce sont) = Pronom démonstratif.' },
  { natureId: 'pronom', sentence: 'La maison où j\'ai grandi vient d\'être rénovée.', target: 'où', options: ['Conjonction de coordination', 'Conjonction de subordination', 'Pronom relatif', 'Préposition'], answer: 2, hint: 'Reprend le nom « La maison » (antécédent) juste avant lui.', expRight: '« où » reprend l\'antécédent « La maison » et introduit une relative : pronom relatif.', expWrong: 'Avec un accent et placé après un nom qu\'il reprend, « où » est un pronom relatif.', testTip: 'NOM + qui/que/dont/où = Pronom relatif.' },
  { natureId: 'conj_sub', sentence: 'Il espère que son équipe gagnera le tournoi.', target: 'que', options: ['Pronom relatif', 'Conjonction de subordination', 'Pronom interrogatif', 'Conjonction de coordination'], answer: 1, hint: 'Regarde le mot juste AVANT « que » : le verbe « espère ».', expRight: 'Placé après le verbe « espère », « que » introduit une subordonnée complétive : conjonction de subordination.', expWrong: 'Aucun nom antécédent avant « que » : après un verbe, c\'est une conjonction de subordination.', testTip: 'VERBE + que = Conjonction de subordination.' },
  { natureId: 'preposition', sentence: 'Elle est partie en vacances pour deux semaines.', target: 'en', options: ['Pronom personnel', 'Préposition', 'Adverbe', 'Conjonction de subordination'], answer: 1, hint: 'Placé devant le nom « vacances », pas devant un verbe conjugué.', expRight: 'Devant le nom « vacances », « en » introduit un groupe prépositionnel : préposition.', expWrong: '« en » est pronom personnel devant un verbe (« J\'en parle »), mais devant un nom (« en vacances ») c\'est une préposition.', testTip: 'en + NOM = Préposition.' },
  { natureId: 'verbe', sentence: 'Ce candidat demeure très serein avant l\'oral.', target: 'demeure', options: ['Verbe d\'action', 'Verbe d\'état', 'Auxiliaire', 'Nom commun'], answer: 1, hint: 'Peut-on remplacer « demeure » par « est » ?', expRight: '« demeurer » suivi d\'un attribut (« très serein ») est un verbe d\'état.', expWrong: 'On peut dire « Ce candidat est très serein » : c\'est un verbe d\'état.', testTip: 'Remplaçable par être = Verbe d\'état.' },
  { natureId: 'verbe', sentence: 'Elles sont arrivées en avance à la gare.', target: 'sont', options: ['Verbe d\'état', 'Verbe d\'action', 'Auxiliaire', 'Groupe verbal'], answer: 2, hint: 'Suivi du participe passé « arrivées ».', expRight: '« sont » sert à conjuguer « arriver » au passé composé : auxiliaire.', expWrong: 'Suivi d\'un participe passé (« arrivées »), « être » est un auxiliaire, pas un verbe d\'état.', testTip: 'être + participe passé = Auxiliaire.' },
  { natureId: 'verbe', sentence: 'Tu as vraiment beaucoup de patience.', target: 'as', options: ['Auxiliaire', 'Verbe d\'action', 'Verbe d\'état', 'Pronom personnel'], answer: 1, hint: 'Y a-t-il un participe passé après « as » ?', expRight: 'Employé seul sans participe passé, « avoir » est un verbe d\'action (posséder).', expWrong: '« avoir » n\'est auxiliaire que devant un participe passé. Employé seul, c\'est un verbe d\'action.', testTip: 'avoir seul (sans PP) = Verbe d\'action.' },
  { natureId: 'determinant', sentence: 'Quel magnifique coucher de soleil !', target: 'Quel', options: ['Déterminant interrogatif', 'Déterminant exclamatif', 'Pronom interrogatif', 'Interjection'], answer: 1, hint: 'Devant le nom « coucher » dans une phrase avec « ! ».', expRight: 'Accompagne un nom dans une phrase exclamative (!) : déterminant exclamatif.', expWrong: 'Il n\'y a pas de question ici et il accompagne un nom : déterminant exclamatif.', testTip: 'quel + NOM + (!) = Déterminant exclamatif.' },
  { natureId: 'determinant', sentence: 'Dis-moi quelle matière tu préfères.', target: 'quelle', options: ['Déterminant exclamatif', 'Déterminant interrogatif', 'Pronom interrogatif', 'Pronom relatif'], answer: 1, hint: 'Interrogation indirecte devant le nom « matière ».', expRight: 'Devant le nom « matière » dans une interrogation indirecte : déterminant interrogatif.', expWrong: 'Même sans point d\'interrogation, « Dis-moi quelle... » est une question indirecte → déterminant interrogatif.', testTip: 'Interrogation directe ou indirecte + quel + NOM = Déterminant interrogatif.' },
  { natureId: 'verbe', sentence: '... révise attentivement sa leçon...', target: 'révise attentivement sa leçon', options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe verbal (GV)', 'Groupe prépositionnel (GP)'], answer: 2, hint: 'Quel est le mot noyau indispensable ?', expRight: 'Organisé autour du verbe conjugué « révise » : groupe verbal (GV).', expWrong: 'Le mot central de ce groupe est le verbe « révise » : c\'est un groupe verbal.', testTip: 'Noyau = verbe = GV.' },
  { natureId: 'adjectif', sentence: '... fier de sa réussite...', target: 'fier de sa réussite', options: ['Groupe nominal (GN)', 'Groupe adjectival (GAdj)', 'Groupe verbal (GV)', 'Groupe prépositionnel (GP)'], answer: 1, hint: 'Quel est le mot noyau en tête du groupe ?', expRight: 'Organisé autour de l\'adjectif noyau « fier » : groupe adjectival (GAdj).', expWrong: 'Le noyau est l\'adjectif « fier » (complété par « de sa réussite ») : c\'est un groupe adjectival.', testTip: 'Noyau = adjectif = GAdj.' }
];


// ============================================================================
// 4. RÉFÉRENTIEL, PARCOURS & EXAMENS : LES TYPES ET FORMES DE PHRASES
// ============================================================================

const PHRASES_SHEETS = [
  {
    id: 'type_declaratif',
    name: 'Le type déclaratif (ou assertif)',
    shortName: 'Déclaratif',
    category: 'type',
    summary: 'Il sert à affirmer quelque chose, donc à présenter ce que l\'on dit comme vrai.',
    pitfalls: 'Une phrase déclarative peut se terminer par un point d\'exclamation (!) si elle est à la forme exclamative (« Il mange des haricots ! » reste de type déclaratif).',
    items: [
      { title: 'Intention de communication', desc: 'Affirmer un fait, présenter comme vrai', words: 'Déclaratif = Assertif (se termine par . ou !)', example: 'Il mange des haricots.' },
      { title: 'Déclaratif + forme exclamative', desc: 'Le type reste déclaratif même avec un « ! »', words: 'Type déclaratif + forme exclamative', example: 'Il mange des haricots ! / Quelle belle journée !' }
    ]
  },
  {
    id: 'type_interrogatif',
    name: 'Le type interrogatif',
    shortName: 'Interrogatif',
    category: 'type',
    summary: 'Il sert à poser une question, demander une information.',
    pitfalls: 'Attention à ne pas confondre avec la phrase déclarative qui rapporte une question indirecte (« Je me demande s\'il mange des haricots. » est de type déclaratif).',
    items: [
      { title: 'Intention de communication', desc: 'Poser une question directe', words: 'Point d\'interrogation (?) · inversion, est-ce que, mot interrogatif', example: 'Mange-t-il des haricots ?' },
      { title: 'Interrogatif + cumul de formes', desc: 'Peut être négatif, passif, emphatique ou exclamatif', words: 'Ne mange-t-il pas... ? / Est-ce lui qui... ?', example: 'Ne mange-t-il pas de haricots ?' }
    ]
  },
  {
    id: 'type_imperatif',
    name: 'Le type impératif (ou injonctif)',
    shortName: 'Impératif',
    category: 'type',
    summary: 'Il sert à donner un ordre, un conseil ou une interdiction.',
    pitfalls: 'La présence d\'un point d\'exclamation (« Mange les haricots ! ») n\'en fait PAS un « type exclamatif » : son type est IMPÉRATIF (injonctif) et sa forme est exclamative !',
    items: [
      { title: 'Intention de communication', desc: 'Donner un ordre, un conseil ou une consigne', words: 'Impératif = Injonctif (verbe à l\'impératif, sans sujet exprimé)', example: 'Mange les haricots !' },
      { title: 'Impératif négatif (défense)', desc: 'Donner une interdiction', words: 'Type impératif + forme négative', example: 'Ne mange pas ces haricots !' }
    ]
  },
  {
    id: 'forme_aff_neg',
    name: 'Formes affirmative et négative',
    shortName: 'Affirmative / Négative',
    category: 'forme',
    summary: 'Elles s\'opposent : la forme affirmative exprime une affirmation/un fait ; la forme négative nuance le procès de façon négative.',
    pitfalls: 'Une phrase négative n\'utilise pas toujours « ne... pas » : pense aussi à « ne... plus, ne... jamais, ne... rien, ne... personne, ne... aucun, ne... guère ».',
    items: [
      { title: 'Forme affirmative', desc: 'Exprime une affirmation, une action ou un fait', words: 'S\'oppose à la forme négative', example: 'Il mange des haricots.' },
      { title: 'Forme négative', desc: 'Nuance le procès de façon négative', words: 'ne... pas, ne... plus, ne... jamais, ne... rien, ne... personne...', example: 'Il ne mange pas des haricots.' }
    ]
  },
  {
    id: 'forme_act_pass',
    name: 'Formes active et passive',
    shortName: 'Active / Passive',
    category: 'forme',
    summary: 'Elles s\'opposent : la forme active met en avant le sujet qui fait l\'action ; la forme passive nuance le procès de façon passive (le sujet subit l\'action).',
    pitfalls: 'Ne confonds pas la forme passive (« Des haricots ont été mangés par lui ») avec un verbe actif au passé composé conjugué avec « être » (« Il est parti tôt » → le sujet fait l\'action : forme active !).',
    items: [
      { title: 'Forme active', desc: 'Le sujet accomplit l\'action', words: 'Sujet agent + verbe actif', example: 'Il mange des haricots.' },
      { title: 'Forme passive', desc: 'Le sujet subit l\'action (être + participe passé)', words: 'Auxiliaire être au temps voulu + participe passé (+ par / de)', example: 'Des haricots ont été mangés par lui.' }
    ]
  },
  {
    id: 'forme_exclamative',
    name: 'La forme exclamative',
    shortName: 'Exclamative',
    category: 'forme',
    summary: 'Elle sert à nuancer le procès d\'une phrase de façon exclamative. Ce n\'est PAS un type de phrase !',
    pitfalls: 'Règle clé de la terminologie moderne : l\'exclamation n\'est pas un 4e type ! Elle s\'ajoute comme une FORME à l\'un des 3 types (déclaratif, interrogatif ou impératif).',
    items: [
      { title: 'Une forme, jamais un type', desc: 'Nuance émotionnelle ajoutée à un des 3 types', words: 'Point d\'exclamation (!) et/ou mot exclamatif (quel, comme, que)', example: 'Il mange des haricots !' },
      { title: 'Compatible avec les 3 types', desc: 'S\'ajoute au déclaratif, à l\'impératif ou à l\'interrogatif', words: 'Déclaratif + exclamatif / Impératif + exclamatif', example: 'Mange les haricots ! (type impératif + forme exclamative)' }
    ]
  },
  {
    id: 'forme_neutre_emph',
    name: 'Formes neutre et emphatique',
    shortName: 'Neutre / Emphatique',
    category: 'forme',
    summary: 'La forme neutre présente l\'information objectivement sans insister ; la forme emphatique met en relief un constituant par 3 moyens grammaticaux.',
    pitfalls: 'Sache reconnaître et nommer les 3 procédés de mise en relief : l\'extraction (« C\'est... qui/que »), le détachement (virgule + pronom de reprise) et la combinaison des deux.',
    items: [
      { title: 'Forme neutre', desc: 'Information objective, sans insistance particulière', words: 'S\'oppose à la forme emphatique', example: 'Il mange des haricots.' },
      { title: 'Emphatique par extraction', desc: 'Encadrement par un présentatif (C\'est... qui / que)', words: 'C\'est ... qui / Ce sont ... qui / C\'est ... que', example: 'C\'est toi qui dois parler le premier.' },
      { title: 'Emphatique par détachement', desc: 'Constituant déplacé, isolé par une virgule et repris par un pronom', words: 'Groupe déplacé + virgule + pronom de reprise', example: 'Tes amis, je suis certain qu\'ils comprendront ta décision.' },
      { title: 'Emphatique par combinaison', desc: 'Associe le détachement ET l\'extraction', words: 'Détachement (virgule) + extraction (c\'est... qui/que)', example: 'Ton travail, c\'est ce qui doit être ta priorité.' }
    ]
  },
  {
    id: 'forme_pers_impers',
    name: 'Formes personnelle et impersonnelle',
    shortName: 'Personnelle / Impersonnelle',
    category: 'forme',
    summary: 'La forme personnelle a un sujet exprimé qui s\'accorde avec le verbe ; la forme impersonnelle utilise un « il » impersonnel ET équivaut à une phrase non impersonnelle.',
    pitfalls: 'Vérifie les DEUX conditions pour la forme impersonnelle : 1) « il » impersonnel (ne renvoie à aucune personne/chose) ET 2) équivalence possible avec une phrase non impersonnelle (« Il soufflait un vent de panique » = « Un vent de panique soufflait »).',
    items: [
      { title: 'Forme personnelle', desc: 'Verbe conjugué qui s\'accorde avec un sujet exprimé', words: '« Il » renvoie à une personne ou une chose précise', example: 'Il mange des haricots.' },
      { title: 'Forme impersonnelle', desc: '« Il » impersonnel sur le verbe principal + équivalence non impersonnelle', words: 'Verbe à la voix impersonnelle ET reformulable avec le sujet réel', example: 'Il soufflait un vent de panique. (= Un vent de panique soufflait.)' }
    ]
  },
  {
    id: 'forme_cumul',
    name: 'Le cumul des formes de phrases',
    shortName: 'Cumul des formes',
    category: 'forme',
    summary: 'Une phrase n\'a qu\'UN SEUL type obligatoire, mais elle cumule plusieurs formes compatibles entre elles.',
    pitfalls: 'On ne peut jamais cumuler deux formes qui s\'opposent (ex : affirmative + négative), mais on cumule les formes d\'axes différents (ex : négative + passive + personnelle + exclamative + emphatique).',
    items: [
      { title: 'Les 5 axes de formes', desc: '4 couples d\'opposition + 1 nuance facultative', words: 'Affirmative/Négative · Active/Passive · Neutre/Emphatique · Personnelle/Impersonnelle · (+ Exclamative)', example: 'Il mange des haricots. (affirmative, active, neutre, personnelle)' },
      { title: 'Exemple complet de la fiche', desc: 'Type déclaratif + 5 formes cumulées', words: 'Négative + Passive + Personnelle + Exclamative + Emphatique', example: 'Ce sont des haricots qui n\'ont pas été mangés par lui !' }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  { word: 'Exclamative : FORME, jamais TYPE !', caseA: 'Type de phrase = acte de communication obligatoire (3 seuls types : déclaratif, interrogatif, impératif).', caseB: 'Forme exclamative = nuance facultative ajoutée à l\'un des 3 types (Il mange des haricots ! = type déclaratif + forme exclamative).' },
  { word: 'Impératif avec « ! »', caseA: 'Mange les haricots ! → Type IMPÉRATIF (donne un ordre) + Forme EXCLAMATIVE (point d\'exclamation).', caseB: 'Ne pas répondre « type exclamatif » : l\'acte réalisé est un ordre, donc le type est impératif.' },
  { word: 'Extraction vs Détachement vs Combinaison', caseA: 'Extraction = C\'est... qui/que (C\'est toi qui dois parler le premier). Détachement = élément isolé par virgule + repris par pronom (Tes amis, je suis certain qu\'ils comprendront...).', caseB: 'Combinaison = les deux en même temps (Ton travail, c\'est ce qui doit être ta priorité).' },
  { word: '« Il » personnel vs « Il » impersonnel', caseA: 'Personnelle : « Il » désigne quelqu\'un/quelque chose (Il mange des haricots → on peut remplacer « Il » par « Jean »).', caseB: 'Impersonnelle : « Il » ne désigne rien ET la phrase équivaut à une phrase non impersonnelle (Il soufflait un vent de panique = Un vent de panique soufflait).' },
  { word: 'Passif vs Passé composé avec « être »', caseA: 'Forme passive : le sujet subit l\'action (Des haricots ont été mangés par lui).', caseB: 'Forme active au passé composé : le sujet fait l\'action (Il est arrivé tôt → on ne peut pas ajouter « par quelqu\'un »).' },
  { word: 'Interrogation directe vs indirecte', caseA: 'Type interrogatif : pose directement une question avec « ? » (Mange-t-il des haricots ?).', caseB: 'Type déclaratif : rapporte une question sans « ? » (Je me demande s\'il mange des haricots.).' },
  { word: '1 seul TYPE, mais PLUSIEURS FORMES', caseA: 'Chaque phrase appartient obligatoirement à 1 seul type (déclaratif, interrogatif ou impératif).', caseB: 'Les formes se cumulent librement sur les 5 axes (ex : Ce sont des haricots qui n\'ont pas été mangés par lui ! cumule 5 formes).' }
];

const PHRASES_STEPS_DATA = [
  {
    id: 1,
    title: 'Type vs Forme & Les 3 Types',
    subtitle: 'Intention de communication, 3 types obligatoires et piège de l\'exclamation',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 1',
        title: 'Type de phrase ≠ Forme de phrase',
        body: '• UN TYPE DE PHRASE = la fonction ou l\'intention de communication (ce que fait le locuteur). Toute phrase appartient obligatoirement à 1 de ces 3 types :\n  1. Déclaratif (ou assertif) : affirmer quelque chose (« Il mange des haricots. »)\n  2. Interrogatif : poser une question (« Mange-t-il des haricots ? »)\n  3. Impératif (ou injonctif) : donner un ordre (« Mange les haricots ! »)\n\n• UNE FORME DE PHRASE = variation syntaxique qui nuance le message sans changer le type. Les formes se cumulent.\n• ATTENTION : l\'exclamation est une FORME, jamais un type !',
        tip: 'Pose-toi toujours la question : « Quel acte accomplit celui qui parle ? Affirmer, questionner ou ordonner ? »'
      },
      {
        type: 'qcm',
        natureId: 'type_declaratif',
        prompt: 'Qu\'est-ce qui définit un TYPE de phrase ?',
        options: [
          'La fonction ou l\'intention de communication du locuteur',
          'Une variation de structure facultative que l\'on peut cumuler',
          'La présence ou non d\'un point d\'exclamation'
        ],
        answer: 0,
        hint: 'Un type indique ce que FAIT celui qui parle (affirmer, questionner, ordonner).',
        explanationRight: 'Exact ! Un type de phrase correspond à la fonction ou à l\'intention de communication de l\'énoncé.',
        explanationWrong: 'Les variations de structure cumulables sont les FORMES de phrases, pas les types.',
        testTip: 'Type = intention de communication (obligatoire, 1 seul par phrase).'
      },
      {
        type: 'qcm',
        natureId: 'type_declaratif',
        sentence: 'Il mange des haricots.',
        prompt: 'Quel est le type de cette phrase ?',
        options: ['Type déclaratif (ou assertif)', 'Type interrogatif', 'Type impératif (ou injonctif)'],
        answer: 0,
        hint: 'Le locuteur présente un fait comme vrai.',
        explanationRight: 'Exact ! Elle affirme quelque chose et le présente comme vrai : type déclaratif (ou assertif).',
        explanationWrong: 'La phrase ne pose pas de question et ne donne pas d\'ordre : elle affirme un fait → type déclaratif (assertif).',
        testTip: 'Affirmer / constater = Type déclaratif (ou assertif).'
      },
      {
        type: 'qcm',
        natureId: 'type_interrogatif',
        sentence: 'Mange-t-il des haricots ?',
        prompt: 'Quel est le type de cette phrase ?',
        options: ['Type déclaratif', 'Type interrogatif', 'Type impératif'],
        answer: 1,
        hint: 'Le locuteur demande une information.',
        explanationRight: 'Parfait ! Elle sert à poser une question et demander une information : type interrogatif.',
        explanationWrong: 'Avec l\'inversion sujet-verbe et le point d\'interrogation (?), le locuteur pose une question → type interrogatif.',
        testTip: 'Poser une question (?) = Type interrogatif.'
      },
      {
        type: 'qcm',
        natureId: 'type_imperatif',
        sentence: 'Mange les haricots !',
        prompt: 'Quel est le TYPE de cette phrase ?',
        options: ['Type exclamatif', 'Type impératif (ou injonctif)', 'Type déclaratif'],
        answer: 1,
        hint: 'Attention au piège du « ! » : quel est l\'acte réalisé par le locuteur ?',
        explanationRight: 'Bravo ! Le locuteur donne un ordre : le type est impératif (ou injonctif). Le « ! » marque seulement la forme exclamative.',
        explanationWrong: 'Piège classique ! L\'exclamation n\'est PAS un type de phrase. Ici, on donne un ordre → type impératif (ou injonctif).',
        testTip: 'L\'exclamation est une FORME. Ordre = Type impératif (ou injonctif).'
      },
      {
        type: 'qcm',
        natureId: 'forme_exclamative',
        sentence: 'Il mange des haricots !',
        prompt: 'Dans la terminologie moderne, quel est le TYPE de cette phrase ?',
        options: ['Type exclamatif', 'Type déclaratif (assertif)', 'Type impératif (injonctif)'],
        answer: 1,
        hint: 'Enlève le point d\'exclamation pour voir l\'acte fondamental : il affirme un fait.',
        explanationRight: 'Exact ! Cette phrase reste de type déclaratif (elle affirme un fait), nuancé par la forme exclamative.',
        explanationWrong: 'Il n\'existe que 3 types (déclaratif, interrogatif, impératif). « Il mange des haricots ! » affirme quelque chose → type déclaratif + forme exclamative.',
        testTip: '3 seuls types possibles : déclaratif, interrogatif, impératif.'
      },
      {
        type: 'duel',
        natureId: 'type_interrogatif',
        word: 'demande',
        sentenceA: 'Je me demande s\'il mange des haricots.',
        sentenceB: 'Demande-lui s\'il mange des haricots !',
        prompt: 'Quelle phrase est de type IMPÉRATIF (injonctif) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Dans quelle phrase le verbe « demander » donne-t-il un ordre sans sujet exprimé ?',
        explanationRight: 'Exact ! En B, « Demande-lui » est à l\'impératif et donne un ordre. En A, « Je me demande... » est une phrase déclarative (interrogation indirecte).',
        explanationWrong: 'La phrase A constate ce que « je » me demande (type déclaratif). C\'est en B qu\'un ordre est donné (type impératif).',
        testTip: 'Pas de sujet exprimé + ordre = Type impératif.'
      },
      {
        type: 'qcm',
        natureId: 'type_declaratif',
        prompt: 'Quel est l\'autre nom (synonyme) du type déclaratif donné dans ta fiche ?',
        options: ['Assertif', 'Injonctif', 'Emphatique'],
        answer: 0,
        hint: '« Assertion » signifie affirmer quelque chose comme vrai.',
        explanationRight: 'Parfait ! Déclaratif = Assertif (et Impératif = Injonctif).',
        explanationWrong: '« Injonctif » est le synonyme d\'impératif, et « emphatique » est une forme de phrase. Déclaratif = Assertif.',
        testTip: 'Déclaratif = Assertif · Impératif = Injonctif.'
      },
      {
        type: 'ardoise',
        natureId: 'type_declaratif',
        title: 'Exercice sur ardoise — Les 3 types',
        prompt: 'Écris sur ton ardoise les 3 types de phrases (avec leurs synonymes) et explique pourquoi l\'exclamation n\'en fait pas partie.',
        checklist: [
          '1. Déclaratif (ou assertif)',
          '2. Interrogatif',
          '3. Impératif (ou injonctif)',
          'L\'exclamation est une nuance qui s\'ajoute à un des 3 types → c\'est une FORME'
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Affirmative, Négative & Exclamative',
    subtitle: 'Nuancer le procès par la négation et l\'exclamation',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 2',
        title: 'Les 3 premières formes de phrases',
        body: '• FORME AFFIRMATIVE : exprime une affirmation, une action ou un fait (« Il mange des haricots. »).\n• FORME NÉGATIVE : s\'oppose à l\'affirmative et nuance le procès négativement (« Il ne mange pas des haricots. », « Il ne vient jamais. », « Personne ne répond. »).\n• FORME EXCLAMATIVE : nuance le procès de façon exclamative (« Il mange des haricots ! »). Elle s\'ajoute à n\'importe lequel des 3 types.',
        tip: 'Une phrase ne peut pas être à la fois affirmative ET négative, mais elle peut être négative ET exclamative !'
      },
      {
        type: 'qcm',
        natureId: 'forme_aff_neg',
        sentence: 'Il ne mange pas des haricots.',
        prompt: 'Quelle forme de phrase est mise en évidence ici ?',
        options: ['Forme affirmative', 'Forme négative', 'Forme passive'],
        answer: 1,
        hint: 'Repère la locution « ne ... pas » autour du verbe.',
        explanationRight: 'Exact ! « ne ... pas » nuance le procès de façon négative : forme négative (opposée à la forme affirmative).',
        explanationWrong: 'La présence de « ne ... pas » autour du verbe « mange » indique la forme négative.',
        testTip: 'ne... pas / plus / jamais / rien / personne = Forme négative.'
      },
      {
        type: 'clickword',
        natureId: 'forme_aff_neg',
        prompt: 'Clique sur le mot qui marque la négation (2e élément) dans cette phrase :',
        tokens: ['Il', 'ne', 'mange', 'jamais', 'de', 'haricots.'],
        correctIndex: 3,
        hint: 'Quel adverbe complète « ne » pour nier le fait dans le temps ?',
        explanationRight: 'Bien vu ! « ne ... jamais » est une négation : la phrase est à la forme négative.',
        explanationWrong: 'La négation est formée par « ne » associé à « jamais » (ici le 2e élément est « jamais »).',
        testTip: 'La forme négative n\'utilise pas seulement « pas » : aussi jamais, plus, rien, personne, aucun...'
      },
      {
        type: 'qcm',
        natureId: 'forme_exclamative',
        sentence: 'Il mange des haricots !',
        prompt: 'Quelles formes retrouve-t-on dans cette phrase (entre autres) ?',
        options: [
          'Forme affirmative et forme exclamative',
          'Forme négative et forme exclamative',
          'Forme passive et forme exclamative'
        ],
        answer: 0,
        hint: 'Y a-t-il une négation ? Non. Y a-t-il un point d\'exclamation ? Oui.',
        explanationRight: 'Parfait ! Elle affirme un fait sans négation (forme affirmative) et exprime une nuance exclamative (forme exclamative).',
        explanationWrong: 'Il n\'y a ni négation ni auxiliaire passif : elle cumule la forme affirmative et la forme exclamative.',
        testTip: 'Pas de « ne... pas » = affirmative · « ! » = exclamative.'
      },
      {
        type: 'qcm',
        natureId: 'forme_aff_neg',
        sentence: 'Ne touche pas à ce plat !',
        prompt: 'Quelle analyse associe correctement le TYPE et les FORMES de cette phrase ?',
        options: [
          'Type impératif + formes négative et exclamative',
          'Type exclamatif + forme négative',
          'Type déclaratif + formes négative et exclamative'
        ],
        answer: 0,
        hint: 'Quel acte est accompli ? Une interdiction (un ordre négatif).',
        explanationRight: 'Bravo ! C\'est un ordre négatif (type impératif/injonctif) qui cumule la forme négative (« Ne... pas ») et la forme exclamative (« ! »).',
        explanationWrong: 'Rappel : le « type exclamatif » n\'existe pas ! Le verbe « touche » à l\'impératif donne un ordre → type impératif + formes négative et exclamative.',
        testTip: 'Ordre interdit avec « ! » = Type impératif + formes négative et exclamative.'
      },
      {
        type: 'duel',
        natureId: 'forme_exclamative',
        word: 'haricots',
        sentenceA: 'Quelle bonne odeur de haricots !',
        sentenceB: 'Aimes-tu les haricots ?',
        prompt: 'Quelle phrase est à la FORME EXCLAMATIVE ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Repère le déterminant exclamatif « Quelle » et le point d\'exclamation.',
        explanationRight: 'Exact ! En A, « Quelle ... ! » marque la forme exclamative (sur une phrase de type déclaratif).',
        explanationWrong: 'La phrase B pose une question (type interrogatif, forme non exclamative). La forme exclamative est en A.',
        testTip: 'Point d\'exclamation (!) et/ou mot exclamatif (quel, comme, que) = Forme exclamative.'
      },
      {
        type: 'qcm',
        natureId: 'forme_aff_neg',
        sentence: 'Personne n\'a goûté ce plat.',
        prompt: 'Cette phrase est à la forme...',
        options: ['Affirmative', 'Négative', 'Impersonnelle'],
        answer: 1,
        hint: 'Regarde le pronom « Personne » combiné avec « n\' ».',
        explanationRight: 'Exact ! « Personne n\'... » exprime une négation totale : c\'est bien une phrase de forme négative.',
        explanationWrong: 'Même sans le mot « pas », « Personne n\'... » nie l\'action : c\'est la forme négative.',
        testTip: 'Personne ne... / Rien ne... = Forme négative.'
      },
      {
        type: 'ardoise',
        natureId: 'forme_exclamative',
        title: 'Exercice sur ardoise — Cumul simple',
        prompt: 'Écris sur ton ardoise une phrase de TYPE IMPÉRATIF qui cumule les formes NÉGATIVE et EXCLAMATIVE.',
        checklist: [
          'Verbe à l\'impératif (sans sujet exprimé)',
          'Négation (ex : Ne... pas / Ne... jamais)',
          'Point d\'exclamation final (!)',
          'Ex : « Ne mange pas ces haricots ! »'
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Forme Active & Forme Passive',
    subtitle: 'Qui fait l\'action ? Qui la subit ? Éviter le piège du passé composé',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 3',
        title: 'Voix Active vs Voix Passive',
        body: '• FORME ACTIVE : met en avant le sujet qui accomplit l\'action (« Il mange des haricots. »).\n• FORME PASSIVE : s\'oppose à la forme active ; le sujet subit l\'action. Le verbe se construit avec l\'auxiliaire ÊTRE + participe passé (« Des haricots ont été mangés par lui. »).\n\n• PIÈGE CLASSIQUE : « Il est parti. » a l\'auxiliaire être, mais c\'est la FORME ACTIVE (au passé composé) car le sujet « Il » fait l\'action de partir !',
        tip: 'Test infaillible du passif : le sujet SUBIT l\'action et on peut presque toujours ajouter ou retrouver « par quelqu\'un ».'
      },
      {
        type: 'qcm',
        natureId: 'forme_act_pass',
        sentence: 'Des haricots ont été mangés par lui.',
        prompt: 'Quelle est la voix / forme de cette phrase ?',
        options: ['Forme active', 'Forme passive', 'Forme impersonnelle'],
        answer: 1,
        hint: 'Est-ce que « Des haricots » font l\'action de manger ou la subissent-ils ?',
        explanationRight: 'Exact ! Le sujet « Des haricots » subit l\'action (« ont été mangés par lui ») : c\'est la forme passive.',
        explanationWrong: 'Les haricots ne mangent rien, ils sont mangés ! Le sujet subit l\'action → forme passive.',
        testTip: 'Sujet qui subit l\'action + être + participe passé (+ par...) = Forme passive.'
      },
      {
        type: 'qcm',
        natureId: 'forme_act_pass',
        sentence: 'Il mange des haricots.',
        prompt: 'Quelle forme s\'oppose directement à la forme passive dans cette phrase ?',
        options: ['Forme active', 'Forme neutre', 'Forme affirmative'],
        answer: 0,
        hint: 'Ici le sujet « Il » accomplit l\'action.',
        explanationRight: 'Parfait ! Le sujet « Il » accomplit l\'action : c\'est la forme active, qui s\'oppose à la forme passive.',
        explanationWrong: '« Neutre » s\'oppose à « emphatique », « affirmative » s\'oppose à « négative ». L\'opposé de la forme passive est la forme active.',
        testTip: 'Active ↔ Passive (couple d\'opposition).'
      },
      {
        type: 'duel',
        natureId: 'forme_act_pass',
        word: 'est',
        sentenceA: 'Le gâteau est préparé par la cheffe.',
        sentenceB: 'La cheffe est arrivée très tôt.',
        prompt: 'Quelle phrase est réellement à la FORME PASSIVE ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Dans quelle phrase le sujet SUBIT-il l\'action ?',
        explanationRight: 'Bravo ! En A, « Le gâteau » subit l\'action de préparer (passif). En B, « La cheffe » fait l\'action d\'arriver (actif au passé composé).',
        explanationWrong: 'Attention au piège ! En B, « est arrivée » est du passé composé à la forme active (la cheffe fait l\'action). Le vrai passif est en A.',
        testTip: 'Passé composé avec être ≠ Passif ! Demande-toi toujours si le sujet FAIT ou SUBIT l\'action.'
      },
      {
        type: 'qcm',
        natureId: 'forme_act_pass',
        sentence: 'La porte a été fermée ce matin.',
        prompt: 'Même sans « par quelqu\'un » écrit, cette phrase est-elle passive ?',
        options: [
          'Oui, c\'est une forme passive (le complément d\'agent est sous-entendu)',
          'Non, sans « par », c\'est une forme active',
          'Non, c\'est une forme impersonnelle'
        ],
        answer: 0,
        hint: 'La porte ferme-t-elle quelque chose toute seule, ou subit-elle l\'action d\'être fermée ?',
        explanationRight: 'Exact ! On peut sous-entendre « par quelqu\'un » : le sujet « La porte » subit l\'action → forme passive.',
        explanationWrong: 'Le complément d\'agent (« par... ») est facultatif ! Comme « La porte » subit l\'action (« a été fermée »), la phrase est bien à la forme passive.',
        testTip: 'Test : si tu peux ajouter « par quelqu\'un » naturellement, c\'est du passif !'
      },
      {
        type: 'clickword',
        natureId: 'forme_act_pass',
        prompt: 'Clique sur la préposition qui introduit le complément d\'agent dans cette phrase passive :',
        tokens: ['Des', 'haricots', 'ont', 'été', 'mangés', 'par', 'lui.'],
        correctIndex: 5,
        hint: 'Quel mot introduit celui qui accomplit réellement l\'action (« lui ») ?',
        explanationRight: 'Exact ! « par » (parfois « de ») introduit le complément d\'agent dans une phrase de forme passive.',
        explanationWrong: 'Le complément d\'agent « par lui » est introduit par la préposition « par ».',
        testTip: 'Complément d\'agent = introduit par « par » ou « de ».'
      },
      {
        type: 'qcm',
        natureId: 'forme_act_pass',
        sentence: 'Des haricots n\'ont pas été mangés par lui.',
        prompt: 'Quelles formes sont cumulées dans cette phrase ?',
        options: [
          'Formes négative et passive (entre autres)',
          'Formes affirmative et passive',
          'Formes négative et active'
        ],
        answer: 0,
        hint: 'Repère à la fois « n\'... pas » et « ont été mangés par lui ».',
        explanationRight: 'Parfait ! Elle cumule la forme négative (« n\'... pas ») et la forme passive (« ont été mangés par lui »).',
        explanationWrong: 'Il y a une négation (« n\'... pas ») ET une voix passive (« ont été mangés par lui ») : formes négative et passive.',
        testTip: 'Les formes de couples différents se cumulent !'
      },
      {
        type: 'ardoise',
        natureId: 'forme_act_pass',
        title: 'Exercice sur ardoise — Passage au passif',
        prompt: 'Transforme à la forme passive sur ton ardoise : « Le professeur corrige les copies. » (garde le même temps : présent !).',
        checklist: [
          'Sujet passif : « Les copies »',
          'Auxiliaire être au présent + participe passé accordé : « sont corrigées »',
          'Complément d\'agent : « par le professeur »',
          'Phrase complète : « Les copies sont corrigées par le professeur. »'
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Forme Neutre & Forme Emphatique',
    subtitle: 'Les 3 moyens de mise en relief : extraction, détachement et combinaison',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 4',
        title: 'Neutre vs Emphatique (les 3 moyens)',
        body: '• FORME NEUTRE : présente une information de manière objective, sans insister sur le sujet ou l\'action (« Il mange des haricots. »).\n\n• FORME EMPHATIQUE : s\'oppose à la forme neutre et insiste sur un constituant par l\'un des 3 moyens grammaticaux suivants :\n  1. L\'EXTRACTION : encadrement par « C\'est... qui / que » (« C\'est toi qui dois parler le premier. »)\n  2. LE DÉTACHEMENT : groupe déplacé + virgule + reprise par un pronom (« Tes amis, je suis certain qu\'ils comprendront ta décision. »)\n  3. LA COMBINAISON DES DEUX : détachement + extraction (« Ton travail, c\'est ce qui doit être ta priorité. »)',
        tip: 'Moyen mnémotechnique : Extraction = « C\'est... qui/que » · Détachement = virgule + pronom · Combinaison = virgule + « c\'est... qui/que » !'
      },
      {
        type: 'qcm',
        natureId: 'forme_neutre_emph',
        sentence: 'Il mange des haricots.',
        prompt: 'Sur l\'axe « neutre / emphatique », cette phrase est de forme...',
        options: ['Neutre', 'Emphatique', 'Impersonnelle'],
        answer: 0,
        hint: 'Aucun constituant n\'est mis en relief par « c\'est... qui » ou par un détachement.',
        explanationRight: 'Exact ! Elle présente l\'information objectivement, sans insister sur un élément particulier : forme neutre.',
        explanationWrong: 'Il n\'y a aucun procédé de mise en relief (ni extraction, ni détachement) : c\'est la forme neutre.',
        testTip: 'Aucun procédé de mise en relief = Forme neutre.'
      },
      {
        type: 'qcm',
        natureId: 'forme_neutre_emph',
        sentence: 'C\'est toi qui dois parler le premier.',
        prompt: 'Cette phrase est à la forme emphatique. Quel moyen grammatical est utilisé ?',
        options: ['L\'extraction', 'Le détachement', 'La combinaison des deux'],
        answer: 0,
        hint: 'Repère le présentatif « C\'est ... qui » qui encadre « toi ».',
        explanationRight: 'Parfait ! « C\'est ... qui » encadre le constituant « toi » pour le mettre en relief : c\'est l\'extraction.',
        explanationWrong: 'Il n\'y a pas de groupe détaché par une virgule ici : le procédé « C\'est... qui » est l\'extraction.',
        testTip: 'C\'est / Ce sont + élément + qui / que = Extraction.'
      },
      {
        type: 'qcm',
        natureId: 'forme_neutre_emph',
        sentence: 'Tes amis, je suis certain qu\'ils comprendront ta décision.',
        prompt: 'Quel moyen grammatical crée ici la forme emphatique ?',
        options: ['L\'extraction', 'Le détachement', 'La combinaison des deux'],
        answer: 1,
        hint: '« Tes amis » est isolé en tête par une virgule et repris plus loin par « ils ».',
        explanationRight: 'Bravo ! Le groupe « Tes amis » est détaché en tête de phrase par une virgule et repris par le pronom « ils » : c\'est le détachement.',
        explanationWrong: 'Il n\'y a pas de « C\'est... qui/que » ici (donc pas d\'extraction). Le groupe isolé par une virgule + repris par un pronom est un détachement.',
        testTip: 'Groupe déplacé + virgule + pronom de reprise = Détachement.'
      },
      {
        type: 'qcm',
        natureId: 'forme_neutre_emph',
        sentence: 'Ton travail, c\'est ce qui doit être ta priorité.',
        prompt: 'Quel moyen grammatical est utilisé dans cette phrase emphatique ?',
        options: ['L\'extraction seule', 'Le détachement seul', 'La combinaison du détachement et de l\'extraction'],
        answer: 2,
        hint: 'Observe à la fois « Ton travail, » (virgule) ET « c\'est ce qui » !',
        explanationRight: 'Exact ! « Ton travail, » est détaché en tête, puis repris par l\'extraction « c\'est ce qui » : c\'est la combinaison des deux moyens.',
        explanationWrong: 'On trouve les DEUX procédés réunis : le détachement (« Ton travail, ») ET l\'extraction (« c\'est ce qui ») → combinaison.',
        testTip: 'Groupe détaché (virgule) + « c\'est... qui/que » = Combinaison des deux.'
      },
      {
        type: 'duel',
        natureId: 'forme_neutre_emph',
        word: 'haricots',
        sentenceA: 'Les haricots, il les adore.',
        sentenceB: 'Il adore les haricots.',
        prompt: 'Quelle phrase est à la FORME EMPHATIQUE (par détachement) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Repère la virgule et le pronom de reprise « les ».',
        explanationRight: 'Exact ! En A, « Les haricots » est détaché en tête et repris par « les » (forme emphatique). En B, la phrase est neutre.',
        explanationWrong: 'La phrase B présente le fait objectivement (forme neutre). La mise en relief par détachement est en A.',
        testTip: 'Détachement en tête + pronom de reprise (« les ») = Forme emphatique.'
      },
      {
        type: 'clickword',
        natureId: 'forme_neutre_emph',
        prompt: 'Clique sur le pronom qui reprend l\'élément détaché « Tes amis » :',
        tokens: ['Tes', 'amis,', 'je', 'suis', 'certain', 'qu\'ils', 'comprendront.'],
        correctIndex: 5,
        hint: 'Quel mot dans la subordonnée renvoie directement à « Tes amis » ?',
        explanationRight: 'Bien joué ! Dans « qu\'ils », le pronom personnel « ils » reprend le groupe détaché « Tes amis ».',
        explanationWrong: 'Cherche le pronom qui reprend « Tes amis » plus loin dans la phrase : c\'est « qu\'ils ».',
        testTip: 'Dans le détachement, le constituant isolé est toujours repris par un pronom.'
      },
      {
        type: 'duel',
        natureId: 'forme_neutre_emph',
        word: 'C\'est',
        sentenceA: 'C\'est une belle maison.',
        sentenceB: 'C\'est cette maison que nous voulons acheter.',
        prompt: 'Dans quelle phrase « C\'est » réalise-t-il une EXTRACTION (forme emphatique) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Pour qu\'il y ait extraction, « C\'est » doit encadrer un constituant suivi de « qui » ou « que ».',
        explanationRight: 'Exact ! En B, « C\'est ... que » extrait le COD « cette maison » (forme emphatique). En A, « C\'est » sert juste à présenter un objet (forme neutre).',
        explanationWrong: 'Piège subtil ! « C\'est une belle maison » n\'a pas de « qui/que » : c\'est neutre. L\'extraction emphatique est en B (« C\'est cette maison que... »).',
        testTip: 'Extraction = « C\'est ... qui / que » (reconstructible en phrase neutre : « Nous voulons acheter cette maison »).'
      },
      {
        type: 'ardoise',
        natureId: 'forme_neutre_emph',
        title: 'Exercice sur ardoise — Les 3 moyens emphatiques',
        prompt: 'Mets en relief « ce livre » dans « J\'aime ce livre. » sur ton ardoise de 2 façons : 1) par extraction, 2) par détachement.',
        checklist: [
          'Extraction : « C\'est ce livre que j\'aime. »',
          'Détachement : « Ce livre, je l\'aime. »'
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'Forme Personnelle & Forme Impersonnelle',
    subtitle: 'Distinguer le « il » personnel du « il » impersonnel + test d\'équivalence',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 5',
        title: 'Personnelle vs Impersonnelle (les 2 conditions)',
        body: '• FORME PERSONNELLE : contient un verbe conjugué qui s\'accorde avec un sujet exprimé (« Il mange des haricots. » → « Il » désigne une personne).\n\n• FORME IMPERSONNELLE : s\'oppose à la forme personnelle. D\'après ta fiche, elle consiste à :\n  1. Avoir le verbe de la proposition principale à la voix impersonnelle (« il » impersonnel ne représentant personne).\n  ET\n  2. Considérer la phrase comme équivalente à une phrase non impersonnelle :\n     Ex : « Il soufflait un vent de panique. »  ⇔  « Un vent de panique soufflait. »',
        tip: 'Test infaillible : remplace « Il » par un prénom (« Jean »). Si c\'est impossible ET qu\'on peut reformuler sans « il » (« Un vent de panique soufflait »), c\'est impersonnel !'
      },
      {
        type: 'qcm',
        natureId: 'forme_pers_impers',
        sentence: 'Il soufflait un vent de panique.',
        prompt: 'Quelle est la forme de cette phrase sur l\'axe personnelle / impersonnelle ?',
        options: ['Forme personnelle', 'Forme impersonnelle', 'Forme passive'],
        answer: 1,
        hint: '« Il » représente-t-il quelqu\'un ? Peux-tu reformuler en « Un vent de panique soufflait » ?',
        explanationRight: 'Exact ! « Il » est impersonnel ET la phrase équivaut à « Un vent de panique soufflait » : forme impersonnelle.',
        explanationWrong: 'On ne peut pas remplacer « Il » par « Jean » (« Jean soufflait un vent de panique » change le sens). Ici « il » est impersonnel → forme impersonnelle.',
        testTip: '« Il » impersonnel + équivalence (« Un vent de panique soufflait ») = Forme impersonnelle.'
      },
      {
        type: 'qcm',
        natureId: 'forme_pers_impers',
        sentence: 'Il mange des haricots.',
        prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...',
        options: ['Personnelle', 'Impersonnelle', 'Passive'],
        answer: 0,
        hint: 'Peux-tu remplacer « Il » par « Jean » ou « Le garçon » ?',
        explanationRight: 'Exact ! « Il » renvoie à une personne précise et s\'accorde avec le verbe « mange » : forme personnelle.',
        explanationWrong: 'Même si la phrase commence par « Il », ce pronom désigne une vraie personne (« Jean mange des haricots ») : forme personnelle.',
        testTip: 'Si « Il » peut être remplacé par un nom/prénom = Forme personnelle.'
      },
      {
        type: 'duel',
        natureId: 'forme_pers_impers',
        word: 'Il',
        sentenceA: 'Il souffle sur ses bougies d\'anniversaire.',
        sentenceB: 'Il soufflait un vent de panique.',
        prompt: 'Dans quelle phrase « Il » marque-t-il la FORME IMPERSONNELLE ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Dans quelle phrase « Il » ne désigne-t-il personne ?',
        explanationRight: 'Bravo ! En B, « Il » est impersonnel (= « Un vent de panique soufflait »). En A, « Il » désigne la personne qui fête son anniversaire (forme personnelle).',
        explanationWrong: 'En A, « Il » représente une personne réelle (on peut dire « Léo souffle sur ses bougies »). L\'impersonnel est en B.',
        testTip: 'Même verbe (« souffler »), mais en B « il » ne désigne personne = Forme impersonnelle.'
      },
      {
        type: 'qcm',
        natureId: 'forme_pers_impers',
        sentence: 'Il arrive parfois des accidents imprévus.',
        prompt: 'Quelle phrase non impersonnelle prouve l\'équivalence de cette phrase impersonnelle ?',
        options: [
          'Des accidents imprévus arrivent parfois.',
          'Parfois il est arrivé des accidents.',
          'Des accidents imprévus sont arrivés par lui.'
        ],
        answer: 0,
        hint: 'Place le sujet réel (« Des accidents imprévus ») en tête de phrase et accorde le verbe !',
        explanationRight: 'Parfait ! « Il arrive parfois des accidents imprévus. » équivaut bien à « Des accidents imprévus arrivent parfois. » : les 2 conditions de la forme impersonnelle sont réunies.',
        explanationWrong: 'Pour vérifier l\'équivalence non impersonnelle, on retire « il » et on met le sujet réel (« Des accidents imprévus ») devant le verbe conjugué.',
        testTip: 'Test d\'équivalence : Sujet réel + verbe accordé (« Des accidents imprévus arrivent parfois »).'
      },
      {
        type: 'qcm',
        natureId: 'forme_pers_impers',
        sentence: 'Un vent de panique soufflait.',
        prompt: 'Cette phrase est de forme...',
        options: ['Personnelle', 'Impersonnelle', 'Passive'],
        answer: 0,
        hint: 'Le verbe « soufflait » a-t-il un sujet exprimé qui s\'accorde avec lui ?',
        explanationRight: 'Exact ! Ici le sujet « Un vent de panique » est exprimé et accorde le verbe : c\'est la forme personnelle (l\'équivalent non impersonnel).',
        explanationWrong: 'Il n\'y a pas de « il » impersonnel ici ! Le sujet réel « Un vent de panique » est en position sujet : forme personnelle.',
        testTip: 'Pas de « il » impersonnel + sujet exprimé = Forme personnelle.'
      },
      {
        type: 'duel',
        natureId: 'forme_pers_impers',
        word: 'Il',
        sentenceA: 'Il manque deux pièces à ce puzzle.',
        sentenceB: 'Il manque toujours son bus le lundi.',
        prompt: 'Quelle phrase est à la FORME IMPERSONNELLE ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 0,
        hint: 'Essaie de reformuler en mettant le groupe après le verbe en position sujet.',
        explanationRight: 'Exact ! En A, « Il manque deux pièces » équivaut à « Deux pièces manquent à ce puzzle » : forme impersonnelle. En B, « Il » est une personne.',
        explanationWrong: 'En B, « Il » désigne un élève/quelqu\'un qui rate son bus (personnel). En A, « Deux pièces manquent » = impersonnel.',
        testTip: '« Il manque deux pièces » = « Deux pièces manquent » → Forme impersonnelle.'
      },
      {
        type: 'ardoise',
        natureId: 'forme_pers_impers',
        title: 'Exercice sur ardoise — Test d\'équivalence',
        prompt: 'Transforme à la forme impersonnelle sur ton ardoise : « Une pluie fine tombait sur la ville. »',
        checklist: [
          'Pronom impersonnel « Il » + verbe au singulier : « Il tombait »',
          'Sujet réel déplacé après le verbe : « une pluie fine sur la ville »',
          'Résultat : « Il tombait une pluie fine sur la ville. »'
        ]
      }
    ]
  },
  {
    id: 6,
    title: 'Cumul des Formes & Pièges Avancés',
    subtitle: 'Analyser une phrase complète : 1 type + jusqu\'à 5 formes cumulées',
    cards: [
      {
        type: 'memo',
        tag: 'Mémo — Étape 6',
        title: 'La méthode en 2 temps (1 Type + 5 Axes de Formes)',
        body: 'Pour ne JAMAIS rien oublier devant une phrase complexe :\n\n1. Trouve d\'abord son UNIQUE TYPE : Déclaratif (assertif), Interrogatif ou Impératif (injonctif).\n2. Passe ensuite en revue les 5 AXES de formes (qui se cumulent) :\n   • Affirmative ou Négative ?\n   • Active ou Passive ?\n   • Neutre ou Emphatique (extraction / détachement / combinaison) ?\n   • Personnelle ou Impersonnelle ?\n   • Exclamative (oui ou non) ?\n\nExemple phare de la fiche :\n« Ce sont des haricots qui n\'ont pas été mangés par lui ! »\n→ Type déclaratif + formes négative, passive, personnelle, exclamative et emphatique !',
        tip: 'Astuce contrôle : vérifie les 5 axes dans ta tête un par un (A/N, Act/Pass, Neu/Emph, Pers/Imp, Excl) !'
      },
      {
        type: 'qcm',
        natureId: 'forme_cumul',
        sentence: 'Ce sont des haricots qui n\'ont pas été mangés par lui !',
        prompt: 'Quel est le TYPE de cette phrase célèbre de ta fiche ?',
        options: ['Type déclaratif (assertif)', 'Type exclamatif', 'Type impératif'],
        answer: 0,
        hint: 'Même avec 5 formes cumulées et un « ! », elle constate un fait.',
        explanationRight: 'Exact ! Elle présente un fait comme vrai → type déclaratif (assertif). Le « ! » est sa forme exclamative.',
        explanationWrong: 'Rappel : l\'exclamation est une forme, jamais un type. Cette phrase constate un fait → type déclaratif.',
        testTip: 'Ne te laisse pas distraire par le « ! » ou la longueur : demande-toi si on affirme, questionne ou ordonne.'
      },
      {
        type: 'qcm',
        natureId: 'forme_cumul',
        sentence: 'Ce sont des haricots qui n\'ont pas été mangés par lui !',
        prompt: 'Quelles sont les 5 FORMES cumulées dans cette phrase ?',
        options: [
          'Négative, passive, personnelle, exclamative et emphatique',
          'Négative, active, personnelle, exclamative et neutre',
          'Affirmative, passive, impersonnelle, exclamative et emphatique'
        ],
        answer: 0,
        hint: 'Vérifie chaque indice : « n\'... pas », « ont été mangés par lui », « ! », « Ce sont... qui ».',
        explanationRight: 'Parfait ! Négative (n\'... pas), passive (ont été mangés par lui), personnelle, exclamative (!) et emphatique (extraction « Ce sont... qui »).',
        explanationWrong: 'Repère bien chaque marqueur : n\'... pas (négative) + ont été mangés par lui (passive) + Ce sont... qui (emphatique) + ! (exclamative) + personnelle.',
        testTip: 'Les 5 formes se repèrent chacune par un indice précis !'
      },
      {
        type: 'qcm',
        natureId: 'forme_cumul',
        sentence: 'Il ne soufflait aucun vent de panique.',
        prompt: 'Quelles formes retrouve-t-on dans cette phrase ?',
        options: [
          'Négative et impersonnelle (entre autres)',
          'Affirmative et impersonnelle',
          'Négative et passive'
        ],
        answer: 0,
        hint: 'Observe « ne... aucun » et « Il soufflait » (= Aucun vent de panique ne soufflait).',
        explanationRight: 'Bravo ! « ne... aucun » marque la forme négative, et « Il soufflait » (= Aucun vent ne soufflait) marque la forme impersonnelle.',
        explanationWrong: 'Il y a une négation (« ne... aucun ») et le tour impersonnel « Il soufflait » → formes négative et impersonnelle.',
        testTip: 'La forme impersonnelle peut très bien se cumuler avec la forme négative !'
      },
      {
        type: 'qcm',
        natureId: 'forme_cumul',
        sentence: 'Tes amis, n\'ont-ils pas été prévenus par Marie ?',
        prompt: 'Quel est le TYPE et quelles formes majeures cumule cette phrase ?',
        options: [
          'Type interrogatif + formes négative, passive et emphatique (détachement)',
          'Type déclaratif + formes négative, active et emphatique',
          'Type interrogatif + formes affirmative, passive et neutre'
        ],
        answer: 0,
        hint: 'Repère « ? », « n\'... pas », « ont été prévenus par Marie » et « Tes amis, ... ils ».',
        explanationRight: 'Excellent ! Type interrogatif (?) + négative (n\'... pas) + passive (ont été prévenus par Marie) + emphatique par détachement (Tes amis, ... ils) + personnelle.',
        explanationWrong: 'Décompose étape par étape : « ? » = interrogatif · « n\'... pas » = négative · « ont été prévenus par » = passive · « Tes amis, ... ils » = emphatique.',
        testTip: 'Une phrase interrogative peut cumuler négation, passif et emphase !'
      },
      {
        type: 'qcm',
        natureId: 'forme_cumul',
        prompt: 'Parmi ces combinaisons de formes, laquelle est IMPOSSIBLE dans une même phrase simple ?',
        options: [
          'Forme négative + forme passive + forme emphatique',
          'Forme neutre + forme emphatique',
          'Forme négative + forme impersonnelle + forme exclamative'
        ],
        answer: 1,
        hint: 'Cherche deux formes qui appartiennent au MÊME couple d\'opposition.',
        explanationRight: 'Exact ! La forme neutre et la forme emphatique s\'opposent directement : une phrase est soit neutre, soit emphatique, jamais les deux.',
        explanationWrong: 'On peut cumuler des formes d\'axes différents, mais jamais deux contraires (comme neutre et emphatique, ou affirmative et négative).',
        testTip: 'Oppositions exclusives : Aff/Nég · Act/Pass · Neutre/Emph · Pers/Impers.'
      },
      {
        type: 'duel',
        natureId: 'forme_neutre_emph',
        word: 'priorité',
        sentenceA: 'C\'est ton travail qui doit être ta priorité !',
        sentenceB: 'Ton travail, c\'est ce qui doit être ta priorité !',
        prompt: 'Quelle phrase cumule forme exclamative ET emphatique par COMBINAISON (détachement + extraction) ?',
        options: ['Phrase A', 'Phrase B'],
        answer: 1,
        hint: 'Cherche la phrase qui a à la fois une virgule de détachement ET « c\'est... qui ».',
        explanationRight: 'Bravo ! En B, « Ton travail, » (détachement) + « c\'est ce qui » (extraction) = combinaison, plus le « ! » (exclamative). En A, c\'est une extraction seule.',
        explanationWrong: 'En A, il n\'y a que l\'extraction (« C\'est... qui »). C\'est en B qu\'on combine détachement + extraction.',
        testTip: 'Détachement (virgule) + Extraction (c\'est... qui) = Combinaison.'
      },
      {
        type: 'qcm',
        natureId: 'forme_cumul',
        sentence: 'Ne sois pas surpris par cette nouvelle !',
        prompt: 'Quelle analyse est exacte ?',
        options: [
          'Type impératif + formes négative, passive et exclamative',
          'Type exclamatif + formes négative et active',
          'Type déclaratif + formes négative et passive'
        ],
        answer: 0,
        hint: '« Ne sois pas surpris par... » : ordre à l\'impératif, négation, passif (« surpris par ») et « ! ».',
        explanationRight: 'Magnifique ! Type impératif (« sois »), forme négative (« Ne... pas »), forme passive (« être surpris par »), forme personnelle et forme exclamative (« ! »).',
        explanationWrong: 'Le verbe « sois » est à l\'impératif (type impératif), encadré par « Ne... pas » (négative), suivi de « surpris par » (passive) et d\'un « ! » (exclamative).',
        testTip: 'Même une phrase impérative peut être passive, négative et exclamative !'
      },
      {
        type: 'ardoise',
        natureId: 'forme_cumul',
        title: 'Exercice sur ardoise — Les 9 formes en couples',
        prompt: 'Avant le défi final, écris de mémoire sur ton ardoise les 9 formes de phrases en regroupant les 4 couples d\'opposition + la forme à part.',
        checklist: [
          'Affirmative ↔ Négative',
          'Active ↔ Passive',
          'Neutre ↔ Emphatique',
          'Personnelle ↔ Impersonnelle',
          '+ Forme exclamative (qui s\'ajoute à l\'un des 3 types)'
        ],
        tip: '4 couples (8 formes) + exclamative = 9 formes de phrases !'
      },
      {
        type: 'ardoise',
        natureId: 'forme_cumul',
        title: 'Exercice sur ardoise — Le Boss Final',
        prompt: 'Écris sur ton ardoise une phrase de type DÉCLARATIF qui cumule au moins 3 formes parmi : négative, passive, exclamative, emphatique.',
        checklist: [
          'Type déclaratif (ni question, ni ordre)',
          'Au moins 3 formes clairement identifiées et écrites sous ta phrase',
          'Ex de la fiche : « Ce sont des haricots qui n\'ont pas été mangés par lui ! » (5 formes)'
        ]
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L1 = [
  { natureId: 'type_declaratif', sentence: 'Il mange des haricots.', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Déclaratif (ou assertif)', 'Interrogatif', 'Impératif (ou injonctif)', 'Exclamatif'], answer: 0, hint: 'Elle affirme un fait présenté comme vrai.', expRight: 'Elle affirme quelque chose comme vrai : type déclaratif (ou assertif).', expWrong: 'Elle ne pose pas de question et ne donne pas d\'ordre : c\'est le type déclaratif.', testTip: 'Affirmer un fait = Type déclaratif (assertif).' },
  { natureId: 'type_interrogatif', sentence: 'Mange-t-il des haricots ?', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Déclaratif (ou assertif)', 'Interrogatif', 'Impératif (ou injonctif)', 'Exclamatif'], answer: 1, hint: 'Elle demande une information.', expRight: 'Elle sert à poser une question : type interrogatif.', expWrong: 'Le point d\'interrogation et l\'inversion sujet-verbe indiquent une question : type interrogatif.', testTip: 'Poser une question (?) = Type interrogatif.' },
  { natureId: 'type_imperatif', sentence: 'Mange les haricots !', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Exclamatif', 'Déclaratif', 'Impératif (ou injonctif)', 'Interrogatif'], answer: 2, hint: 'Elle donne un ordre (le « ! » indique la forme, pas le type).', expRight: 'Elle donne un ordre : type impératif (ou injonctif).', expWrong: 'L\'exclamation est une FORME, pas un type ! L\'acte ici est un ordre → type impératif.', testTip: 'Donner un ordre = Type impératif (injonctif).' },
  { natureId: 'forme_exclamative', sentence: 'Il mange des haricots !', prompt: 'Dans la terminologie moderne, l\'exclamation dans cette phrase est...', options: ['Un type de phrase', 'Une forme de phrase', 'Un groupe syntaxique', 'Une nature de mot'], answer: 1, hint: 'Il n\'existe que 3 types de phrases.', expRight: 'L\'exclamation est une nuance qui s\'ajoute à un des 3 types : c\'est une forme de phrase.', expWrong: 'L\'exclamation n\'est pas un acte de communication spécifique : elle est classée parmi les formes de phrases.', testTip: 'Exclamative = FORME, jamais TYPE.' },
  { natureId: 'type_declaratif', sentence: 'Il mange des haricots !', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type exclamatif', 'Type déclaratif (assertif)', 'Type impératif', 'Type interrogatif'], answer: 1, hint: 'Retire mentalement le « ! » pour voir l\'intention fondamentale.', expRight: 'Elle affirme un fait avec une nuance exclamative : son type reste déclaratif (assertif).', expWrong: 'Le « type exclamatif » n\'existe pas dans la fiche : elle affirme un fait → type déclaratif.', testTip: 'Toute phrase appartient à 1 des 3 types : déclaratif, interrogatif ou impératif.' },
  { natureId: 'forme_aff_neg', sentence: 'Il ne mange pas des haricots.', prompt: 'Quelle forme est mise en évidence ici ?', options: ['Forme affirmative', 'Forme négative', 'Forme passive', 'Forme impersonnelle'], answer: 1, hint: 'Observe la locution « ne ... pas ».', expRight: 'La négation « ne ... pas » nuance le procès négativement : forme négative.', expWrong: 'La présence de « ne ... pas » oppose cette phrase à la forme affirmative → forme négative.', testTip: 'ne... pas = Forme négative.' },
  { natureId: 'forme_aff_neg', sentence: 'Il mange des haricots.', prompt: 'À quelle forme s\'oppose directement la forme négative ?', options: ['Forme affirmative', 'Forme active', 'Forme neutre', 'Forme personnelle'], answer: 0, hint: 'Affirmer un fait vs le nier.', expRight: 'La forme affirmative s\'oppose directement à la forme négative.', expWrong: 'Active s\'oppose à passive, neutre à emphatique, personnelle à impersonnelle. L\'opposé de négative est affirmative.', testTip: 'Affirmative ↔ Négative.' },
  { natureId: 'forme_act_pass', sentence: 'Des haricots ont été mangés par lui.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active', 'Passive', 'Impersonnelle', 'Emphatique'], answer: 1, hint: 'Le sujet « Des haricots » subit l\'action.', expRight: 'Le sujet « Des haricots » subit l\'action (« ont été mangés par lui ») : forme passive.', expWrong: 'Les haricots subissent l\'action au lieu de l\'accomplir : c\'est la forme passive.', testTip: 'Sujet qui subit + être + participe passé (+ par) = Forme passive.' },
  { natureId: 'forme_act_pass', sentence: 'Le jardinier arrose les fleurs.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active', 'Passive', 'Emphatique', 'Impersonnelle'], answer: 0, hint: 'Le sujet « Le jardinier » accomplit l\'action.', expRight: 'Le sujet accomplit l\'action d\'arroser : forme active.', expWrong: 'Le sujet fait l\'action (il ne la subit pas) : c\'est la forme active.', testTip: 'Sujet agent = Forme active.' },
  { natureId: 'forme_neutre_emph', sentence: 'C\'est toi qui dois parler le premier.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Neutre', 'Emphatique', 'Passive', 'Impersonnelle'], answer: 1, hint: 'Le constituant « toi » est mis en relief par « C\'est... qui ».', expRight: '« C\'est toi qui... » met en relief un constituant : forme emphatique (par extraction).', expWrong: 'La phrase insiste volontairement sur « toi » grâce à « C\'est... qui » : c\'est la forme emphatique.', testTip: 'Mise en relief (« C\'est... qui ») = Forme emphatique.' },
  { natureId: 'forme_neutre_emph', sentence: 'Tes amis, je suis certain qu\'ils comprendront ta décision.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Neutre', 'Emphatique', 'Passive', 'Impersonnelle'], answer: 1, hint: '« Tes amis » est détaché en tête de phrase puis repris par « ils ».', expRight: 'Le groupe « Tes amis » est mis en relief par détachement : forme emphatique.', expWrong: 'Le déplacement en tête avec virgule et reprise par « ils » crée une mise en relief : forme emphatique.', testTip: 'Groupe détaché + pronom de reprise = Forme emphatique.' },
  { natureId: 'forme_neutre_emph', sentence: 'Ton travail, c\'est ce qui doit être ta priorité.', prompt: 'Cette phrase est à la forme emphatique car elle...', options: ['Met en relief un constituant', 'Contient un verbe à la voix passive', 'Utilise un « il » impersonnel', 'Exprime une négation'], answer: 0, hint: 'Elle insiste sur « Ton travail ».', expRight: 'La forme emphatique permet d\'insister sur un constituant en le mettant en relief (ici par combinaison).', expWrong: 'Il n\'y a ni passif, ni négation, ni tour impersonnel : elle met en relief « Ton travail » → forme emphatique.', testTip: 'Insister sur un constituant = Forme emphatique.' },
  { natureId: 'forme_neutre_emph', sentence: 'Tu dois parler le premier.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Neutre', 'Emphatique', 'Passive', 'Impersonnelle'], answer: 0, hint: 'Aucun élément n\'est détaché ni extrait.', expRight: 'Elle présente l\'information de manière objective sans mise en relief : forme neutre.', expWrong: 'Contrairement à « C\'est toi qui dois parler le premier », aucun élément n\'est mis en relief ici : forme neutre.', testTip: 'Sans mise en relief = Forme neutre.' },
  { natureId: 'forme_pers_impers', sentence: 'Il soufflait un vent de panique.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Personnelle', 'Impersonnelle', 'Passive', 'Emphatique'], answer: 1, hint: '« Il » ne renvoie à personne et la phrase équivaut à « Un vent de panique soufflait ».', expRight: 'Le verbe principal est à la voix impersonnelle et équivaut à « Un vent de panique soufflait » : forme impersonnelle.', expWrong: '« Il » ne désigne pas une personne ici : c\'est un « il » impersonnel → forme impersonnelle.', testTip: '« Il » impersonnel + équivalence = Forme impersonnelle.' },
  { natureId: 'forme_pers_impers', sentence: 'Un vent de panique soufflait.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Personnelle', 'Impersonnelle', 'Passive', 'Négative'], answer: 0, hint: 'Le verbe s\'accorde avec le sujet exprimé « Un vent de panique ».', expRight: 'Le verbe conjugué s\'accorde avec un sujet exprimé (pas de « il » impersonnel) : forme personnelle.', expWrong: 'Sans « il » impersonnel, avec un sujet réel exprimé en tête, la phrase est de forme personnelle.', testTip: 'Sujet exprimé qui s\'accorde = Forme personnelle.' },
  { natureId: 'type_declaratif', sentence: 'Les formes de phrases peuvent être cumulées.', prompt: 'Quel est le synonyme du type DÉCLARATIF ?', options: ['Assertif', 'Injonctif', 'Actif', 'Neutre'], answer: 0, hint: 'Mot proche de « assertion ».', expRight: 'Dans la fiche, le type déclaratif est aussi appelé type assertif.', expWrong: '« Injonctif » est le synonyme d\'impératif ; « actif » et « neutre » sont des formes. Déclaratif = Assertif.', testTip: 'Déclaratif = Assertif.' },
  { natureId: 'type_imperatif', sentence: 'Range tes affaires avant de sortir.', prompt: 'Quel est le synonyme du type IMPÉRATIF ?', options: ['Assertif', 'Injonctif', 'Emphatique', 'Impersonnel'], answer: 1, hint: 'Mot proche de « injonction » (ordre).', expRight: 'Dans la fiche, le type impératif est aussi appelé type injonctif.', expWrong: '« Assertif » correspond à déclaratif. L\'autre nom du type impératif est injonctif.', testTip: 'Impératif = Injonctif.' },
  { natureId: 'forme_aff_neg', sentence: 'Elle n\'a rien oublié.', prompt: 'Sur l\'axe affirmative / négative, cette phrase est de forme...', options: ['Affirmative', 'Négative', 'Passive', 'Impersonnelle'], answer: 1, hint: 'Repère « n\' ... rien ».', expRight: '« n\' ... rien » exprime une négation : forme négative.', expWrong: 'Même sans « pas », « n\' ... rien » met la phrase à la forme négative.', testTip: 'ne... rien / jamais / plus / personne = Forme négative.' },
  { natureId: 'forme_exclamative', sentence: 'Comme cette leçon est claire !', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type exclamatif', 'Type déclaratif (assertif)', 'Type impératif', 'Type interrogatif'], answer: 1, hint: 'Elle constate que la leçon est claire, avec une nuance exclamative.', expRight: 'Elle constate un fait (type déclaratif) nuancé par la forme exclamative (« Comme... ! »).', expWrong: 'L\'exclamation est une forme, jamais un type ! Elle constate un fait → type déclaratif.', testTip: 'Comme / Que / Quel + ! = Type déclaratif + forme exclamative.' },
  { natureId: 'forme_cumul', sentence: 'Toute phrase appartient nécessairement à...', prompt: 'Complète cette règle fondamentale de ta fiche :', options: ['L\'un des 3 types de phrases', 'L\'un des 4 types (avec l\'exclamatif)', 'Une seule forme de phrase maximum', 'Aucune forme si elle est déclarative'], answer: 0, hint: 'Une phrase a toujours 1 type obligatoire, et peut cumuler plusieurs formes.', expRight: 'Toute phrase appartient obligatoirement à 1 des 3 types : déclaratif, interrogatif ou impératif.', expWrong: 'Il n\'y a que 3 types (l\'exclamation est une forme), et une phrase cumule toujours plusieurs formes.', testTip: '1 type obligatoire (parmi 3) + plusieurs formes cumulées.' },
  { natureId: 'type_interrogatif', sentence: 'Pourquoi n\'es-tu pas venu hier ?', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type déclaratif', 'Type interrogatif', 'Type impératif', 'Type négatif'], answer: 1, hint: '« Négatif » est une forme, pas un type ! Quel est l\'acte de parole ici ?', expRight: 'Elle pose une question : type interrogatif (avec la forme négative « n\'... pas »).', expWrong: '« Négatif » est une forme de phrase. L\'acte réalisé est une question → type interrogatif.', testTip: 'Question (?) = Type interrogatif.' },
  { natureId: 'type_imperatif', sentence: 'Ne courez pas dans le couloir.', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type déclaratif', 'Type interrogatif', 'Type impératif (injonctif)', 'Type négatif'], answer: 2, hint: 'Même avec un point simple (.), le verbe « courez » donne une consigne/interdiction.', expRight: 'Le verbe est à l\'impératif pour donner une interdiction : type impératif (injonctif) + forme négative.', expWrong: 'Le point simple ne rend pas la phrase déclarative : le verbe « courez » sans sujet donne un ordre → type impératif.', testTip: 'Verbe à l\'impératif = Type impératif (même avec un point simple).' },
  { natureId: 'forme_act_pass', sentence: 'Les élèves ont été félicités par la directrice.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active', 'Passive', 'Impersonnelle', 'Négative'], answer: 1, hint: 'Les élèves font-ils ou subissent-ils l\'action de féliciter ?', expRight: 'Le sujet « Les élèves » subit l\'action (« ont été félicités par... ») : forme passive.', expWrong: 'C\'est la directrice qui félicite, les élèves subissent l\'action : forme passive.', testTip: 'être + participe passé + par = Forme passive.' },
  { natureId: 'forme_pers_impers', sentence: 'Il reste encore trois exercices.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Personnelle', 'Impersonnelle', 'Passive', 'Emphatique'], answer: 1, hint: 'Peux-tu dire « Trois exercices restent encore » ?', expRight: '« Il » est impersonnel ET la phrase équivaut à « Trois exercices restent encore » : forme impersonnelle.', expWrong: '« Il » ne renvoie à personne ici et on peut reformuler en « Trois exercices restent encore » : forme impersonnelle.', testTip: 'Test d\'équivalence réussi = Forme impersonnelle.' }
];

const PHRASES_EXAM_BANK_L2 = [
  { natureId: 'forme_neutre_emph', sentence: 'C\'est toi qui dois parler le premier.', prompt: 'Quel procédé précis crée ici la forme emphatique ?', options: ['L\'extraction', 'Le détachement', 'La combinaison des deux', 'La forme neutre'], answer: 0, hint: 'Repère l\'encadrement « C\'est ... qui ».', expRight: 'L\'encadrement par « C\'est ... qui » met en relief « toi » : c\'est l\'extraction.', expWrong: 'Il n\'y a pas de groupe isolé par une virgule : « C\'est... qui » est une extraction.', testTip: 'C\'est ... qui / que = Extraction.' },
  { natureId: 'forme_neutre_emph', sentence: 'Tes amis, je suis certain qu\'ils comprendront ta décision.', prompt: 'Quel procédé précis crée ici la forme emphatique ?', options: ['L\'extraction', 'Le détachement', 'La combinaison des deux', 'La voix passive'], answer: 1, hint: 'Un groupe est isolé par une virgule et repris par un pronom (« ils »).', expRight: 'Le groupe « Tes amis » est détaché en tête par une virgule et repris par « ils » : c\'est le détachement.', expWrong: 'Il n\'y a pas de présentatif « c\'est... qui/que » ici : c\'est uniquement un détachement.', testTip: 'Virgule + reprise pronominale = Détachement.' },
  { natureId: 'forme_neutre_emph', sentence: 'Ton travail, c\'est ce qui doit être ta priorité.', prompt: 'Quel procédé précis crée ici la forme emphatique ?', options: ['L\'extraction seule', 'Le détachement seul', 'La combinaison du détachement et de l\'extraction', 'La forme impersonnelle'], answer: 2, hint: 'Repère la virgule ET « c\'est ce qui ».', expRight: '« Ton travail, » (détachement) + « c\'est ce qui » (extraction) : c\'est la combinaison des deux moyens.', expWrong: 'Les deux procédés sont présents ensemble : détachement en tête + extraction « c\'est ce qui ».', testTip: 'Virgule + c\'est... qui/que = Combinaison.' },
  { natureId: 'forme_cumul', sentence: 'Ce sont des haricots qui n\'ont pas été mangés par lui !', prompt: 'Quelles sont TOUTES les formes cumulées dans cette phrase de la fiche ?', options: ['Négative, passive, personnelle, exclamative et emphatique', 'Négative, active, personnelle, exclamative et emphatique', 'Négative, passive, impersonnelle, exclamative et emphatique', 'Affirmative, passive, personnelle, exclamative et neutre'], answer: 0, hint: 'Vérifie chacun des 5 axes un par un.', expRight: 'Négative (n\'... pas), passive (ont été mangés par lui), personnelle, exclamative (!) et emphatique (Ce sont... qui).', expWrong: 'Elle est bien passive (« ont été mangés par lui ») et personnelle (pas de « il » impersonnel) : les 5 formes sont négative, passive, personnelle, exclamative et emphatique.', testTip: 'Vérifie toujours les 5 axes : Nég + Pass + Pers + Excl + Emph.' },
  { natureId: 'forme_act_pass', sentence: 'Elle est rentrée très tard hier soir.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Passive (car il y a « est »)', 'Active (passé composé avec l\'auxiliaire être)', 'Impersonnelle', 'Emphatique'], answer: 1, hint: 'Le sujet « Elle » fait-il l\'action de rentrer ou la subit-il ?', expRight: '« Elle » accomplit l\'action de rentrer : c\'est du passé composé à la forme active.', expWrong: 'Piège classique ! L\'auxiliaire « être » sert aussi au passé composé actif des verbes de mouvement (arriver, partir, rentrer...).', testTip: 'On ne peut pas dire « rentrée par quelqu\'un » → Forme active.' },
  { natureId: 'forme_act_pass', sentence: 'La fenêtre a été brisée pendant l\'orage.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active (car il n\'y a pas « par »)', 'Passive (complément d\'agent sous-entendu)', 'Impersonnelle', 'Emphatique'], answer: 1, hint: 'La fenêtre a-t-elle subi l\'action d\'être brisée ?', expRight: 'Le sujet « La fenêtre » subit l\'action (« a été brisée ») : forme passive même sans complément d\'agent.', expWrong: 'Le complément d\'agent (« par... ») n\'est pas obligatoire à la voix passive ! Le sujet subit l\'action → forme passive.', testTip: 'Sujet subissant l\'action + être + PP = Passif même sans « par ».' },
  { natureId: 'forme_pers_impers', sentence: 'Il soufflait un vent de panique.', prompt: 'Quelle condition vient COMPLÉTER la présence du « il » impersonnel dans la définition de ta fiche ?', options: ['La phrase doit équivaloir à une phrase non impersonnelle', 'La phrase doit contenir un point d\'exclamation', 'La phrase doit être à la voix passive', 'Le verbe doit être au présent'], answer: 0, hint: 'Pense à l\'équivalence : « Un vent de panique soufflait ».', expRight: 'La fiche précise : « il » impersonnel ET équivalence à une phrase non impersonnelle (« Un vent de panique soufflait »).', expWrong: 'La 2e condition de la fiche est de pouvoir considérer la phrase comme équivalente à une phrase non impersonnelle.', testTip: 'Forme impersonnelle = « il » impersonnel + équivalence non impersonnelle.' },
  { natureId: 'forme_pers_impers', sentence: 'Il souffle si fort sur les braises qu\'elles s\'enflamment.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Impersonnelle', 'Personnelle', 'Passive', 'Négative'], answer: 1, hint: '« Il » désigne-t-il une personne qui souffle ?', expRight: 'Ici « Il » désigne une personne réelle (sujet exprimé) : forme personnelle.', expWrong: 'Ne te fie pas au seul verbe « souffler » : ici « Il » désigne quelqu\'un (« Paul souffle sur les braises ») → forme personnelle.', testTip: 'Remplaçable par un prénom (« Paul ») = Forme personnelle.' },
  { natureId: 'type_declaratif', sentence: 'Je me demande si elle a réussi son examen.', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type interrogatif', 'Type déclaratif (assertif)', 'Type impératif', 'Type exclamatif'], answer: 1, hint: 'Y a-t-il un point d\'interrogation ? Est-ce une question directe ou rapportée ?', expRight: 'C\'est une interrogation indirecte intégrée dans une phrase qui affirme un constat : type déclaratif.', expWrong: 'Piège classique ! Une interrogation indirecte (« Je me demande si... ») se termine par un point et reste une phrase de type déclaratif.', testTip: 'Je me demande si... (.) = Type déclaratif.' },
  { natureId: 'forme_neutre_emph', sentence: 'C\'est un très bon film.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Emphatique par extraction', 'Neutre (simple présentatif sans extraction)', 'Emphatique par détachement', 'Impersonnelle'], answer: 1, hint: 'Y a-t-il un « qui » ou un « que » pour extraire un constituant d\'une phrase plus large ?', expRight: 'Sans « qui/que », « C\'est » joue ici un simple rôle de présentatif : la phrase est de forme neutre.', expWrong: 'Pour qu\'il y ait extraction emphatique, il faut « C\'est + constituant + qui/que » (ex : « C\'est ce film que j\'adore »). Ici, c\'est neutre.', testTip: 'C\'est + GN seul = Neutre · C\'est + GN + qui/que = Extraction emphatique.' },
  { natureId: 'forme_cumul', sentence: 'Ne lui mens jamais !', prompt: 'Quelle analyse complète est exacte ?', options: ['Type impératif + formes négative, active, neutre, personnelle et exclamative', 'Type exclamatif + formes négative et active', 'Type déclaratif + formes négative et exclamative', 'Type impératif + formes affirmative et exclamative'], answer: 0, hint: 'Ordre négatif (« Ne... jamais ») avec un « ! » et sans mise en relief.', expRight: 'Type impératif (ordre) + négative (ne... jamais) + active + neutre + personnelle + exclamative (!).', expWrong: 'L\'acte est un ordre négatif → type impératif, qui cumule négative, active, neutre, personnelle et exclamative.', testTip: 'Vérifie toujours le type d\'abord, puis chaque forme.' },
  { natureId: 'forme_cumul', sentence: 'Ce roman, c\'est par un auteur célèbre qu\'il a été écrit !', prompt: 'Quelles formes sont présentes dans cette phrase ?', options: ['Affirmative, passive, personnelle, exclamative et emphatique (combinaison)', 'Négative, passive, personnelle, exclamative et neutre', 'Affirmative, active, personnelle, exclamative et emphatique (détachement seul)', 'Affirmative, passive, impersonnelle, exclamative et emphatique'], answer: 0, hint: 'Observe « Ce roman, » + « c\'est ... qu\' » + « a été écrit par » + « ! ».', expRight: 'Affirmative + passive (a été écrit par) + personnelle + exclamative (!) + emphatique par combinaison (détachement « Ce roman, » + extraction « c\'est... qu\' »).', expWrong: 'Décompose : pas de négation (affirmative), « a été écrit par » (passive), « Ce roman, c\'est... qu\' » (emphatique par combinaison) et « ! » (exclamative).', testTip: 'Combinaison = Détachement + Extraction dans la même phrase.' },
  { natureId: 'forme_cumul', sentence: 'Il ne manque plus que deux réponses !', prompt: 'Quelles formes retrouve-t-on dans cette phrase ?', options: ['Négative (restrictive), active, neutre, impersonnelle et exclamative', 'Affirmative, passive, personnelle et exclamative', 'Négative, passive, impersonnelle et neutre', 'Affirmative, active, personnelle et exclamative'], answer: 0, hint: '« ne... plus que » + « Il manque » (= Deux réponses manquent) + « ! ».', expRight: 'Elle cumule les formes négative/restrictive (ne... plus que), active, neutre, impersonnelle (= Deux réponses manquent encore) et exclamative (!).', expWrong: '« Il » est impersonnel (= Deux réponses manquent), le « ! » marque l\'exclamative, et « ne... plus » marque la négation.', testTip: 'Impersonnelle + Exclamative + Négative peuvent se cumuler !' },
  { natureId: 'forme_neutre_emph', sentence: 'Je ne l\'ai jamais vue, cette maison.', prompt: 'Quel procédé emphatique est utilisé ici (même en fin de phrase) ?', options: ['L\'extraction', 'Le détachement', 'La combinaison des deux', 'Aucun (forme neutre)'], answer: 1, hint: '« cette maison » est isolée par une virgule à droite et annoncée par le pronom « l\' ».', expRight: 'Le détachement peut aussi se faire à droite (en fin de phrase), avec reprise/annonce par le pronom « l\' » : forme emphatique par détachement.', expWrong: 'Un groupe isolé par une virgule et doublé d\'un pronom (« l\' » ... « cette maison ») est toujours un détachement, qu\'il soit au début ou à la fin.', testTip: 'Détachement à gauche OU à droite + pronom = Forme emphatique par détachement.' },
  { natureId: 'forme_cumul', sentence: 'N\'est-ce pas toi qui as cassé ce vase ?', prompt: 'Quel est le TYPE et quelles formes majeures cumule cette phrase ?', options: ['Type interrogatif + formes négative, active, personnelle et emphatique (extraction)', 'Type déclaratif + formes négative, passive et emphatique', 'Type interrogatif + formes affirmative, active et neutre', 'Type impératif + formes négative et emphatique'], answer: 0, hint: 'Repère « ? », « N\'... pas » et « est-ce ... qui ».', expRight: 'Type interrogatif (?) + négative (N\'... pas) + active (as cassé) + personnelle + emphatique par extraction (est-ce toi qui).', expWrong: '« est-ce toi qui » est l\'extraction à la forme interrogative, associée à la négation « N\'... pas ».', testTip: 'Est-ce ... qui ? = Extraction dans une phrase interrogative.' },
  { natureId: 'forme_cumul', sentence: 'Parmi ces affirmations, laquelle est VRAIE ?', prompt: 'Choisis la seule affirmation grammaticalement exacte :', options: ['Une phrase peut cumuler les formes négative, passive, exclamative et emphatique', 'Une phrase peut cumuler les types déclaratif et exclamatif', 'Une phrase peut cumuler les formes active et passive sur le même verbe', 'Une phrase peut n\'appartenir à aucun des 3 types'], answer: 0, hint: 'Relis la règle sur les 3 types obligatoires et le cumul des formes.', expRight: 'Les formes d\'axes différents se cumulent librement (exactement comme l\'exemple final de la fiche !).', expWrong: 'Toute phrase a exactement 1 type parmi 3 (l\'exclamatif est une forme), et on ne cumule jamais deux formes opposées (actif + passif).', testTip: '1 seul type obligatoire · Cumul de formes d\'axes différents.' },
  { natureId: 'forme_pers_impers', sentence: 'Il se prépare un violent orage.', prompt: 'Quelle phrase non impersonnelle est équivalente à cette phrase impersonnelle ?', options: ['Un violent orage se prépare.', 'Un violent orage est préparé par lui.', 'Il prépare un violent orage.', 'Ce n\'est pas un violent orage qui se prépare.'], answer: 0, hint: 'Supprime « Il » et place le sujet réel en tête.', expRight: '« Il se prépare un violent orage. » équivaut bien à « Un violent orage se prépare. » : c\'est la forme impersonnelle.', expWrong: 'Pour tester l\'équivalence non impersonnelle, on place le sujet réel (« Un violent orage ») devant le verbe (« se prépare »).', testTip: 'Il + verbe + sujet réel ⇔ Sujet réel + verbe.' },
  { natureId: 'type_imperatif', sentence: 'Que personne ne bouge !', prompt: 'Quel est le TYPE de cette phrase qui donne un ordre au subjonctif ?', options: ['Type impératif (ou injonctif)', 'Type exclamatif', 'Type interrogatif', 'Type neutre'], answer: 0, hint: 'Quelle est l\'intention de communication du locuteur ?', expRight: 'Le locuteur donne un ordre / une injonction (même au subjonctif) : type impératif (ou injonctif) + formes négative et exclamative.', expWrong: 'Le type dépend de l\'intention de communication : ici on donne un ordre (injonction) → type impératif (injonctif).', testTip: 'Ordre / injonction (impératif, subjonctif ou infinitif) = Type impératif (injonctif).' },
  { natureId: 'forme_neutre_emph', sentence: 'Ces haricots, c\'est lui qui les a cuisinés.', prompt: 'Quel procédé emphatique est utilisé ici ?', options: ['L\'extraction seule', 'Le détachement seul', 'La combinaison du détachement et de l\'extraction', 'La forme neutre'], answer: 2, hint: 'Regarde « Ces haricots, ... les » ET « c\'est lui qui ».', expRight: 'On cumule le détachement (« Ces haricots, ... les ») ET l\'extraction (« c\'est lui qui ») : combinaison des deux moyens.', expWrong: 'Les deux procédés sont réunis dans la même phrase : détachement + extraction = combinaison.', testTip: 'Détachement + Extraction = Combinaison.' },
  { natureId: 'forme_act_pass', sentence: 'Des haricots sont mangés chaque jour à la cantine.', prompt: 'Sur l\'axe actif / passif, quelle est la forme de cette phrase ?', options: ['Forme active', 'Forme passive', 'Forme impersonnelle', 'Forme emphatique'], answer: 1, hint: 'Les haricots mangent-ils ou sont-ils mangés ?', expRight: 'Le sujet « Des haricots » subit l\'action (auxiliaire être au présent + participe passé « mangés ») : forme passive.', expWrong: 'Même sans complément d\'agent (« par les élèves »), le sujet subit l\'action → forme passive.', testTip: 'être + participe passé (action subie) = Forme passive.' },
  { natureId: 'forme_cumul', sentence: 'La leçon n\'a pas été comprise par tout le monde.', prompt: 'Quelles formes cette phrase déclarative cumule-t-elle ?', options: ['Négative, passive, neutre et personnelle', 'Négative, active, neutre et personnelle', 'Affirmative, passive, emphatique et personnelle', 'Négative, passive, neutre et impersonnelle'], answer: 0, hint: 'Vérifie : « n\'... pas », « a été comprise par », aucune mise en relief, sujet réel « La leçon ».', expRight: 'Négative (n\'... pas), passive (a été comprise par), neutre (pas de mise en relief) et personnelle (sujet « La leçon »).', expWrong: 'Elle comporte une négation (« n\'... pas »), un passif (« a été comprise par »), aucun relief (neutre) et un vrai sujet (personnelle).', testTip: 'Analyse les 4 couples : Négative + Passive + Neutre + Personnelle.' },
  { natureId: 'forme_exclamative', sentence: 'Tu n\'as pas encore fini tes devoirs ?!', prompt: 'Peut-on cumuler le type interrogatif avec la forme exclamative ?', options: ['Oui, l\'exclamation est une forme qui peut s\'ajouter aux 3 types', 'Non, l\'interrogation et l\'exclamation sont deux types incompatibles', 'Non, la forme exclamative ne va qu\'avec le type déclaratif', 'Oui, mais uniquement à la forme affirmative'], answer: 0, hint: 'Relis la remarque de la fiche sur l\'exclamation.', expRight: 'Exact ! L\'exclamation est une nuance (une forme) susceptible de s\'ajouter à l\'un des 3 types (déclaratif, interrogatif ou impératif).', expWrong: 'Comme l\'exclamation est une FORME et non un type, elle peut s\'ajouter au déclaratif, à l\'impératif ET à l\'interrogatif.', testTip: 'Forme exclamative compatible avec les 3 types !' },
  { natureId: 'forme_pers_impers', sentence: 'Il a neigé toute la nuit sur les sommets.', prompt: 'Pourquoi le « Il » de « Il a neigé » est-il différent du « Il » de « Il mange des haricots » ?', options: ['Il est impersonnel (ne renvoie à aucune personne ni chose)', 'Il est au pluriel', 'Il est à la voix passive', 'Il marque une extraction emphatique'], answer: 0, hint: 'Peux-tu remplacer « Il » par un prénom devant « a neigé » ?', expRight: 'Le « il » météorologique ne renvoie à aucune personne ni chose : c\'est un « il » impersonnel.', expWrong: 'Dans « Il a neigé », « Il » ne désigne personne (impossible de dire « Paul a neigé ») : il est impersonnel.', testTip: 'Verbes impersonnels : « il » ne renvoie à rien.' },
  { natureId: 'forme_cumul', sentence: 'Mange-t-il vraiment tous ses haricots !', prompt: 'Quels sont le TYPE et les FORMES de cette phrase ?', options: ['Type interrogatif + formes affirmative, active, neutre, personnelle et exclamative', 'Type exclamatif + formes interrogative et active', 'Type déclaratif + formes affirmative et exclamative', 'Type impératif + formes affirmative et exclamative'], answer: 0, hint: 'L\'inversion « Mange-t-il » marque le type interrogatif, et le « ! » ajoute la forme exclamative.', expRight: 'L\'inversion sujet-verbe (« Mange-t-il ») indique le type interrogatif ; le « ! » ajoute la forme exclamative (avec affirmative, active, neutre, personnelle).', expWrong: 'Il n\'y a pas de « type exclamatif » : l\'inversion marque le type interrogatif, nuancé par la forme exclamative.', testTip: 'Inversion sujet-verbe = Interrogatif · « ! » = Forme exclamative.' }
];


const PHRASES_EXAM_BANK_L1_S2 = [
  { natureId: 'type_declaratif', sentence: 'Le train entre lentement en gare.', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Déclaratif (ou assertif)', 'Interrogatif', 'Impératif (ou injonctif)', 'Exclamatif'], answer: 0, hint: 'Elle énonce un fait présenté comme vrai.', expRight: 'Elle affirme un fait sans question ni ordre : type déclaratif (ou assertif).', expWrong: 'Il n\'y a ni question ni ordre : c\'est le type déclaratif.', testTip: 'Affirmer un fait = Type déclaratif.' },
  { natureId: 'type_interrogatif', sentence: 'Est-ce que tu as compris cet exercice ?', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Déclaratif', 'Interrogatif', 'Impératif', 'Exclamatif'], answer: 1, hint: 'Repère « Est-ce que » et le « ? ».', expRight: 'Elle pose une question directe : type interrogatif.', expWrong: 'La locution « Est-ce que » et le point d\'interrogation marquent le type interrogatif.', testTip: 'Question directe (?) = Type interrogatif.' },
  { natureId: 'type_imperatif', sentence: 'Relis attentivement ta copie !', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Exclamatif', 'Déclaratif', 'Impératif (ou injonctif)', 'Interrogatif'], answer: 2, hint: 'Le verbe « Relis » donne un conseil/ordre ; le « ! » indique la forme.', expRight: 'Elle donne un ordre/conseil : type impératif (ou injonctif) + forme exclamative.', expWrong: 'L\'exclamation est une forme, jamais un type ! L\'acte réalisé est une injonction → type impératif.', testTip: 'Ordre / conseil = Type impératif.' },
  { natureId: 'forme_exclamative', sentence: 'Quelle magnifique victoire !', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type exclamatif', 'Type déclaratif (assertif)', 'Type interrogatif', 'Type impératif'], answer: 1, hint: 'Rappel : il n\'existe que 3 types de phrases.', expRight: 'Elle exprime un constat avec intensité : type déclaratif + forme exclamative.', expWrong: 'L\'exclamation est une FORME, pas un type : cette phrase constate un fait → type déclaratif.', testTip: '3 types seulement : déclaratif, interrogatif, impératif.' },
  { natureId: 'forme_aff_neg', sentence: 'Il ne lit plus de bandes dessinées.', prompt: 'Sur l\'axe affirmative / négative, quelle est la forme de cette phrase ?', options: ['Forme affirmative', 'Forme négative', 'Forme passive', 'Forme neutre'], answer: 1, hint: 'Repère « ne ... plus ».', expRight: '« ne ... plus » nuance le procès négativement : forme négative.', expWrong: '« ne ... plus » marque la négation : forme négative.', testTip: 'ne... plus = Forme négative.' },
  { natureId: 'forme_aff_neg', sentence: 'Nous avons terminé la leçon à temps.', prompt: 'Sur l\'axe affirmative / négative, cette phrase est de forme...', options: ['Affirmative', 'Négative', 'Passive', 'Impersonnelle'], answer: 0, hint: 'Elle exprime un fait sans aucune négation.', expRight: 'Elle affirme un fait sans négation : forme affirmative.', expWrong: 'Il n\'y a aucune marque de négation : c\'est la forme affirmative.', testTip: 'Sans négation = Forme affirmative.' },
  { natureId: 'forme_act_pass', sentence: 'La lettre a été distribuée par le facteur.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active', 'Passive', 'Impersonnelle', 'Emphatique'], answer: 1, hint: 'Le sujet « La lettre » subit l\'action.', expRight: 'Le sujet « La lettre » subit l\'action (« a été distribuée par ») : forme passive.', expWrong: 'C\'est le facteur qui fait l\'action, la lettre la subit : forme passive.', testTip: 'être + PP + par = Forme passive.' },
  { natureId: 'forme_act_pass', sentence: 'Le facteur distribue le courrier chaque matin.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active', 'Passive', 'Neutre', 'Impersonnelle'], answer: 0, hint: 'Le sujet « Le facteur » accomplit l\'action.', expRight: 'Le sujet « Le facteur » fait l\'action : forme active.', expWrong: 'Le sujet accomplit l\'action (il ne la subit pas) : forme active.', testTip: 'Sujet qui fait l\'action = Forme active.' },
  { natureId: 'forme_neutre_emph', sentence: 'C\'est ce film que j\'ai préféré.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Neutre', 'Emphatique', 'Passive', 'Impersonnelle'], answer: 1, hint: 'Repère la mise en relief « C\'est ... que ».', expRight: '« C\'est ... que » met en relief « ce film » : forme emphatique (extraction).', expWrong: 'L\'encadrement « C\'est ... que » insiste sur un constituant : forme emphatique.', testTip: 'C\'est ... qui/que = Forme emphatique.' },
  { natureId: 'forme_neutre_emph', sentence: 'Ce film, je l\'ai vu trois fois.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Neutre', 'Emphatique', 'Passive', 'Impersonnelle'], answer: 1, hint: '« Ce film » est détaché en tête et repris par « l\' ».', expRight: 'Détachement en tête + reprise par le pronom « l\' » : forme emphatique.', expWrong: 'Le déplacement en tête avec virgule et reprise pronominale marque la forme emphatique.', testTip: 'Virgule + pronom de reprise = Forme emphatique.' },
  { natureId: 'forme_neutre_emph', sentence: 'J\'ai vu ce film trois fois.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Neutre', 'Emphatique', 'Passive', 'Impersonnelle'], answer: 0, hint: 'Aucun constituant n\'est extrait ni détaché.', expRight: 'Information présentée objectivement sans mise en relief : forme neutre.', expWrong: 'Il n\'y a ni extraction ni détachement ici : forme neutre.', testTip: 'Sans mise en relief = Forme neutre.' },
  { natureId: 'forme_pers_impers', sentence: 'Il tombe de gros flocons sur la cour.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Personnelle', 'Impersonnelle', 'Passive', 'Emphatique'], answer: 1, hint: '« Il » ne désigne personne ET on peut dire « De gros flocons tombent sur la cour ».', expRight: '« Il » impersonnel + équivalence « De gros flocons tombent » : forme impersonnelle.', expWrong: '« Il » ne renvoie à personne et équivaut à une phrase non impersonnelle : forme impersonnelle.', testTip: '« Il » impersonnel + équivalence = Forme impersonnelle.' },
  { natureId: 'forme_pers_impers', sentence: 'De gros flocons tombent sur la cour.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Personnelle', 'Impersonnelle', 'Passive', 'Négative'], answer: 0, hint: 'Le verbe s\'accorde avec le sujet exprimé « De gros flocons ».', expRight: 'Sujet réel exprimé qui accorde le verbe : forme personnelle.', expWrong: 'Sans « il » impersonnel, la phrase est à la forme personnelle.', testTip: 'Sujet exprimé qui accorde le verbe = Forme personnelle.' },
  { natureId: 'forme_exclamative', sentence: 'Ouvre vite cette fenêtre !', prompt: 'Quels sont le TYPE et la nuance finale de cette phrase ?', options: ['Type impératif + forme exclamative', 'Type exclamatif + forme impérative', 'Type déclaratif + forme exclamative', 'Type interrogatif + forme exclamative'], answer: 0, hint: 'Ordre donné à l\'impératif + point d\'exclamation.', expRight: 'L\'ordre donne le type impératif (injonctif) et le « ! » ajoute la forme exclamative.', expWrong: '« Exclamatif » est toujours une forme et « impératif » est un type.', testTip: 'Impératif = Type · Exclamative = Forme.' },
  { natureId: 'forme_aff_neg', sentence: 'Rien ne semble l\'inquiéter.', prompt: 'Sur l\'axe affirmative / négative, cette phrase est de forme...', options: ['Affirmative', 'Négative', 'Passive', 'Impersonnelle'], answer: 1, hint: 'Observe « Rien ne ... ».', expRight: '« Rien ne » exprime une négation : forme négative.', expWrong: 'Même sans « pas », « Rien ne » met la phrase à la forme négative.', testTip: 'Rien ne / Personne ne = Forme négative.' },
  { natureId: 'type_interrogatif', sentence: 'Où as-tu rangé tes notes de cours ?', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Déclaratif', 'Interrogatif', 'Impératif', 'Emphatique'], answer: 1, hint: 'Elle demande une information.', expRight: 'Elle pose une question directe : type interrogatif.', expWrong: '« Emphatique » est une forme ; ici la phrase pose une question → type interrogatif.', testTip: 'Mot interrogatif + ? = Type interrogatif.' },
  { natureId: 'forme_act_pass', sentence: 'Ce pont a été construit au XIXe siècle.', prompt: 'Sur l\'axe actif / passif, cette phrase est de forme...', options: ['Active', 'Passive', 'Impersonnelle', 'Emphatique'], answer: 1, hint: 'Le pont subit l\'action d\'être construit.', expRight: 'Le sujet « Ce pont » subit l\'action (« a été construit ») : forme passive.', expWrong: 'Le complément d\'agent (« par des ingénieurs ») est sous-entendu : forme passive.', testTip: 'Sujet qui subit l\'action = Forme passive.' },
  { natureId: 'forme_cumul', sentence: 'Combien de formes de phrases différentes sont listées dans ta fiche ?', prompt: 'Choisis le bon décompte :', options: ['9 formes (4 couples d\'opposition + la forme exclamative)', '3 formes (déclarative, interrogative, impérative)', '4 formes seulement', '2 formes (affirmative et négative)'], answer: 0, hint: 'Aff/Nég, Act/Pass, Neutre/Emph, Pers/Impers + Exclamative.', expRight: '4 couples (8 formes) + la forme exclamative = 9 formes de phrases.', expWrong: 'Déclaratif, interrogatif et impératif sont les 3 TYPES. Les formes sont au nombre de 9.', testTip: '3 Types · 9 Formes.' },
  { natureId: 'type_imperatif', sentence: 'Soyez prudents sur la route.', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type déclaratif', 'Type interrogatif', 'Type impératif (ou injonctif)', 'Type passif'], answer: 2, hint: 'Le verbe « Soyez » est à l\'impératif (pas de sujet exprimé).', expRight: 'Même avec un point simple, « Soyez » donne une recommandation à l\'impératif : type impératif (injonctif).', expWrong: '« Passif » est une forme. Le verbe à l\'impératif sans sujet marque le type impératif.', testTip: 'Verbe à l\'impératif = Type impératif (injonctif).' },
  { natureId: 'forme_cumul', sentence: 'Pourquoi peut-on dire qu\'une phrase cumule plusieurs formes ?', prompt: 'Choisis la bonne explication :', options: ['Car les formes des 5 axes compatibles s\'additionnent sans changer le type', 'Car une phrase peut être à la fois affirmative et négative', 'Car une phrase peut avoir 3 types différents en même temps', 'Car la forme remplace le type de la phrase'], answer: 0, hint: 'On cumule des axes différents, jamais deux formes contraires.', expRight: 'Une phrase a 1 seul type obligatoire mais cumule plusieurs formes d\'axes différents.', expWrong: 'On ne cumule jamais deux contraires ni plusieurs types : on cumule les formes compatibles entre elles.', testTip: '1 Type + Cumul de formes compatibles.' }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  { natureId: 'forme_neutre_emph', sentence: 'C\'est demain que commencent les examens.', prompt: 'Quel procédé emphatique précis est employé ici ?', options: ['L\'extraction', 'Le détachement', 'La combinaison des deux', 'Aucun (forme neutre)'], answer: 0, hint: 'Repère « C\'est ... que » encadrant « demain ».', expRight: 'L\'encadrement « C\'est ... que » extrait le complément circonstanciel « demain » : extraction.', expWrong: 'Il n\'y a pas de virgule ni de reprise pronominale : « C\'est... que » est une extraction.', testTip: 'C\'est ... qui/que = Extraction.' },
  { natureId: 'forme_neutre_emph', sentence: 'Cette règle, je la connais par cœur maintenant.', prompt: 'Quel procédé emphatique précis est employé ici ?', options: ['L\'extraction', 'Le détachement', 'La combinaison des deux', 'Aucun (forme neutre)'], answer: 1, hint: '« Cette règle » est isolée par une virgule et reprise par « la ».', expRight: 'Groupe détaché en tête par une virgule et repris par « la » : détachement.', expWrong: 'Sans « c\'est... qui/que », un groupe isolé + repris par pronom est un détachement.', testTip: 'Virgule + reprise pronominale = Détachement.' },
  { natureId: 'forme_neutre_emph', sentence: 'Ta persévérance, c\'est elle qui fera la différence.', prompt: 'Quel procédé emphatique précis est employé ici ?', options: ['L\'extraction seule', 'Le détachement seul', 'La combinaison du détachement et de l\'extraction', 'La forme passive'], answer: 2, hint: 'Repère à la fois « Ta persévérance, » ET « c\'est elle qui ».', expRight: 'Détachement en tête (« Ta persévérance, ») + extraction (« c\'est elle qui ») : combinaison des deux.', expWrong: 'Les deux procédés sont réunis dans cette phrase : combinaison.', testTip: 'Virgule + c\'est... qui/que = Combinaison.' },
  { natureId: 'forme_act_pass', sentence: 'Les coureurs sont partis sous les applaudissements.', prompt: 'Sur l\'axe actif / passif, quelle est la forme de cette phrase ?', options: ['Forme passive', 'Forme active (passé composé avec être)', 'Forme impersonnelle', 'Forme emphatique'], answer: 1, hint: 'Les coureurs font-ils ou subissent-ils l\'action de partir ?', expRight: 'Les coureurs accomplissent l\'action de partir : passé composé à la forme active.', expWrong: 'Attention au piège de l\'auxiliaire « être » ! « partir » se conjugue avec être à la voix active.', testTip: 'Sujet qui FAIT l\'action = Forme active (même avec « être »).' },
  { natureId: 'forme_act_pass', sentence: 'Le musée est visité chaque année par des milliers de touristes.', prompt: 'Sur l\'axe actif / passif, quelle est la forme de cette phrase ?', options: ['Forme active', 'Forme passive', 'Forme impersonnelle', 'Forme neutre'], answer: 1, hint: 'Le sujet « Le musée » subit l\'action (« est visité par... »).', expRight: 'Le sujet « Le musée » subit l\'action au présent passif : forme passive.', expWrong: '« est visité par » est la voix passive au présent : forme passive.', testTip: 'être + PP + par = Forme passive.' },
  { natureId: 'forme_pers_impers', sentence: 'Il manquait deux pages dans ce manuel.', prompt: 'Quelle phrase non impersonnelle démontre la 2e condition de la forme impersonnelle ?', options: ['Deux pages manquaient dans ce manuel.', 'Ce manuel manquait de deux pages.', 'Il a manqué deux pages.', 'Deux pages ont été manquées.'], answer: 0, hint: 'Place le sujet réel « Deux pages » devant le verbe accordé.', expRight: '« Il manquait deux pages » ⇔ « Deux pages manquaient dans ce manuel » : forme impersonnelle.', expWrong: 'La reformulation non impersonnelle garde le même verbe accordé avec le sujet réel (« Deux pages manquaient »).', testTip: 'Il + verbe + sujet réel ⇔ Sujet réel + verbe.' },
  { natureId: 'forme_pers_impers', sentence: 'Il reste silencieux pendant tout le film.', prompt: 'Sur l\'axe personnelle / impersonnelle, cette phrase est de forme...', options: ['Impersonnelle', 'Personnelle', 'Passive', 'Négative'], answer: 1, hint: 'Peux-tu remplacer « Il » par « Valentin » ou « Mon ami » ?', expRight: '« Il » désigne une personne réelle (sujet exprimé) : forme personnelle.', expWrong: 'Ici « Il » n\'est pas impersonnel : il renvoie à quelqu\'un (« Mon ami reste silencieux ») → forme personnelle.', testTip: 'Remplaçable par un prénom = Forme personnelle.' },
  { natureId: 'type_declaratif', sentence: 'J\'ignore quand le colis arrivera.', prompt: 'Quel est le TYPE de cette phrase ?', options: ['Type interrogatif', 'Type déclaratif (assertif)', 'Type impératif', 'Type exclamatif'], answer: 1, hint: 'C\'est une interrogation indirecte terminée par un point.', expRight: 'Elle affirme un fait (« J\'ignore... ») avec une interrogation indirecte : type déclaratif.', expWrong: 'Une interrogation indirecte n\'a pas de « ? » et reste une phrase de type déclaratif.', testTip: 'J\'ignore / Je me demande + (.) = Type déclaratif.' },
  { natureId: 'forme_neutre_emph', sentence: 'C\'est une excellente idée.', prompt: 'Sur l\'axe neutre / emphatique, cette phrase est de forme...', options: ['Emphatique par extraction', 'Neutre (simple présentatif)', 'Emphatique par détachement', 'Impersonnelle'], answer: 1, hint: 'Y a-t-il un pronom relatif « qui » ou « que » après le nom ?', expRight: 'Sans « qui/que », « C\'est » est un simple présentatif : forme neutre.', expWrong: 'Pour qu\'il y ait extraction emphatique, il faut encadrer un constituant avec « C\'est ... qui/que ».', testTip: 'C\'est + GN seul = Forme neutre.' },
  { natureId: 'forme_cumul', sentence: 'Ce sont ces fautes qui n\'ont pas été corrigées !', prompt: 'Quelles formes cette phrase déclarative cumule-t-elle ?', options: ['Négative, passive, personnelle, exclamative et emphatique', 'Affirmative, passive, personnelle, exclamative et emphatique', 'Négative, active, personnelle, exclamative et emphatique', 'Négative, passive, impersonnelle, exclamative et neutre'], answer: 0, hint: 'Vérifie : « n\'... pas », « ont été corrigées », « ! », « Ce sont... qui ».', expRight: 'Négative + passive + personnelle + exclamative + emphatique (extraction).', expWrong: 'Les 5 marqueurs sont réunis : négative, passive, personnelle, exclamative et emphatique.', testTip: 'Passe les 5 axes un par un.' },
  { natureId: 'forme_cumul', sentence: 'Ne te laisse jamais décourager par un premier échec !', prompt: 'Quelle analyse associe correctement le TYPE et les FORMES ?', options: ['Type impératif + formes négative et exclamative (entre autres)', 'Type exclamatif + forme négative', 'Type déclaratif + formes négative et exclamative', 'Type impératif + formes affirmative et exclamative'], answer: 0, hint: 'Conseil/ordre à l\'impératif, « Ne... jamais » et « ! ».', expRight: 'Type impératif (injonctif) + formes négative (« Ne... jamais ») et exclamative (« ! »).', expWrong: 'L\'exclamation est une forme, jamais un type ; « Ne te laisse... » est un ordre → type impératif.', testTip: 'Impératif + ne... jamais + ! = Type impératif + négative + exclamative.' },
  { natureId: 'forme_cumul', sentence: 'Il ne survient jamais aucun problème ici !', prompt: 'Quelles formes cette phrase cumule-t-elle ?', options: ['Négative, active, neutre, impersonnelle et exclamative', 'Négative, passive, neutre, impersonnelle et exclamative', 'Affirmative, active, neutre, impersonnelle et exclamative', 'Négative, active, emphatique, personnelle et exclamative'], answer: 0, hint: '« ne... jamais aucun », « Il survient » (= Aucun problème ne survient), « ! ».', expRight: 'Négative + active + neutre + impersonnelle (= Aucun problème ne survient) + exclamative.', expWrong: 'Le verbe « survient » est actif et impersonnel, avec négation et point d\'exclamation.', testTip: 'Impersonnelle + Négative + Exclamative se cumulent très bien.' },
  { natureId: 'forme_neutre_emph', sentence: 'Je les adore, ces romans policiers.', prompt: 'Quel procédé emphatique précis est utilisé ici ?', options: ['L\'extraction', 'Le détachement (à droite)', 'La combinaison des deux', 'La forme neutre'], answer: 1, hint: '« ces romans policiers » est isolé par une virgule à droite et annoncé par « les ».', expRight: 'Le groupe est détaché en fin de phrase et annoncé par « les » : détachement.', expWrong: 'Un détachement peut se trouver au début OU à la fin de la phrase, toujours avec virgule + pronom.', testTip: 'Virgule à gauche ou à droite + pronom = Détachement.' },
  { natureId: 'forme_cumul', sentence: 'Ce devoir, n\'a-t-il pas été relu par ton camarade ?', prompt: 'Quel est le TYPE et quelles formes majeures cumule cette phrase ?', options: ['Type interrogatif + formes négative, passive et emphatique (détachement)', 'Type déclaratif + formes négative, passive et emphatique', 'Type interrogatif + formes affirmative, passive et neutre', 'Type interrogatif + formes négative, active et emphatique'], answer: 0, hint: 'Repère « ? », « n\'... pas », « a été relu par » et « Ce devoir, ... il ».', expRight: 'Type interrogatif + négative + passive + personnelle + emphatique par détachement.', expWrong: 'Vérifie chaque indice : ? (interrogatif), n\'... pas (négative), été relu par (passive), Ce devoir, ... il (détachement).', testTip: 'Une phrase interrogative peut cumuler négation, passif et détachement.' },
  { natureId: 'forme_cumul', sentence: 'Parmi ces combinaisons, laquelle est IMPOSSIBLE dans une phrase simple ?', options: ['Forme affirmative + forme passive + forme exclamative', 'Forme personnelle + forme impersonnelle', 'Forme négative + forme emphatique + forme interrogative (type)', 'Forme active + forme neutre + forme exclamative'], answer: 1, hint: 'Cherche deux formes appartenant au même couple d\'opposition.', expRight: 'Personnelle et impersonnelle s\'opposent directement : une phrase ne peut pas avoir les deux.', expWrong: 'Seules deux formes contraires du même axe (comme personnelle et impersonnelle) s\'excluent.', testTip: 'Personnelle ↔ Impersonnelle : opposition exclusive.' },
  { natureId: 'forme_pers_impers', sentence: 'Il court une étrange rumeur dans le quartier.', prompt: 'Cette phrase est à la forme impersonnelle car...', options: ['« Il » est impersonnel ET elle équivaut à « Une étrange rumeur court dans le quartier »', 'Elle contient le verbe « courir » qui est toujours impersonnel', 'Elle est à la voix passive', 'Elle met en relief « le quartier »'], answer: 0, hint: 'Vérifie les 2 conditions de la fiche.', expRight: '« Il » ne désigne personne ET on peut dire « Une étrange rumeur court dans le quartier ».', expWrong: '« courir » peut être personnel (« Paul court »), mais ici les 2 conditions de la forme impersonnelle sont réunies.', testTip: '« Il » impersonnel + équivalence = Forme impersonnelle.' },
  { natureId: 'forme_neutre_emph', sentence: 'Cette chanson, c\'est elle qui me donne le sourire !', prompt: 'Quelles formes majeures cumule cette phrase déclarative ?', options: ['Affirmative, active, personnelle, exclamative et emphatique (combinaison)', 'Affirmative, passive, personnelle, exclamative et emphatique', 'Affirmative, active, personnelle, exclamative et extraction seule', 'Négative, active, personnelle, exclamative et emphatique'], answer: 0, hint: '« Cette chanson, » (détachement) + « c\'est elle qui » (extraction) + « ! ».', expRight: 'Affirmative + active + personnelle + exclamative + emphatique par combinaison.', expWrong: 'Il n\'y a ni passif ni négation, et les deux moyens emphatiques sont combinés.', testTip: 'Détachement + Extraction = Combinaison.' },
  { natureId: 'type_imperatif', sentence: 'Ne pas marcher sur la pelouse.', prompt: 'Même avec un verbe à l\'infinitif, quel est le TYPE de cette consigne ?', options: ['Type impératif (ou injonctif)', 'Type déclaratif', 'Type interrogatif', 'Type impersonnel'], answer: 0, hint: 'Quelle est l\'intention de communication de ce panneau ?', expRight: 'L\'intention est de donner une interdiction/ordre : type impératif (injonctif) + forme négative.', expWrong: 'Le type correspond à l\'intention de communication : une interdiction relève du type impératif (injonctif).', testTip: 'Injonction / interdiction = Type impératif (injonctif).' },
  { natureId: 'forme_act_pass', sentence: 'Les lumières de la salle ont été éteintes avant la séance.', prompt: 'Sur l\'axe actif / passif, quelle est la forme de cette phrase ?', options: ['Forme active', 'Forme passive (complément d\'agent sous-entendu)', 'Forme impersonnelle', 'Forme emphatique'], answer: 1, hint: 'Les lumières subissent l\'action d\'être éteintes.', expRight: 'Le sujet « Les lumières » subit l\'action (« ont été éteintes ») : forme passive.', expWrong: 'Même sans « par le technicien », le sujet subit l\'action : forme passive.', testTip: 'Action subie = Forme passive même sans « par ».' },
  { natureId: 'forme_cumul', sentence: 'Est-ce vraiment toi qui n\'as pas signé la feuille ?!', prompt: 'Quel est le TYPE et quelles formes retrouve-t-on ici ?', options: ['Type interrogatif + formes négative, active, personnelle, exclamative et emphatique (extraction)', 'Type exclamatif + formes négative et emphatique', 'Type déclaratif + formes négative, exclamative et emphatique', 'Type interrogatif + formes affirmative, active, exclamative et neutre'], answer: 0, hint: 'Repère « Est-ce ... qui », « n\'... pas » et « ?! ».', expRight: 'Type interrogatif + négative + active + personnelle + exclamative + emphatique par extraction.', expWrong: 'Elle pose une question (type interrogatif) et cumule négation, exclamation et extraction.', testTip: 'Est-ce ... qui + ne... pas + ?! = Interrogatif + Nég + Excl + Emph.' }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = sentence.split(new RegExp(`(${escaped})`, 'i'));
  let done = false;
  return parts.map((part, idx) => {
    if (!done && part.toLowerCase() === target.toLowerCase()) {
      done = true;
      return (
        <span
          key={idx}
          className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}

function MarkdownText({ text }) {
  if (!text) return null;
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: { question, phrase, options, correctIndex, nature: nature || 'Général', explication }
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}

function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  // Types et formes de phrases
  if (n.includes('déclaratif') || n.includes('déclarative') || n.includes('assertif') || n.includes('assertive')) return 'type_declaratif';
  if (n.includes('impératif') || n.includes('impérative') || n.includes('injonctif') || n.includes('injonctive')) return 'type_imperatif';
  if (n.includes('cumul')) return 'forme_cumul';
  if (n.includes('emphatique') || n.includes('neutre') || n.includes('extraction') || n.includes('détachement')) return 'forme_neutre_emph';
  if (n.includes('impersonnel') || (n.includes('personnel') && topic === 'phrases')) return 'forme_pers_impers';
  if (n.includes('passif') || n.includes('passive') || n.includes('actif') || n.includes('active')) return 'forme_act_pass';
  if (n.includes('négatif') || n.includes('négative') || n.includes('affirmatif') || n.includes('affirmative')) return 'forme_aff_neg';
  if (topic === 'phrases' && n.includes('exclamat')) return 'forme_exclamative';
  if (topic === 'phrases' && n.includes('interrogat')) return 'type_interrogatif';

  // 10 natures de mots
  if (n.includes('déterminant') || n.includes('article')) return 'determinant';
  if (n.includes('adjectif')) return 'adjectif';
  if (n.includes('pronom')) return 'pronom';
  if (n.includes('verbe') || n.includes('auxiliaire')) return 'verbe';
  if (n.includes('coordination')) return 'conj_coord';
  if (n.includes('subordination')) return 'conj_sub';
  if (n.includes('adverbe')) return 'adverbe';
  if (n.includes('préposition')) return 'preposition';
  if (n.includes('interjection')) return 'interjection';
  if (n.includes('nom')) return 'nom';
  return 'general';
}

const LEGACY_STORAGE_KEY = 'grammamaitre_zen_v3';
const STORAGE_KEY = 'grammamaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'grammamaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: 'POST',
    body
  });
  if (!res.ok) throw new Error(`Relay HTTP ${res.status}`);
}


const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  examHistory: { l1: [], l2: [] }, // [{ id, number, title, score, total, date, levelNote, questions, isCustom }]
  ardoiseStatus: {},
  stats: {},
  recentErrors: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS }
};

function normalizeTopicProgress(raw) {
  const merged = { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
  merged.examHistory = {
    l1: Array.isArray(merged.examHistory?.l1) ? merged.examHistory.l1 : [],
    l2: Array.isArray(merged.examHistory?.l2) ? merged.examHistory.l2 : []
  };
  return merged;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      return {
        natures: normalizeTopicProgress(parsed.natures),
        phrases: normalizeTopicProgress(parsed.phrases)
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      return {
        natures: normalizeTopicProgress(JSON.parse(rawV3)),
        phrases: normalizeTopicProgress(null)
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}


async function generateAdaptiveExam({ topic, level, progress, previousExams, fallbackBank, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const validNatureIds = (topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS).map((s) => s.id);

  // Calcul discret du niveau de l'élève pour adapter la difficulté
  const scores = (previousExams || []).map((e) => e.score).filter((n) => typeof n === 'number');
  const bestForLevel = level === 1 ? progress.bestExamL1 : progress.bestExamL2;
  if (typeof bestForLevel === 'number' && scores.length === 0) scores.push(bestForLevel);
  const avgScore = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null;

  let adaptiveDirective = 'Niveau équilibré (règles essentielles + quelques pièges classiques).';
  if (avgScore !== null) {
    if (avgScore < 12) {
      adaptiveDirective = `Moyenne récente de ${avgScore}/20 : consolide les bases avec des phrases claires et retravaille en priorité les notions où des erreurs ont été commises, sans pièges trop tordus.`;
    } else if (avgScore < 17) {
      adaptiveDirective = `Moyenne récente de ${avgScore}/20 : niveau intermédiaire solide — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges nuancés.`;
    } else {
      adaptiveDirective = `Moyenne récente de ${avgScore}/20 : très bon niveau — augmente subtilement l'exigence avec des phrases variées, des homonymes fins ou des cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(progress.stats || {})
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 4);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = (progress.recentErrors || [])
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const seenSentences = new Set();
  (previousExams || []).forEach((ex) => {
    (ex.questions || []).forEach((q) => {
      if (q?.sentence) seenSentences.add(q.sentence.trim());
    });
  });
  const avoidList = Array.from(seenSentences).slice(-35).join(' | ');

  const topicRules = topic === 'natures'
    ? `CHAPITRE : LES 10 NATURES DE MOTS (Terminologie moderne obligatoire).
- Dis TOUJOURS « adjectif » tout court (JAMAIS « adjectif qualificatif » ni « adjectif possessif »).
- « le, la, les, l' » devant un verbe = PRONOM PERSONNEL (COD).
- 5 variables : determinant, nom, adjectif, pronom, verbe.
- 5 invariables : conj_coord, adverbe, preposition, interjection, conj_sub.
- Niveau 1 : identifier la grande nature parmi les 10 (options = grandes natures : Déterminant, Nom, Adjectif, Pronom, Verbe, Conjonction de coordination, Adverbe, Préposition, Interjection, Conjonction de subordination).
- Niveau 2 : sous-natures précises (Article défini/indéfini/défini contracté/partitif, Déterminant possessif/démonstratif/indéfini/numéral cardinal/numéral ordinal/interrogatif/exclamatif, Pronom personnel/possessif/démonstratif/relatif/interrogatif/indéfini/numéral cardinal/ordinal, Verbe d'état/d'action/Auxiliaire, Groupes GN/GAdj/GV/GP) et pièges d'homonymes.
- IMPORTANT : le champ "target" doit apparaître exactement tel quel dans "sentence".`
    : `CHAPITRE : LES TYPES ET LES FORMES DE PHRASES (Terminologie moderne obligatoire).
- 3 SEULS TYPES obligatoires : Déclaratif (ou assertif), Interrogatif, Impératif (ou injonctif).
- RÈGLE CAPITALE : L'exclamation n'est JAMAIS un type de phrase ! C'est toujours une FORME de phrase.
- 9 FORMES : affirmative ↔ négative, active ↔ passive, exclamative, neutre ↔ emphatique (3 moyens : extraction « C'est... qui/que », détachement virgule + pronom de reprise, combinaison des deux), personnelle ↔ impersonnelle (« il » impersonnel + équivalence avec une phrase non impersonnelle).
- Les formes d'axes différents se cumulent.
- Niveau 1 : reconnaître le type obligatoire et chacune des 9 formes dans des phrases claires.
- Niveau 2 : procédés emphatiques précis (extraction/détachement/combinaison), pièges (interrogation indirecte = déclaratif, passé composé avec être = actif, « il » personnel vs impersonnel, C'est sans qui/que = neutre) et cumul de 3 à 5 formes.
- Mets "target": "" (chaîne vide) pour que la phrase entière soit lue proprement.`;

  const systemInstruction = `Tu es un enseignant de français expert en didactique de la grammaire. Tu crées un sujet d'examen blanc inédit de EXACTEMENT 20 questions QCM en français.

${topicRules}

ADAPTATION AU PROFIL :
- Niveau demandé : Niveau ${level}
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Chaque objet doit contenir EXACTEMENT ces clés :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour les 10 natures) ou "" (pour types/formes)
   - "prompt" : consigne claire et courte
   - "options" : tableau de EXACTEMENT 4 choix distincts, sans ambiguïté grammaticale
   - "answer" : entier 0, 1, 2 ou 3 (vérifie 2 fois que options[answer] est la SEULE réponse rigoureusement exacte !)
   - "hint" : méthode courte sans donner la réponse
   - "expRight" : explication claire de pourquoi la bonne réponse est exacte
   - "expWrong" : explication courte qui lève la confusion classique
   - "testTip" : astuce/test infaillible en 1 ligne`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites adaptées.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (!sentence || options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;

    let target = String(item.target || '').trim();
    if (topic === 'natures' && target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }
    if (topic === 'phrases') target = '';

    const natureId = validNatureIds.includes(item.natureId)
      ? item.natureId
      : mapNatureNameToId(item.natureId || options[answer], topic);

    validated.push({
      natureId: validNatureIds.includes(natureId) ? natureId : validNatureIds[0],
      sentence,
      target,
      prompt: String(item.prompt || (topic === 'natures' ? (level === 1 ? 'Quelle est la nature du mot surligné ?' : 'Quelle est la nature précise (ou le groupe) ?') : 'Analyse cette phrase :')).trim(),
      options,
      answer,
      hint: String(item.hint || 'Observe attentivement le rôle et le contexte dans la phrase.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien la construction de la phrase pour éviter ce piège.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  // Si entre 12 et 19 questions valides, complète proprement jusqu'à 20 avec la banque locale
  if (validated.length < 20 && Array.isArray(fallbackBank)) {
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of shuffle(fallbackBank)) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}



// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { level, number } | null
  const [examError, setExamError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const activeExamL1 = topic === 'natures' ? EXAM_BANK_L1 : PHRASES_EXAM_BANK_L1;
  const activeExamL2 = topic === 'natures' ? EXAM_BANK_L2 : PHRASES_EXAM_BANK_L2;
  const activeExamL1S2 = topic === 'natures' ? EXAM_BANK_L1_S2 : PHRASES_EXAM_BANK_L1_S2;
  const activeExamL2S2 = topic === 'natures' ? EXAM_BANK_L2_S2 : PHRASES_EXAM_BANK_L2_S2;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    setExamError('');
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
    if (trimmed) setExamError('');
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [topic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveExamResult = useCallback(
    (level, score, meta) => {
      setAllProgress((prevAll) => {
        const prev = normalizeTopicProgress(prevAll[topic]);
        const levelKey = level === 1 ? 'l1' : 'l2';
        const prevList = prev.examHistory[levelKey] || [];
        let nextList = [...prevList];

        if (meta && meta.examId) {
          const existingIdx = nextList.findIndex((e) => e.id === meta.examId);
          const entry = {
            id: meta.examId,
            number: meta.number,
            title: meta.title,
            score: existingIdx >= 0 ? Math.max(nextList[existingIdx].score ?? 0, score) : score,
            lastScore: score,
            total: meta.total || 20,
            date: new Date().toLocaleDateString('fr-FR'),
            questions: meta.questions,
            isCustom: Boolean(meta.isCustom)
          };
          if (existingIdx >= 0) {
            nextList[existingIdx] = entry;
          } else {
            nextList = [...nextList, entry].slice(-12);
          }
        }

        const nextTopicProg = {
          ...prev,
          bestExamL1: level === 1 ? (prev.bestExamL1 === null ? score : Math.max(prev.bestExamL1, score)) : prev.bestExamL1,
          bestExamL2: level === 2 ? (prev.bestExamL2 === null ? score : Math.max(prev.bestExamL2, score)) : prev.bestExamL2,
          examHistory: {
            ...prev.examHistory,
            [levelKey]: nextList
          }
        };

        return {
          ...prevAll,
          [topic]: nextTopicProg
        };
      });
    },
    [topic]
  );

  const handleStartReferenceExam = useCallback(
    (level, seriesNumber = 1) => {
      setExamError('');
      const bank =
        seriesNumber === 1
          ? level === 1 ? activeExamL1 : activeExamL2
          : level === 1 ? activeExamL1S2 : activeExamL2S2;
      const questions = shuffle(bank).slice(0, 20);
      setExamConfig({
        examId: `ref_s${seriesNumber}_l${level}`,
        number: seriesNumber,
        title: seriesNumber === 1 ? 'Examen 1 — Sujet de référence' : 'Examen 2 — Deuxième série',
        level,
        questions,
        isCustom: false,
        isRetryErrors: false
      });
    },
    [activeExamL1, activeExamL2, activeExamL1S2, activeExamL2S2]
  );

  const handleStartSavedExam = useCallback((level, savedEntry) => {
    if (!savedEntry || !Array.isArray(savedEntry.questions) || savedEntry.questions.length === 0) return;
    setExamError('');
    setExamConfig({
      examId: savedEntry.id,
      number: savedEntry.number,
      title: savedEntry.title,
      level,
      questions: savedEntry.questions,
      isCustom: Boolean(savedEntry.isCustom),
      isRetryErrors: false
    });
  }, []);

  const handleStartAdaptiveExam = useCallback(
    async (level) => {
      setExamError('');
      const levelKey = level === 1 ? 'l1' : 'l2';
      const historyList = progress.examHistory?.[levelKey] || [];
      const customCount = historyList.filter((e) => e.isCustom).length;
      const hasS2 = historyList.some((e) => e.id === `ref_s2_l${level}`);
      const nextNumber = (hasS2 ? 3 : 2) + customCount;

      if (!apiKey) {
        if (!hasS2) {
          handleStartReferenceExam(level, 2);
          return;
        }
        setExamError('NO_API_KEY');
        return;
      }

      if (examAbortRef.current) {
        try {
          examAbortRef.current.abort();
        } catch {
          // ignore
        }
      }
      const controller = new AbortController();
      examAbortRef.current = controller;

      setExamLoading({ level, number: nextNumber });

      try {
        const fallbackBank = level === 1 ? activeExamL1S2 : activeExamL2S2;
        const generated = await generateAdaptiveExam({
          topic,
          level,
          progress,
          previousExams: historyList,
          fallbackBank,
          apiKey,
          signal: controller.signal
        });

        setExamLoading(null);
        setExamConfig({
          examId: `custom_${Date.now()}`,
          number: nextNumber,
          title: `Examen ${nextNumber} — Sujet adapté`,
          level,
          questions: generated,
          isCustom: true,
          isRetryErrors: false
        });
      } catch (err) {
        setExamLoading(null);
        if (err?.name === 'AbortError') return;
        setExamError(
          err?.message === 'NO_API_KEY'
            ? 'NO_API_KEY'
            : 'Impossible de préparer un nouveau sujet pour le moment. Vérifie ta connexion ou ta clé dans les paramètres.'
        );
      }
    },
    [apiKey, topic, progress, activeExamL1S2, activeExamL2S2, handleStartReferenceExam]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null)
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Les 10 natures de mots' : 'Types & formes de phrases';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: `${topicLabel} — Examens blancs`
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-[#1C1917]">
                Préparation de l'examen {examLoading.number}…
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                Sélection de 20 nouvelles questions ajustées à votre progression.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCancelExamLoading}
              className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
            >
              Annuler
            </button>
          </div>
        </div>
      ) : examConfig !== null ? (
        <ExamPlayer
          topic={topic}
          level={examConfig.level}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          hasApiKey={Boolean(apiKey)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveExamResult(examConfig.level, score, {
                examId: examConfig.examId,
                number: examConfig.number,
                title: examConfig.title,
                total: examConfig.questions.length,
                questions: examConfig.questions,
                isCustom: examConfig.isCustom
              });
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewAdaptiveExam={() => {
            const lvl = examConfig.level;
            setExamConfig(null);
            handleStartAdaptiveExam(lvl);
          }}
          onRestart={() => {
            if (examConfig.isCustom) {
              setExamConfig({
                ...examConfig,
                questions: shuffle(examConfig.questions),
                isRetryErrors: false
              });
            } else {
              handleStartReferenceExam(examConfig.level, examConfig.number || 1);
            }
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                GrammaMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <button
                onClick={() => setShowKeyModal(true)}
                className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition shrink-0"
                title="Clé API"
                aria-label="Paramètres clé API"
              >
                <Key className="w-4 h-4" />
              </button>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE DISCRET & ZEN */}
            <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
              <button
                type="button"
                onClick={() => handleSelectTopic('natures')}
                className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                  topic === 'natures'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-stone-500 hover:text-[#1C1917]'
                }`}
              >
                <span className="truncate">10 Natures</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                    topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                  }`}
                >
                  {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectTopic('phrases')}
                className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                  topic === 'phrases'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-stone-500 hover:text-[#1C1917]'
                }`}
              >
                <span className="truncate">Types & Formes</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                    topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                  }`}
                >
                  {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                </span>
              </button>
            </div>

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Les 10 natures de mots' : 'Parcours : Types et formes de phrases'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? '5 mots variables, 5 mots invariables, exercices sur ardoise et pièges classiques.'
                        : 'Les 3 types obligatoires, les 9 formes de phrases, exercices sur ardoise et cumul.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? '10 Natures' : 'Types & Formes'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                topic={topic}
                bestL1={progress.bestExamL1}
                bestL2={progress.bestExamL2}
                examHistory={progress.examHistory}
                hasApiKey={Boolean(apiKey)}
                examError={examError}
                onOpenKeyModal={() => setShowKeyModal(true)}
                onStartReference={handleStartReferenceExam}
                onStartSaved={handleStartSavedExam}
                onStartAdaptive={handleStartAdaptiveExam}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={topic}
        liveContext={liveContext}
        progress={progress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}

// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Mot variable',
    invariable: 'Mot invariable',
    type: 'Type de phrase',
    forme: 'Forme de phrase'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}

// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + EXERCICES ARDOISE INTÉGRÉS + BOUCLE ERREURS)
// ============================================================================

function StepPlayer({ step, totalSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => step.cards.map((c, i) => ({ ...c, _uid: `${step.id}_${i}`, _isRetry: false })));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(step.cards.map((c, i) => ({ ...c, _uid: `${step.id}_${i}`, _isRetry: false })));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => step.cards.filter((c) => c.type !== 'memo').length, [step.cards]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, goNext, handleAnswer]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx = card && card.type !== 'memo' && card.type !== 'ardoise' ? (card.type === 'clickword' ? card.correctIndex : card.answer) : -1;
  const optionsList = card && card.type !== 'memo' && card.type !== 'ardoise' ? (card.type === 'clickword' ? card.tokens : card.options) : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + PIÈGES CLASSIQUES)
// ============================================================================

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.items.map((item, idx) => {
                    const rowKey = `${sheet.id}_${idx}`;
                    const isHidden = hideMode && !revealed[rowKey];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleRow(rowKey)}
                        className={`p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 ${hideMode ? 'cursor-pointer hover:border-indigo-300' : ''}`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-sm text-[#1C1917]">{item.title}</span>
                          <span className="text-xs text-stone-500">{item.desc}</span>
                        </div>
                        {isHidden ? (
                          <div className="mt-2 text-xs text-indigo-600 font-medium">
                            Clique pour révéler la règle et l'exemple...
                          </div>
                        ) : (
                          <div className="mt-2 space-y-1">
                            <div className="text-xs font-mono text-stone-700 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7E5E0]/70">
                              {item.words}
                            </div>
                            <div className="text-xs text-stone-600 italic">Ex : {item.example}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            Terminologie moderne et 100 % fidèles à ta fiche ({topic === 'natures' ? '10 Natures' : 'Types & Formes'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('5 Mots Variables', 'text-indigo-600', 'variable')}
          {renderGroup('5 Mots Invariables', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <div>
              <strong className="text-[#1C1917]">Un type de phrase</strong> correspond à la fonction ou à l'intention de communication de l'énoncé (ce que fait le locuteur). Toute phrase appartient nécessairement à <strong>l'un des 3 types</strong>.
            </div>
            <div>
              <strong className="text-[#1C1917]">Les formes de phrases</strong> sont des variations de structure syntaxique applicables pour modifier ou nuancer le message sans changer son type fondamental. <strong>Elles peuvent être cumulées.</strong>
            </div>
          </div>
          {renderGroup('I. Les 3 Types de phrases', 'text-indigo-600', 'type')}
          {renderGroup('II. Les 9 Formes de phrases (et leur cumul)', 'text-emerald-600', 'forme')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des 11 pièges classiques (Homonymes)'
            : 'Mémo des 7 pièges classiques (Types & Formes)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les 11 mots qui changent de nature' : 'Les 7 pièges incontournables sur la phrase'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'le/la/les, leur, du, des, ce, plusieurs, deux, que, qui, en, être/avoir'
                  : 'exclamation = forme, impératif + !, extraction/détachement, il impersonnel, passif vs passé composé...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. ONGLET EXAMEN (/20 + PLUSIEURS TESTS + SUJETS ADAPTÉS DISCRETS)
// ============================================================================

function ExamIntroView({
  topic,
  bestL1,
  bestL2,
  examHistory,
  hasApiKey,
  examError,
  onOpenKeyModal,
  onStartReference,
  onStartSaved,
  onStartAdaptive
}) {
  const [level, setLevel] = useState(1);

  const levelKey = level === 1 ? 'l1' : 'l2';
  const levelHistory = examHistory?.[levelKey] || [];
  const refS1Entry = levelHistory.find((e) => e.id === `ref_s1_l${level}`);
  const refS2Entry = levelHistory.find((e) => e.id === `ref_s2_l${level}`);
  const customEntries = levelHistory.filter((e) => e.isCustom);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1C1917]">
          Examens blancs /20 {topic === 'natures' ? '— 10 Natures' : '— Types & Formes'}
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Séries de 20 questions variées avec correction détaillée et fiches liées.
        </p>
      </div>

      {/* SÉLECTION DU NIVEAU */}
      <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-6 space-y-3 shadow-xs">
        <div className="text-xs font-bold uppercase tracking-wider text-stone-400 px-1">
          Choisir le niveau
        </div>
        <div className="space-y-2.5">
          <button
            onClick={() => setLevel(1)}
            className={`w-full text-left p-4 rounded-2xl border transition ${
              level === 1 ? 'bg-indigo-50/70 border-indigo-400' : 'bg-white border-[#E7E5E0] hover:border-stone-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#1C1917] text-sm sm:text-base">
                {topic === 'natures' ? 'Niveau 1 : Les 10 grandes natures' : 'Niveau 1 : Les 3 types & les 9 formes'}
              </span>
              {bestL1 !== null && (
                <span className="text-xs font-semibold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full shrink-0">
                  Record : {bestL1}/20
                </span>
              )}
            </div>
            <p className="text-xs text-stone-500 mt-1">
              {topic === 'natures'
                ? 'Identifier la classe grammaticale principale de chaque mot.'
                : 'Reconnaître chaque type obligatoire (déclaratif, interrogatif, impératif) et les 9 formes.'}
            </p>
          </button>

          <button
            onClick={() => setLevel(2)}
            className={`w-full text-left p-4 rounded-2xl border transition ${
              level === 2 ? 'bg-indigo-50/70 border-indigo-400' : 'bg-white border-[#E7E5E0] hover:border-stone-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#1C1917] text-sm sm:text-base">
                {topic === 'natures'
                  ? 'Niveau 2 : Précision maximale & Pièges'
                  : 'Niveau 2 : Procédés emphatiques, Pièges & Cumul'}
              </span>
              {bestL2 !== null && (
                <span className="text-xs font-semibold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full shrink-0">
                  Record : {bestL2}/20
                </span>
              )}
            </div>
            <p className="text-xs text-stone-500 mt-1">
              {topic === 'natures'
                ? 'Sous-natures précises, groupes syntaxiques et pièges d\'homonymes.'
                : 'Extraction vs détachement vs combinaison, passif vs passé composé, impersonnel et cumul de formes.'}
            </p>
          </button>
        </div>
      </div>

      {/* LISTE DES EXAMENS DISPONIBLES */}
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-stone-400 px-1">
          Sujets disponibles — Niveau {level}
        </div>

        {/* EXAMEN 1 : TOUJOURS LE SUJET FIXE DE RÉFÉRENCE (SANS API) */}
        <div className="bg-white rounded-3xl border border-indigo-200 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
              refS1Entry ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'
            }`}>
              {refS1Entry ? <Check className="w-4 h-4" /> : '1'}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-[#1C1917] text-sm sm:text-base">Examen 1 — Sujet de référence</span>
                {refS1Entry && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    {refS1Entry.score}/20
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                20 questions de référence · disponible à tout moment.
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartReference(level, 1)}
            className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5"
          >
            {refS1Entry ? 'Refaire' : 'Commencer'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* EXAMEN 2 : DEUXIÈME SÉRIE INTÉGRÉE (HORS-LIGNE) */}
        <div className="bg-white/90 rounded-3xl border border-[#E7E5E0] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
              refS2Entry ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-600'
            }`}>
              {refS2Entry ? <Check className="w-4 h-4" /> : '2'}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-[#1C1917] text-sm sm:text-base">Examen 2 — Deuxième série</span>
                {refS2Entry && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    {refS2Entry.score}/20
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                20 nouvelles questions distinctes du premier sujet.
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartReference(level, 2)}
            className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5"
          >
            {refS2Entry ? 'Refaire' : 'Commencer'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* SUJETS ADAPTÉS DÉJÀ PASSÉS */}
        {customEntries.map((entry, idx) => (
          <div
            key={entry.id}
            className="bg-white/90 rounded-3xl border border-[#E7E5E0] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                {idx + 3}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-[#1C1917] text-sm sm:text-base">{entry.title}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    {entry.score}/{entry.total || 20}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  Passé le {entry.date} · 20 questions ajustées à ton parcours.
                </p>
              </div>
            </div>

            <button
              onClick={() => onStartSaved(level, entry)}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5"
            >
              Refaire
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}

        {/* BOUTON SOBRE POUR CRÉER UN NOUVEAU SUJET ADAPTÉ */}
        <div className="pt-1 space-y-2.5">
          <button
            type="button"
            onClick={() => onStartAdaptive(level)}
            className="w-full py-3.5 px-5 rounded-3xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.99] inline-flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Nouvel examen adapté à mon niveau
          </button>

          {examError === 'NO_API_KEY' && (
            <div className="p-3.5 rounded-2xl bg-white border border-[#E7E5E0] flex items-center justify-between gap-3 text-xs text-stone-600">
              <span>Ajoute une clé dans les paramètres pour composer de nouveaux sujets adaptés.</span>
              <button
                type="button"
                onClick={onOpenKeyModal}
                className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-[#1C1917] font-semibold shrink-0 transition"
              >
                Paramètres
              </button>
            </div>
          )}

          {examError && examError !== 'NO_API_KEY' && (
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950">
              {examError}
            </div>
          )}

          {!hasApiKey && !examError && (
            <p className="text-[11px] text-stone-400 text-center px-2">
              Les examens 1 et 2 fonctionnent sans réglage. Une clé dans les paramètres permet de composer des sujets supplémentaires ajustés à vos résultats.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ExamPlayer({
  topic,
  level,
  examTitle,
  initialQuestions,
  isRetryErrors,
  hasApiKey,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewAdaptiveExam,
  onRestart
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
    setShowHint(false);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback(
    (item) => {
      if (item?.prompt) return item.prompt;
      return level === 1 ? 'Quelle est la nature du mot surligné ?' : 'Quelle est la nature précise (ou le groupe) ?';
    },
    [level]
  );

  useEffect(() => {
    const topicLabel = topic === 'natures' ? '10 Natures' : 'Types & Formes';
    if (finished || !q) {
      onContextChange({ screen: `${examTitle || `Examen Niveau ${level}`} (${topicLabel}) terminé`, exercise: null });
      return;
    }
    onContextChange({
      screen: `${examTitle || `Examen Niveau ${level}`} (${topicLabel} · Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: q.options,
        userChoice: null,
        correctAnswer: q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, level, topic, examTitle, onContextChange, getQuestionPrompt]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? { sentence: q.sentence, target: q.target || getQuestionPrompt(q), chosen: q.options[optIdx], correct: q.options[q.answer], natureId: q.natureId }
          : null
      );
      const updated = { ...answers, [index]: optIdx };
      setAnswers(updated);
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce((acc, item, i) => acc + (updated[i] === item.answer ? 1 : 0), 0);
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt]
  );

  useEffect(() => {
    if (finished || !q) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, handlePick]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (answers[i] === item.answer ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => answers[i] !== item.answer);
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle || `Examen Niveau ${level}`}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  {hasApiKey && (
                    <button
                      onClick={onNewAdaptiveExam}
                      className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Passer un nouveau sujet adapté
                    </button>
                  )}
                  <button onClick={onRestart} className="w-full py-3 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-sm transition">
                    Refaire ce sujet
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux examens
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = answers[i] === item.answer;
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {item.options[answers[i]]}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {item.options[item.answer]}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-4 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>
              <div className="space-y-2.5">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePick(idx)}
                    className="w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-sm sm:text-base text-[#1C1917] transition active:scale-[0.99] flex items-center justify-between gap-2"
                  >
                    <span>{opt}</span>
                    <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                  </button>
                ))}
              </div>
              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice (natures de mots ou types et formes de phrases), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice (natures de mots ou types et formes de phrases), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de grammaire française calme, précis, concis et bienveillant intégré dans la plateforme "GrammaMaître".

RIGUEUR GRAMMATICALE & TERMINOLOGIE MODERNE (OBLIGATOIRE) :
1) LES 10 NATURES DE MOTS :
- Dis TOUJOURS « adjectif » tout court (et « groupe adjectival »). Ne dis JAMAIS « adjectif qualificatif » ni « adjectif possessif ».
- « le, la, les, l' » devant un nom = article défini ; devant un verbe = PRONOM PERSONNEL (COD) car il remplace un nom (« Je le regarde », « Je les aime »).
- Les 5 natures variables : Déterminant (11 sous-catégories), Nom (propre, commun, GN), Adjectif (GAdj), Pronom (8 sous-catégories), Verbe (état, action, auxiliaire, GV).
- Les 5 natures invariables : Conjonction de coordination (mais, ou, et, donc, or, ni, car), Adverbe, Préposition (+ GP), Interjection, Conjonction de subordination (que, comme, lorsque, puisque, quand, quoique, si...).

2) LES TYPES ET FORMES DE PHRASES :
- Un TYPE de phrase = fonction ou intention de communication du locuteur. Il n'existe QUE 3 TYPES obligatoires :
  1. Déclaratif (ou assertif) : affirmer, présenter comme vrai.
  2. Interrogatif : poser une question.
  3. Impératif (ou injonctif) : donner un ordre.
- RÈGLE CAPITALE : L'exclamation n'est JAMAIS un type de phrase ! C'est une FORME de phrase (nuance susceptible de s'ajouter à l'un des 3 types).
- Les 9 FORMES de phrases (variations syntaxiques cumulables sans changer le type) :
  • Affirmative ↔ Négative
  • Active ↔ Passive
  • Exclamative
  • Neutre ↔ Emphatique (3 moyens : extraction « C'est... qui/que », détachement avec virgule + pronom de reprise, ou combinaison des deux)
  • Personnelle ↔ Impersonnelle (verbe principal à la voix impersonnelle avec « il » impersonnel ET équivalence à une phrase non impersonnelle, ex : « Il soufflait un vent de panique » = « Un vent de panique soufflait »)
- Cumul des formes : ex. « Ce sont des haricots qui n'ont pas été mangés par lui ! » (Type déclaratif + formes négative, passive, personnelle, exclamative et emphatique).

- L'élève dispose d'une ardoise physique pour certains exercices intégrés du parcours.

CONTEXTE EN TEMPS RÉEL DE L'ÉLÈVE :
- Chapitre actif : ${topic === 'natures' ? 'Les 10 natures de mots' : 'Les types et les formes de phrases'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Pronom, Type impératif, Forme emphatique...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant grammaire</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur les natures de mots (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur les types et formes de phrases (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}


// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      hostEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.type === 'REQUEST_KEY') {
            handleIncomingRequest(payload.reqId, payload.deviceName, null);
          }
        } catch {
          // ignore
        }
      });

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      clientEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.reqId && payload.reqId !== reqId) return;
          if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) {
            finishSuccess(payload.apiKey);
          } else if (payload.type === 'REJECTED') {
            finishRejected();
          }
        } catch {
          // ignore
        }
      });

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
