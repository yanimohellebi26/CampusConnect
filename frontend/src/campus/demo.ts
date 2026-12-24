/**
 * Données de démonstration. Personnes, entreprises et projets sont inventés.
 * Les dates se calculent à partir du jour de la visite : rien n'est jamais périmé.
 */
import type { CampusEvent, Me, Message, Person, Project, Room } from './types';

const DAY = 86_400_000;

function at(date: Date, time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  const result = new Date(date);
  result.setHours(hours, minutes, 0, 0);
  return result.toISOString();
}

/** Il y a `days` jours, à l'heure donnée ; jamais dans le futur. */
function ago(now: Date, days: number, time: string): string {
  const iso = at(new Date(now.getTime() - days * DAY), time);
  return new Date(iso) > now ? new Date(now.getTime() - 20 * 60_000).toISOString() : iso;
}

/** Dans `days` jours au moins, le premier jour de la semaine demandé (0 = dimanche). */
function next(now: Date, days: number, weekday: number): Date {
  const date = new Date(now.getTime() + days * DAY);
  while (date.getDay() !== weekday) date.setDate(date.getDate() + 1);
  return date;
}

export const VISITOR: Me = {
  id: 'visiteur',
  email: 'sophie.martin@campusconnect.example',
  firstName: 'Sophie',
  lastName: 'Martin',
  headline: 'M1 informatique',
  bio: 'Je code surtout en Python et en C#. Je cherche une équipe pour un projet de recherche d’information, et deux personnes pour finir Donjon de la BU.',
  skills: ['Python', 'React', 'SQL', 'Godot', 'C#'],
  createdAt: '2025-09-01T09:00:00.000Z',
};

const sophie: Person = { id: VISITOR.id, name: 'Sophie Martin' };
const ines: Person = { id: 'ines', name: 'Inès Benali' };
const malo: Person = { id: 'malo', name: 'Malo Kervella' };
const thomas: Person = { id: 'thomas', name: 'Thomas Chen' };
const awa: Person = { id: 'awa', name: 'Awa Diop' };
const lucas: Person = { id: 'lucas', name: 'Lucas Moreau' };
const nora: Person = { id: 'nora', name: 'Nora Haddad' };
const jules: Person = { id: 'jules', name: 'Jules Perrin' };
const karim: Person = { id: 'karim', name: 'Karim Ziani' };
const emma: Person = { id: 'emma', name: 'Emma Roche' };

export function demoProjects(now = new Date()): Project[] {
  const base = { isMine: false, myApplication: null, applications: [], done: false };
  const author = (person: Person) => ({ ...person, role: 'Porte le projet' });
  return [
    {
      ...base,
      id: 'salles-libres',
      title: 'Carte des salles libres',
      description:
        'Une page qui dit quelles salles du bâtiment B sont vides entre deux cours. On part de l’emploi du temps public, et les étudiants signalent quand une salle est occupée quand même.\n\nL’import et le serveur marchent. Le plan est dessiné mais pas cliquable.\n\nOn cherche quelqu’un qui connaît React pour l’interface et quelqu’un pour les tests. On travaille dessus le mercredi après-midi, en B12 en général.',
      category: 'Web',
      technologies: ['React', 'PostgreSQL', 'Python'],
      openPlaces: 2,
      createdAt: ago(now, 1, '10:20'),
      author: ines,
      members: [author(ines), { ...thomas, role: 'Serveur et données' }],
    },
    {
      ...base,
      id: 'correcteur-sql',
      title: 'Correcteur SQL pour les TD',
      description:
        'On colle sa requête, le site l’exécute sur une petite base et compare avec le résultat attendu. Si c’est faux, un modèle de langage explique l’erreur sans donner la réponse.\n\nMarche déjà sur les TD 1 à 4 de L2. Il nous manque une personne en React pour l’éditeur de requêtes.',
      category: 'IA',
      technologies: ['Python', 'React', 'SQLite'],
      openPlaces: 1,
      createdAt: ago(now, 2, '16:45'),
      author: malo,
      members: [author(malo), { ...awa, role: 'Évaluation des réponses' }],
    },
    {
      ...base,
      id: 'robot-coupe',
      title: 'Robot pour la Coupe de France de robotique',
      description:
        'L’équipe de l’an dernier est partie en stage, on repart à trois. Le châssis roule et l’asservissement est à peu près réglé, tout le reste est à faire : lidar, stratégie, bras pour attraper les éléments de jeu.\n\nPas besoin d’être bon en électronique. Il faut surtout pouvoir venir au FabLab le jeudi soir et quelques samedis jusqu’en mai.\n\nPlaces : une en programmation embarquée, une en vision, une en mécanique. Le budget est payé par le club, le déplacement aussi.',
      category: 'Systèmes',
      technologies: ['C++', 'STM32', 'ROS 2'],
      openPlaces: 3,
      createdAt: ago(now, 3, '12:35'),
      author: karim,
      members: [author(karim), { ...emma, role: 'Électronique' }, { ...lucas, role: 'Châssis' }],
    },
    {
      ...base,
      id: 'donjon-bu',
      title: 'Donjon de la BU',
      description:
        'Jeu vidéo en 2D vu de dessus. On est enfermé dans la bibliothèque la nuit et les rayonnages changent de place. 12 salles jouables sur 20.\n\nOn cherche une personne pour les sons (il n’y en a aucun pour l’instant) et une pour les niveaux 13 à 20. Le but est de mettre une démo sur itch.io avant la fin du semestre.',
      category: 'Jeux',
      technologies: ['Godot', 'C#'],
      openPlaces: 2,
      createdAt: ago(now, 4, '21:10'),
      author: sophie,
      members: [author(sophie), { ...lucas, role: 'Graphismes' }],
      isMine: true,
      applications: [
        {
          id: 'candidature-nora',
          applicant: nora,
          message: 'Salut, je fais du son au conservatoire et j’ai déjà sonorisé un court métrage. Dispo le mardi soir.',
          status: 'PENDING',
          createdAt: ago(now, 1, '18:05'),
        },
        {
          id: 'candidature-jules',
          applicant: jules,
          message: 'Je veux bien faire des niveaux, j’ai testé la démo et j’ai deux idées de salles.',
          status: 'PENDING',
          createdAt: ago(now, 0, '09:15'),
        },
      ],
    },
    {
      ...base,
      id: 'tarot-solo',
      title: 'IA qui joue au tarot',
      description:
        'Apprentissage par renforcement sur le tarot à quatre joueurs. L’agent bat un joueur qui joue au hasard, mais pas encore un humain correct.\n\nJe cherche quelqu’un d’à l’aise en probabilités pour la partie information cachée.',
      category: 'IA',
      technologies: ['Python', 'PyTorch'],
      openPlaces: 1,
      createdAt: ago(now, 6, '13:30'),
      author: awa,
      members: [author(awa)],
    },
    {
      ...base,
      id: 'velobus',
      title: 'Vélobus gare-campus',
      description:
        'Une appli pour faire le trajet de la gare au campus à vélo, en groupe. Elle donne un point de rendez-vous, une heure et la personne qui mène.\n\nOn a fait passer un questionnaire : 64 réponses, dont 41 personnes intéressées. Il faut maintenant l’appli.\n\nOn cherche quelqu’un sur Android, quelqu’un sur iOS et une personne pour vérifier la carte sur le terrain (il faut un vélo).',
      category: 'Mobile',
      technologies: ['React Native', 'Expo', 'OpenStreetMap'],
      openPlaces: 3,
      createdAt: ago(now, 9, '08:40'),
      author: thomas,
      members: [author(thomas), { ...nora, role: 'Parcours et enquête' }],
    },
    {
      ...base,
      id: 'site-escalade',
      title: 'Refaire le site du club d’escalade',
      description: 'Le site actuel date de 2014 et personne n’a le mot de passe. Il faut 4 pages et un formulaire d’inscription.',
      category: 'Web',
      technologies: ['Astro'],
      openPlaces: 1,
      createdAt: ago(now, 11, '22:14'),
      author: emma,
      members: [author(emma)],
    },
    {
      ...base,
      id: 'partitions-fanfare',
      title: 'Partitions en ligne pour la fanfare',
      description:
        'Une page web qui affiche la partition de chaque instrument sur téléphone ou tablette, pour arrêter les photocopies. Plus tard, on aimerait que les pages tournent toutes seules en écoutant le morceau.\n\nUne place pour quelqu’un qui a déjà fait du traitement du son, ou qui veut s’y mettre.',
      category: 'Web',
      technologies: ['Svelte', 'Web Audio'],
      openPlaces: 1,
      createdAt: ago(now, 12, '19:20'),
      author: jules,
      members: [author(jules)],
    },
    {
      ...base,
      id: 'mini-noyau',
      title: 'Mini noyau en Rust',
      description:
        'On écrit un petit système d’exploitation pour comprendre le cours : démarrage, mémoire paginée, ordonnanceur coopératif, interpréteur de commandes. Chaque étape est expliquée dans le dépôt.\n\nL’équipe est complète, mais on veut bien des relectures.',
      category: 'Systèmes',
      technologies: ['Rust', 'QEMU'],
      openPlaces: 0,
      createdAt: ago(now, 15, '23:05'),
      author: lucas,
      members: [author(lucas), { ...malo, role: 'Mémoire' }, { ...jules, role: 'Documentation' }],
    },
    {
      ...base,
      id: 'annales-cherchables',
      title: 'Recherche dans les annales',
      description:
        'Dix ans de sujets d’examen scannés, passés à la reconnaissance de texte puis indexés. On tape « arbre AVL » et on tombe sur les exercices.\n\nProjet terminé, la promo s’en sert. Si quelqu’un veut le reprendre l’an prochain, écrivez-moi.',
      category: 'IA',
      technologies: ['Python', 'Tesseract', 'SQLite'],
      openPlaces: 0,
      done: true,
      createdAt: ago(now, 40, '14:00'),
      author: nora,
      members: [author(nora), { ...sophie, role: 'Recherche' }],
      myApplication: { id: 'candidature-sophie', status: 'ACCEPTED' },
    },
  ];
}

export function demoEvents(now = new Date()): CampusEvent[] {
  const base = { isMine: false, isRegistered: false };
  const slot = (date: Date, from: string, to: string, days = 0) => ({
    startsAt: at(date, from),
    endsAt: at(new Date(date.getTime() + days * DAY), to),
  });
  return [
    {
      ...base,
      id: 'foot-salle',
      title: 'Foot en salle, il manque 2 joueurs',
      description: 'Match tranquille à cinq contre cinq, tous niveaux. Prenez des chaussures à semelles claires.',
      category: 'Rencontre',
      location: 'Gymnase',
      ...slot(next(now, 1, 2), '20:00', '21:30'),
      capacity: 10,
      registered: 8,
      organizer: karim,
    },
    {
      ...base,
      id: 'atelier-git',
      title: 'Réparer son historique Git',
      description:
        'On casse un dépôt exprès et on le répare avec reset, reflog et rebase. Venez avec votre ordinateur, et votre propre dépôt si vous avez un problème dessus.',
      category: 'Atelier',
      location: 'B203',
      ...slot(next(now, 2, 4), '18:00', '20:00'),
      capacity: 18,
      registered: 14,
      organizer: malo,
    },
    {
      ...base,
      id: 'nuit-du-code-sur',
      title: 'La nuit du code sûr',
      description:
        'CTF de sécurité par équipes de trois : une application avec des failles, douze heures pour les trouver et les corriger. Débutants acceptés, des M2 passent aider. On commande des pizzas vers minuit.',
      category: 'Hackathon',
      location: 'Hall du bâtiment A',
      ...slot(next(now, 6, 5), '19:00', '07:00', 1),
      capacity: 45,
      registered: 42,
      organizer: awa,
    },
    {
      ...base,
      id: 'conference-ia',
      title: 'Ce que les modèles de langage ne savent pas',
      description:
        'Pourquoi un modèle invente des sources, comment on le mesure, et ce que la recherche documentaire y change. Une heure d’exposé puis des questions.',
      category: 'Conférence',
      location: 'Amphi Ada',
      ...slot(next(now, 9, 2), '17:30', '19:30'),
      capacity: 180,
      registered: 121,
      organizer: nora,
    },
    {
      ...base,
      id: 'soiree-jeux',
      title: 'Soirée jeux de société',
      description: 'Au foyer à partir de 19 h. Il y a une vingtaine de jeux sur place, ramenez les vôtres. Crêpes à 1 €.',
      category: 'Rencontre',
      location: 'Foyer étudiant',
      ...slot(next(now, 10, 4), '19:00', '23:00'),
      capacity: 60,
      registered: 27,
      organizer: emma,
    },
    {
      ...base,
      id: 'atelier-react',
      title: 'React sans useEffect partout',
      description:
        'On reprend une vraie page et on enlève les effets inutiles un par un. Il faut avoir déjà écrit un composant.',
      category: 'Atelier',
      location: 'C110',
      ...slot(next(now, 13, 3), '14:00', '17:00'),
      capacity: 16,
      registered: 9,
      organizer: ines,
    },
    {
      ...base,
      id: 'cafe-stages',
      title: 'Café des stages',
      description:
        'Six étudiants de M2 racontent leur stage et répondent aux questions, salaire compris. Café offert.',
      category: 'Rencontre',
      location: 'Cafétéria',
      ...slot(next(now, 16, 1), '12:15', '13:45'),
      capacity: 30,
      registered: 24,
      organizer: thomas,
    },
    {
      ...base,
      id: 'jeu-48h',
      title: 'Game jam, un jeu en 48 heures',
      description:
        'Le thème est donné le vendredi à 18 h et on joue à tous les jeux le dimanche soir. Seul ou à quatre maximum, tous les moteurs sont permis.',
      category: 'Hackathon',
      location: 'FabLab',
      ...slot(next(now, 23, 5), '18:00', '18:00', 2),
      capacity: 40,
      registered: 35,
      organizer: lucas,
    },
  ];
}

export const DEMO_ROOMS: Room[] = [
  { id: 'annonces', name: 'annonces', description: 'Ce qui concerne tout le campus', category: 'general' },
  { id: 'entraide', name: 'entraide', description: 'Questions et réponses', category: 'general' },
  {
    id: 'algorithmique',
    name: 'algorithmique',
    description: 'Algorithmes et structures de données',
    category: 'cours',
  },
  { id: 'bases-de-donnees', name: 'bases-de-données', description: 'SQL, modélisation, transactions', category: 'cours' },
  { id: 'web', name: 'web', description: 'Développement web', category: 'cours' },
  { id: 'ia', name: 'ia', description: 'Apprentissage automatique et modèles de langage', category: 'cours' },
];

export function demoMessages(roomId: string, now = new Date()): Message[] {
  const threads: Record<string, Array<[Person, number, string, string]>> = {
    annonces: [
      [nora, 4, '09:00', 'La salle C110 ferme quelques jours pour travaux. L’atelier React garde son horaire, dans la même salle.'],
      [nora, 4, '09:02', 'Si vous aviez posé des affiches dessus, elles sont dans le carton devant l’accueil.'],
      [awa, 2, '11:10', 'Nuit du code sûr : il reste trois places, donc une équipe entière. /events#nuit-du-code-sur'],
      [lucas, 2, '11:42', 'On en a deux, il nous manque quelqu’un qui sait lire du JavaScript obscur.'],
      [ines, 2, '11:44', 'Présente. J’en écris, donc j’en lis.'],
      [thomas, 1, '12:30', 'Café des stages : on cherche encore deux personnes pour raconter le leur. /events#cafe-stages'],
      [jules, 1, '17:55', 'La fanfare répète dans le hall ce soir. Prévoyez des bouchons d’oreilles au premier étage.'],
    ],
    entraide: [
      [jules, 2, '15:12', 'Quelqu’un a déjà eu « permission denied » sur le port 80 avec Docker ?'],
      [lucas, 2, '15:20', 'Les ports sous 1024 demandent des droits. Publie sur 8080 : `docker run -p 8080:80 nginx`'],
      [jules, 2, '15:24', 'C’était ça, merci.'],
      [awa, 2, '15:31', 'Et `docker ps` te montre quel port est publié, si tu l’oublies.'],
      [ines, 1, '09:48', 'Il me faut une salle avec des prises cet après-midi, pour quatre. Une idée ?'],
      [thomas, 1, '09:52', 'La carte donne B207 libre jusqu’à 16 h. /projects/salles-libres'],
      [thomas, 1, '09:53', 'Si elle se trompe, dis-le-moi, c’est moi qui tiens le serveur.'],
      [ines, 1, '14:06', 'On y est. Trois prises, un vidéoprojecteur en grève.'],
      [malo, 1, '18:20', 'J’ai fait un `git reset --hard` au mauvais endroit. Dites-moi que c’est rattrapable.'],
      [lucas, 1, '18:23', '`git reflog`, tu retrouves le commit d’avant, puis `git reset --hard` dessus. Ça ne sauve que ce qui était committé.'],
      [malo, 1, '18:31', 'Retrouvé. J’ai trouvé l’introduction de mon atelier, aussi. /events#atelier-git'],
    ],
    algorithmique: [
      [ines, 1, '10:23', 'Mon tri à bulles met plusieurs minutes sur 100 000 éléments, en Python. C’est normal ?'],
      [
        malo,
        1,
        '10:28',
        'Oui : environ 5 milliards de comparaisons. Un tri fusion en fait moins de 2 millions sur la même liste.',
      ],
      [awa, 1, '10:30', 'Et `sorted()` fait déjà mieux que ce que tu écriras à la main.'],
      [ines, 1, '10:41', 'Le sujet interdit `sorted()`. Je réécris en tri fusion.'],
      [malo, 1, '10:43', 'Tout est résumé là, avec le piège du pivot pour la question d’après. /resources#complexite-tris'],
      [ines, 1, '11:15', 'Moins d’une seconde. Je ne regarderai plus jamais une bulle de la même façon.'],
      [jules, 1, '16:02', 'Quelqu’un a compris quand il faut deux rotations dans un AVL ?'],
      [ines, 1, '16:09', 'Quand l’enfant penche dans l’autre sens que le nœud. Dessine les trois nœuds : si ça fait un coude, il en faut deux. /resources#arbres-avl'],
    ],
    'bases-de-donnees': [
      [awa, 3, '11:05', 'Piège du TD 4 : `COUNT(colonne)` ignore les NULL, `COUNT(*)` non.'],
      [ines, 3, '11:40', 'Je viens de comprendre pourquoi mon total était faux depuis lundi.'],
      [nora, 2, '14:18', 'Mon LEFT JOIN perd des lignes. J’ai un `WHERE copies.note > 10` à la fin.'],
      [awa, 2, '14:22', 'Ta condition porte sur la table de droite : elle élimine les NULL. Mets-la dans le ON. /resources#jointures-sql'],
      [nora, 2, '14:25', 'Les absents sont revenus. Merci.'],
      [malo, 2, '14:40', 'C’est exactement l’erreur que notre correcteur doit savoir expliquer, je la note. /projects/correcteur-sql'],
    ],
    web: [
      [ines, 3, '17:02', 'Le dépôt de l’atelier React est prêt, le lien arrive la veille. /events#atelier-react'],
      [thomas, 2, '10:11', 'Une grille qui passe de trois colonnes à une sans media query, vous écrivez quoi ?'],
      [ines, 2, '10:15', '`grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`'],
      [ines, 2, '10:16', 'Le navigateur compte les colonnes tout seul.'],
      [thomas, 2, '10:20', 'Quarante lignes de CSS en moins.'],
      [jules, 1, '19:34', 'Qui a déjà fait écouter un micro à une page web ? Je voudrais tourner les partitions toutes seules. /projects/partitions-fanfare'],
      [nora, 1, '19:50', 'Commence par `getUserMedia`, puis un AnalyserNode. Pour suivre un morceau entier, prévois plus que le week-end.'],
    ],
    ia: [
      [awa, 2, '13:08', 'Mon agent de tarot ne reçoit sa récompense qu’en fin de partie, il apprend très lentement. Des idées ? /projects/tarot-solo'],
      [nora, 2, '13:20', 'Un petit bonus par pli gagné, que tu fais baisser au fil de l’entraînement. Sinon il ne jouera plus que pour les plis.'],
      [awa, 2, '13:22', 'C’est déjà son plus gros défaut. J’essaie ce soir.'],
      [jules, 2, '13:41', 'Ou tu l’entraînes contre ta grand-mère.'],
      [awa, 2, '13:43', 'Elle demande à être payée.'],
      [malo, 1, '15:27', 'Pour mesurer si notre modèle explique bien une erreur SQL, vous feriez comment ?'],
      [awa, 1, '15:36', 'Une cinquantaine d’erreurs réelles, l’explication attendue écrite à la main, et deux personnes qui notent sans se parler. /resources#evaluer-modele'],
    ],
  };
  return (threads[roomId] ?? []).map(([author, days, time, content], index) => ({
    id: `${roomId}-${index}`,
    author,
    content,
    createdAt: ago(now, days, time),
  }));
}

export interface Offer {
  id: string;
  title: string;
  company: string;
  kind: 'Stage' | 'Alternance';
  city: string;
  duration: string;
  pay: string;
  skills: string[];
  description: string;
  posts: number;
  /** Date limite de candidature. */
  deadline: string;
}

export interface Review {
  id: string;
  company: string;
  position: string;
  period: string;
  text: string;
  good: string;
  bad: string;
  author: string;
}

export function demoOffers(now = new Date()): Offer[] {
  const by = (days: number) => at(new Date(now.getTime() + days * DAY), '23:59');
  return [
    {
      id: 'offre-lanterne',
      title: 'Développement backend',
      company: 'Fluvéo Suivi',
      kind: 'Stage',
      city: 'Lyon',
      duration: '6 mois',
      pay: '1 200 € par mois',
      skills: ['Go', 'PostgreSQL'],
      description: 'Le service qui suit les péniches et prévient les éclusiers. Une API, une base, des bateaux en retard.',
      posts: 1,
      deadline: by(24),
    },
    {
      id: 'offre-potager',
      title: 'Données et prévision',
      company: 'Agriserre Ouest',
      kind: 'Alternance',
      city: 'Rennes',
      duration: '12 mois',
      pay: '1 350 € par mois',
      skills: ['Python', 'Pandas', 'SQL'],
      description: 'Prévoir la récolte de serres urbaines à partir de capteurs qui tombent souvent en panne.',
      posts: 2,
      deadline: by(38),
    },
    {
      id: 'offre-brique',
      title: 'Interface web',
      company: 'Kubelin Meubles',
      kind: 'Stage',
      city: 'Lille',
      duration: '4 mois',
      pay: '1 050 € par mois',
      skills: ['TypeScript', 'React'],
      description: 'Un configurateur de meubles : beaucoup de formulaires, et le plaisir d’en supprimer la moitié.',
      posts: 1,
      deadline: by(17),
    },
    {
      id: 'offre-quai',
      title: 'Assistant documentaire',
      company: 'Quai 47 Logiciels',
      kind: 'Stage',
      city: 'Nantes',
      duration: '6 mois',
      pay: '1 400 € par mois',
      skills: ['Python', 'Recherche', 'LLM'],
      description: 'Répondre aux questions des techniciens en citant la bonne page du manuel, et se taire quand elle n’existe pas.',
      posts: 1,
      deadline: by(31),
    },
    {
      id: 'offre-helio',
      title: 'Logiciel embarqué',
      company: 'Atelier Héliotrope',
      kind: 'Alternance',
      city: 'Toulouse',
      duration: '24 mois',
      pay: '1 250 € par mois',
      skills: ['C', 'Rust', 'Linux'],
      description: 'Le programme d’un volet solaire qui doit tenir dix ans sans mise à jour.',
      posts: 1,
      deadline: by(52),
    },
  ];
}

export function demoReviews(now = new Date()): Review[] {
  // Les stages d'été de la dernière année universitaire terminée.
  const summer = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  return [
    {
      id: 'retour-quai',
      company: 'Quai 47 Logiciels',
      position: 'Stage, recherche documentaire',
      period: `Avril à août ${summer}`,
      text: 'J’ai passé un mois à construire le jeu d’évaluation avant de toucher au modèle. C’est ce que j’ai fait de plus utile.',
      good: 'Une relecture de code par jour',
      bad: 'Trois outils de suivi de tâches en parallèle',
      author: 'Awa',
    },
    {
      id: 'retour-brique',
      company: 'Kubelin Meubles',
      position: 'Stage, interface web',
      period: `Mai à août ${summer}`,
      text: 'Petite équipe, code en production dès la deuxième semaine. Il faut aimer poser des questions.',
      good: 'Des utilisateurs à rencontrer',
      bad: 'Aucune documentation à l’arrivée',
      author: 'Lucas',
    },
    {
      id: 'retour-lanterne',
      company: 'Fluvéo Suivi',
      position: 'Stage, développement backend',
      period: `Mars à août ${summer}`,
      text: 'On apprend vite ce que veut dire « le service ne doit pas tomber » quand un bateau attend devant l’écluse.',
      good: 'Une vraie astreinte, accompagnée',
      bad: 'Des bureaux loin de tout',
      author: 'Thomas',
    },
  ];
}

export interface Resource {
  id: string;
  title: string;
  kind: 'Fiche' | 'Méthode' | 'Corrigé';
  subject: string;
  year: 'L1' | 'L2' | 'L3' | 'M1';
  author: string;
  points: string[];
  updatedAt: string;
}

export function demoResources(now = new Date()): Resource[] {
  return [
    {
      id: 'complexite-tris',
      title: 'Les tris et leur coût',
      kind: 'Fiche',
      subject: 'Algorithmique',
      year: 'L2',
      author: 'Malo',
      points: [
        'Tri à bulles, insertion, sélection : O(n²) dans le pire cas.',
        'Insertion sur une liste presque triée : proche de O(n).',
        'Fusion : O(n log n) toujours, mais O(n) de mémoire en plus.',
        'Rapide : O(n log n) en moyenne, O(n²) si le pivot tombe mal.',
        'Aucun tri par comparaison ne descend sous O(n log n).',
      ],
      updatedAt: ago(now, 3, '12:00'),
    },
    {
      id: 'arbres-avl',
      title: 'Équilibrer un arbre AVL',
      kind: 'Méthode',
      subject: 'Algorithmique',
      year: 'L3',
      author: 'Inès',
      points: [
        'Facteur d’équilibre : hauteur gauche moins hauteur droite, entre -1 et 1.',
        'Après une insertion, remonter jusqu’au premier nœud à ±2.',
        'Cas gauche-gauche : une rotation droite. Droite-droite : une rotation gauche.',
        'Cas gauche-droite : rotation gauche sur l’enfant, puis droite sur le nœud.',
        'Une insertion demande un rééquilibrage au plus ; une suppression, parfois plusieurs.',
      ],
      updatedAt: ago(now, 11, '12:00'),
    },
    {
      id: 'jointures-sql',
      title: 'Les jointures SQL sans se tromper',
      kind: 'Fiche',
      subject: 'Bases de données',
      year: 'L2',
      author: 'Awa',
      points: [
        'INNER JOIN garde les lignes présentes des deux côtés.',
        'LEFT JOIN garde toutes les lignes de gauche, avec NULL à droite.',
        'Un filtre sur la table de droite dans WHERE transforme un LEFT JOIN en INNER JOIN : le mettre dans ON.',
        'COUNT(*) compte les lignes, COUNT(colonne) ignore les NULL.',
        'Trouver les absents : LEFT JOIN … WHERE droite.id IS NULL.',
      ],
      updatedAt: ago(now, 2, '12:00'),
    },
    {
      id: 'transactions',
      title: 'Transactions et niveaux d’isolation',
      kind: 'Fiche',
      subject: 'Bases de données',
      year: 'L3',
      author: 'Malo',
      points: [
        'ACID : atomicité, cohérence, isolation, durabilité.',
        'Read committed empêche la lecture sale, pas la lecture non répétable.',
        'Repeatable read fige les lignes déjà lues.',
        'Serializable donne le résultat d’une exécution l’une après l’autre, au prix de rejets à rejouer.',
        'SELECT … FOR UPDATE verrouille la ligne que l’on va modifier.',
      ],
      updatedAt: ago(now, 19, '12:00'),
    },
    {
      id: 'tcp-poignee-de-main',
      title: 'TCP : ouvrir et fermer une connexion',
      kind: 'Fiche',
      subject: 'Réseaux',
      year: 'L3',
      author: 'Nora',
      points: [
        'Ouverture en trois messages : SYN, SYN-ACK, ACK.',
        'Fermeture : FIN puis ACK, dans chaque sens.',
        'TIME_WAIT garde le port occupé le temps que les paquets en retard meurent.',
        'Contrôle de flux : protège le récepteur. Contrôle de congestion : protège le réseau.',
        'UDP n’ouvre rien : pas d’ordre garanti, pas de reprise.',
      ],
      updatedAt: ago(now, 8, '12:00'),
    },
    {
      id: 'processus-threads',
      title: 'Processus, threads et interblocage',
      kind: 'Fiche',
      subject: 'Systèmes',
      year: 'L3',
      author: 'Lucas',
      points: [
        'Deux processus ont des mémoires séparées, deux threads partagent la leur.',
        'Interblocage : exclusion mutuelle, attente en tenant, pas de réquisition, attente circulaire.',
        'Il suffit de casser une des quatre conditions.',
        'Le plus simple : prendre les verrous toujours dans le même ordre.',
        'Un sémaphore à 1 n’est pas un verrou : n’importe qui peut le relâcher.',
      ],
      updatedAt: ago(now, 14, '12:00'),
    },
    {
      id: 'heritage-java',
      title: 'Java : héritage ou interface ?',
      kind: 'Corrigé',
      subject: 'Programmation',
      year: 'L2',
      author: 'Thomas',
      points: [
        'Une classe hérite d’une seule classe et réalise plusieurs interfaces.',
        '« Est un » : héritage. « Sait faire » : interface.',
        'La méthode appelée dépend du type réel de l’objet, pas du type déclaré.',
        'Un attribut, lui, dépend du type déclaré : d’où le piège de la question 3.',
        'equals redéfini sans hashCode casse les HashMap.',
      ],
      updatedAt: ago(now, 5, '12:00'),
    },
    {
      id: 'evaluer-modele',
      title: 'Évaluer un modèle de classification',
      kind: 'Méthode',
      subject: 'Apprentissage automatique',
      year: 'M1',
      author: 'Awa',
      points: [
        'Séparer entraînement, validation et test avant de regarder les données.',
        'Classes déséquilibrées : l’exactitude ment, regarder précision et rappel.',
        'Précision : parmi les alertes, combien sont vraies. Rappel : parmi les vrais cas, combien sont trouvés.',
        'F1 : moyenne harmonique des deux.',
        'Le jeu de test sert une fois. Après, c’est un jeu de validation.',
      ],
      updatedAt: ago(now, 1, '12:00'),
    },
  ];
}
