import { Course, User } from '../types';

export const initialInstructors: User[] = [
  {
    id: 'inst-1',
    name: 'Dr. Yassine El Amrani',
    email: 'yassine.elamrani@etaalim.ma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    role: 'instructor',
    title: 'Lead Architect & Professeur d’Ingénierie Logicielle',
    bio: 'Plus de 12 ans d’expérience dans le développement d’architectures cloud et applications web réactives. Formateur passionné certifié AWS et Google Cloud.'
  },
  {
    id: 'inst-2',
    name: 'Fatima-Zahra Bennani',
    email: 'fz.bennani@etaalim.ma',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    role: 'instructor',
    title: 'Senior AI Specialist & Chercheuse en NLP',
    bio: 'Experte en modèles de langage (LLM) et intelligence artificielle appliquée. Consultante pour plusieurs grandes organisations internationales.'
  },
  {
    id: 'inst-3',
    name: 'Karim Tazi',
    email: 'karim.tazi@etaalim.ma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    role: 'instructor',
    title: 'Head of Product Design & Design System Lead',
    bio: 'Créateur de design systems scalables pour des plateformes SaaS utilisées par des millions d’utilisateurs.'
  },
  {
    id: 'inst-4',
    name: 'Dr. Salma Chraibi',
    email: 'salma.chraibi@etaalim.ma',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    role: 'instructor',
    title: 'Data Scientist Senior & Experte en Machine Learning',
    bio: "Docteure en statistiques avec 10 ans d'experience en Data Science. Ancienne ingenieure chez Google Brain."
  },
  {
    id: 'inst-5',
    name: 'Omar Benali',
    email: 'omar.benali@etaalim.ma',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    role: 'instructor',
    title: 'Expert Cybersécurité & Ethical Hacker Certifié CEH',
    bio: 'Consultant en sécurité offensive et défensive. Certifié OSCP, CEH et ISO 27001 Lead Auditor.'
  },
  {
    id: 'inst-6',
    name: 'Nadia El Fassi',
    email: 'nadia.elfassi@etaalim.ma',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80',
    role: 'instructor',
    title: 'PMP Certified & Agile Coach Senior',
    bio: "Plus de 15 ans d'experience en gestion de projets complexes. Coach Agile certifiee SAFe et Scrum Master."
  }
];

export const initialLearner: User = {
  id: 'learner-101',
  name: 'Amine Berrada',
  email: 'amine.berrada@etudiant.ac.ma',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
  role: 'learner',
  title: 'Développeur Junior & Étudiant Passionné',
  bio: 'En reconversion vers le développement Fullstack et l’IA générative. Objectif : obtenir mes certifications E-taalim.'
};

export const initialCourses: Course[] = [
  {
    id: 'course-react-fullstack',
    title: 'Développement Web Moderne Fullstack avec React & Node.js',
    subtitle: 'Maîtrisez React 18+, TypeScript, les Hooks, REST APIs et l’architecture moderne scalable.',
    description: 'Une formation complète et pratique conçue pour vous emmener de zéro jusqu’au déploiement d’une plateforme web professionnelle. Apprenez à concevoir des composants réutilisables, gérer l’état global efficacement, consommer des APIs sécurisées et intégrer des tests automatisés.',
    category: 'Développement Web',
    level: 'Intermédiaire',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-1',
    instructorName: 'Dr. Yassine El Amrani',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Lead Architect & Professeur d’Ingénierie Logicielle',
    durationHours: 24,
    rating: 4.9,
    reviewCount: 348,
    enrolledCount: 1420,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-01-15',
    learningOutcomes: [
      'Concevoir des architectures React scalables avec TypeScript et Tailwind CSS',
      'Maîtriser les Hooks avancés (useMemo, useCallback, custom hooks)',
      'Construire des APIs robustes avec Node.js, Express et bases de données SQL/NoSQL',
      'Implémenter l’authentification JWT, gestion de session et sécurité web',
      'Déployer en continu (CI/CD) sur le cloud et optimiser le Core Web Vitals'
    ],
    prerequisites: [
      'Connaissances de base en HTML, CSS et JavaScript moderne (ES6+)',
      'Un ordinateur avec Node.js installé et un éditeur comme VS Code'
    ],
    modules: [
      {
        id: 'mod-1',
        courseId: 'course-react-fullstack',
        title: 'Module 1 : Architecture Fondamentale & Composants React',
        description: 'Mise en place de l’environnement, JSX, props, composition et cycles de vie.',
        order: 1,
        lessons: [
          {
            id: 'les-1-1',
            moduleId: 'mod-1',
            title: 'Introduction à React 18 et au Virtual DOM',
            description: 'Comprendre le fonctionnement interne de React et pourquoi il est le framework n°1 de l’industrie.',
            durationMinutes: 18,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk', // Clean React tutorial preview
            documentContent: `# Introduction à React 18 et au Virtual DOM

React est une bibliothèque JavaScript déclarative, efficace et souple conçue par Meta pour créer des interfaces utilisateurs interactives.

### Concepts Clés abordés :
1. **Composants Déclaratifs** : Vous décrivez l'état visuel désiré pour chaque état de votre application.
2. **Virtual DOM & Rapprochement (Reconciliation)** : React conserve une représentation virtuelle du DOM et n'applique que les deltas minimaux nécessaires dans le vrai DOM.
3. **Fiber Reconciler** : L'algorithme interne permettant le rendu concurrent et la priorisation des interactions critiques.

### Bonnes pratiques :
- Découpez votre UI en composants à responsabilité unique.
- Privilégiez la composition plutôt que l'héritage.
- Gardez les composants de présentation purs et sans effets secondaires superflus.`,
            resources: [
              {
                id: 'res-1',
                name: 'Guide_React_Architecture_2026.pdf',
                size: '2.4 MB',
                type: 'pdf',
                url: '#'
              },
              {
                id: 'res-2',
                name: 'Starter-Kit-React-TS.zip',
                size: '4.8 MB',
                type: 'archive',
                url: '#'
              }
            ],
            order: 1
          },
          {
            id: 'les-1-2',
            moduleId: 'mod-1',
            title: 'Gestion d’État Locale avec useState et useReducer',
            description: 'Manipuler les données réactives de manière prévisible et performante.',
            durationMinutes: 25,
            type: 'interactive',
            videoUrl: 'https://www.youtube.com/embed/O6P86uwfdR0',
            documentContent: `# Gestion d’État avec useState et useReducer

Dans cette leçon interactive, nous étudions la transition entre un simple état scalaire et un état complexe multi-champs.

\`\`\`tsx
// Exemple canonique :
const [userState, dispatch] = useReducer(userReducer, initialUserState);

function userReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { ...state, isAuthenticated: true, user: action.payload };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}
\`\`\`

### Règle d'or :
L'immutabilité absolue ! Ne mutez jamais directement un tableau ou un objet d'état. Utilisez le spread operator \`...\` ou des structures immutables.`,
            order: 2
          },
          {
            id: 'les-1-3',
            moduleId: 'mod-1',
            title: 'Guide Pratique : Hooks d’Effets et Cycle de Vie (useEffect)',
            description: 'Document détaillé sur la gestion des effets secondaires, des souscriptions et du nettoyage.',
            durationMinutes: 15,
            type: 'document',
            documentContent: `# Guide Complet : useEffect et Hooks Personnalisés

Les effets secondaires comprennent les appels d'API, les abonnements aux événements du navigateur, ou la modification manuelle du DOM.

## 1. Structure de useEffect
\`\`\`tsx
useEffect(() => {
  // 1. Exécution lors du montage ou du changement des dépendances
  const subscription = api.subscribe();

  // 2. Fonction de nettoyage (cleanup)
  return () => {
    subscription.unsubscribe();
  };
}, [dependencyA, dependencyB]); // Tableau de dépendances
\`\`\`

## 2. Les pièges à éviter absolument :
* **Oublier le tableau de dépendances** : provoque des boucles infinies de re-rendu.
* **Mettre des objets non mémoïsés dans les dépendances** : recréation à chaque rendu.
* **Oublier la fonction de nettoyage** : fuite de mémoire (memory leaks).`,
            order: 3
          }
        ],
        quiz: {
          id: 'quiz-mod-1',
          courseId: 'course-react-fullstack',
          moduleId: 'mod-1',
          title: 'Évaluation Module 1 : Fondamentaux React & Hooks',
          description: 'Validez votre compréhension des composants, de l’immutabilité et des hooks React.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q1-1',
              question: 'Quelle est la fonction principale du Virtual DOM dans React ?',
              options: [
                'Remplacer le moteur JavaScript V8 du navigateur',
                'Calculer la différence (diffing) entre deux états pour minimiser les opérations réelles sur le DOM',
                'Sécuriser les requêtes HTTP contre les attaques XSS',
                'Stocker la base de données directement dans le navigateur'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Le Virtual DOM permet à React d’optimiser les performances en calculant le diff (reconciliation) en mémoire et en appliquant uniquement les mutations nécessaires sur le véritable DOM HTML.',
              points: 20
            },
            {
              id: 'q1-2',
              question: 'Que se passe-t-il si vous passez un tableau vide `[]` comme second argument à `useEffect` ?',
              options: [
                'L’effet s’exécute à chaque rendu du composant',
                'L’effet ne s’exécute jamais',
                'L’effet s’exécute une seule fois après le premier affichage (montage)',
                'Une erreur de compilation TypeScript se produit'
              ],
              correctAnswerIndexes: [2],
              explanation: 'Un tableau de dépendances vide `[]` indique à React que l’effet ne dépend d’aucune valeur dynamique issue des props ou de l’état, donc il s’exécute uniquement au montage.',
              points: 20
            },
            {
              id: 'q1-3',
              question: 'Parmi ces affirmations concernant l’état (State) dans React, laquelle est CORRECTE ?',
              options: [
                'On peut modifier `state.count = 5` directement sans fonction setter',
                'La fonction `setState` garantit une mise à jour synchrone immédiate du DOM',
                'L’état doit toujours être traité comme immutable en créant de nouvelles copies',
                'Les composants React ne peuvent pas posséder plus d’un seul state'
              ],
              correctAnswerIndexes: [2],
              explanation: 'L’état en React est immuable : toute modification directe brise le suivi des changements par le reconciler. Il faut toujours créer un nouvel objet ou utiliser les hooks appropriés.',
              points: 20
            }
          ]
        }
      },
      {
        id: 'mod-2',
        courseId: 'course-react-fullstack',
        title: 'Module 2 : Backend Node.js, Express & Connexion Base de Données',
        description: 'Création d’un serveur HTTP RESTful sécurisé avec Express, validation et middleware.',
        order: 2,
        lessons: [
          {
            id: 'les-2-1',
            moduleId: 'mod-2',
            title: 'Création de routes API RESTful et Middlewares Express',
            description: 'Architecture en couches : Contrôleurs, Services et Middleware d’authentification.',
            durationMinutes: 28,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/Oe421EPjeBE',
            documentContent: `# Création d'une API RESTful robuste avec Express

L'architecture en couches permet de découpler la logique métier du framework HTTP.

### Structure recommandée :
\`\`\`text
src/
├── controllers/    # Gestion des requêtes req, res et codes HTTP
├── services/       # Logique métier pure et calculs
├── models/         # Définition des schémas et accès données
├── middlewares/    # Auth, validation (Zod/Joi), logs
└── routes/         # Mapping des endpoints URI
\`\`\`

### Middleware de sécurité incontournable :
- \`helmet()\` pour les headers de sécurité
- \`cors()\` pour contrôler les origines autorisées
- \`express-rate-limit\` pour contrer les attaques par déni de service (DDoS)`,
            order: 1
          },
          {
            id: 'les-2-2',
            moduleId: 'mod-2',
            title: 'Sécurité et Authentification avec JSON Web Tokens (JWT)',
            description: 'Mise en place de l’accès protégé avec Access Token et Refresh Token sécurisés en cookies HttpOnly.',
            durationMinutes: 22,
            type: 'document',
            documentContent: `# Guide Sécurité : Authentification JWT

## Pourquoi utiliser les cookies HttpOnly pour les JWT ?
Stocker un JWT dans le \`localStorage\` expose l'application aux failles XSS (Cross-Site Scripting). N'importe quel script malveillant injecté peut lire le token.

### Bonne pratique recommandée :
1. **Access Token (courte durée, ex: 15 min)** : Stocké en mémoire ou cookie HttpOnly sécurisé.
2. **Refresh Token (longue durée, ex: 7 jours)** : Stocké exclusivement en cookie \`HttpOnly\`, \`SameSite=Strict\`, \`Secure\`.
3. Endpoint \`/api/auth/refresh\` pour renouveler silencieusement l'Access Token.`,
            order: 2
          }
        ]
      },
      {
        id: 'mod-3',
        courseId: 'course-react-fullstack',
        title: 'Module 3 : Certification Finale & Déploiement Cloud',
        description: 'Préparation au déploiement de production, monitoring et validation des acquis.',
        order: 3,
        lessons: [
          {
            id: 'les-3-1',
            moduleId: 'mod-3',
            title: 'Optimisation des performances et Déploiement Continu',
            description: 'Code-splitting avec React.lazy, minification, CDN et conteneurisation Docker.',
            durationMinutes: 20,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/w7ejDZ8SWv8',
            documentContent: `# Déploiement de Production et Métriques Clés

Avant de mettre votre application en ligne, vérifiez la checklist suivante :

1. **Code Splitting** : Utilisez \`React.lazy()\` et \`Suspense\` pour fragmenter les bundles volumineux.
2. **Compression d'images** : Formats modernes WebP et AVIF.
3. **Mise en cache HTTP** : Headers \`Cache-Control: public, max-age=31536000, immutable\` pour les assets hachés.
4. **Monitoring des erreurs** : Intégration de sentry ou datadog.`,
            order: 1
          },
          {
            id: 'les-3-2',
            moduleId: 'mod-3',
            title: 'Hébergement Cloud : Vercel, Netlify & AWS',
            description: 'Déployez votre application React sur les plateformes cloud modernes avec CI/CD automatique et domaines personnalisés.',
            durationMinutes: 22,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/Hn9_MCy9fJE',
            documentContent: `# Hébergement Cloud pour Applications React

## Plateformes recommandées

### 1. Vercel (recommandé pour React/Next.js)
- Déploiement automatique à chaque push sur GitHub
- CDN mondial avec Edge Functions intégrées
- Domaine gratuit en \`*.vercel.app\`

### 2. Netlify
- Pipeline CI/CD intégré avec preview branches
- Forms, Identity et Functions serverless inclus

### 3. AWS S3 + CloudFront
- Hébergement d'assets statiques sur S3
- Distribution CDN mondiale via CloudFront
- Certificat SSL gratuit via AWS Certificate Manager

## Checklist de déploiement
1. \`npm run build\` — générer le bundle de production
2. Vérifier les variables d'environnement (\`VITE_API_URL\`, etc.)
3. Configurer les redirections SPA (\`/* → /index.html\`)
4. Activer la compression Gzip / Brotli`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-final-react',
          courseId: 'course-react-fullstack',
          moduleId: 'mod-3',
          title: 'Évaluation Finale Certifiante : Développement Web Fullstack',
          description: 'Obtenez au moins 70% à ce test final pour débloquer votre Certificat Officiel E-taalim !',
          passingScorePercentage: 70,
          timeLimitMinutes: 15,
          questions: [
            {
              id: 'qf-1',
              question: 'Quelle est la méthode recommandée pour sécuriser le stockage d’un JWT sensible côté client ?',
              options: [
                'Dans une balise meta HTML cachée',
                'Dans un Cookie avec les attributs HttpOnly, Secure et SameSite=Strict',
                'Dans le localStorage en clair',
                'Dans l’URL en paramètre de requête GET'
              ],
              correctAnswerIndexes: [1],
              explanation: 'L’attribut HttpOnly empêche l’accès au cookie par du code JavaScript client, ce qui protège le jeton contre le vol en cas de faille XSS.',
              points: 25
            },
            {
              id: 'qf-2',
              question: 'Quel composant React est utilisé conjointement avec `React.lazy()` pour gérer le chargement asynchrone ?',
              options: [
                'React.Fragment',
                'React.Suspense',
                'React.StrictMode',
                'React.ErrorBoundary'
              ],
              correctAnswerIndexes: [1],
              explanation: 'React.Suspense encapsule le composant chargé via React.lazy et fournit une prop `fallback` pour afficher un loader élégant pendant le téléchargement du module.',
              points: 25
            },
            {
              id: 'qf-3',
              question: 'Pourquoi sépare-t-on la logique métier dans des Services plutôt que directement dans les Contrôleurs Express ?',
              options: [
                'Pour rendre le code plus lourd et difficile à lire',
                'Pour permettre la réutilisabilité, la testabilité unitaire indépendamment du protocole HTTP',
                'Parce que Node.js ne supporte pas plus de 10 lignes par contrôleur',
                'Pour obliger l’utilisation d’une base de données NoSQL'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Déléguer la logique métier à des services permet de tester ces fonctions avec des tests unitaires simples sans avoir besoin de simuler des objets req/res complexes.',
              points: 25
            },
            {
              id: 'qf-4',
              question: 'Que signifie l’acronyme CORS dans le contexte d’une API Web ?',
              options: [
                'Centralized Object Routing Standard',
                'Cross-Origin Resource Sharing',
                'Compiled Origin Rendering System',
                'Client-Oriented Response Scheme'
              ],
              correctAnswerIndexes: [1],
              explanation: 'CORS (Cross-Origin Resource Sharing) est un mécanisme de sécurité du navigateur qui autorise ou bloque les requêtes HTTP provenant d’un domaine différent de celui du serveur.',
              points: 25
            }
          ]
        }
      }
    ]
  },
  {
    id: 'course-ai-prompt',
    title: 'Intelligence Artificielle & Prompt Engineering pour Développeurs',
    subtitle: 'Intégrez les LLM, l’architecture RAG et les agents intelligents dans vos applications.',
    description: 'Explorez la puissance des modèles fondateurs modernes (Gemini, Claude, GPT). Apprenez à concevoir des prompts de haute précision, implémenter une chaîne RAG (Retrieval-Augmented Generation) avec vector databases, et orchestrer des agents autonomes.',
    category: 'Intelligence Artificielle',
    level: 'Avancé',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-2',
    instructorName: 'Fatima-Zahra Bennani',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Senior AI Specialist & Chercheuse en NLP',
    durationHours: 18,
    rating: 4.95,
    reviewCount: 215,
    enrolledCount: 980,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-02-01',
    learningOutcomes: [
      'Maîtriser les techniques de Prompting : Few-Shot, Chain-of-Thought, ReAct',
      'Construire une solution RAG complète avec embeddings vectoriels et bases vectorielles',
      'Éviter les hallucinations et valider la fidélité des réponses générées',
      'Déployer des agents autonomes capables d’appeler des outils (Function Calling / Tool Use)'
    ],
    prerequisites: [
      'Bonne maîtrise de Python ou TypeScript / JavaScript',
      'Notions de base en requêtes HTTP et formats JSON'
    ],
    modules: [
      {
        id: 'mod-ai-1',
        courseId: 'course-ai-prompt',
        title: 'Module 1 : Principes des LLM & Ingénierie de Prompts Avancée',
        description: 'Comprendre l’architecture Transformer, les fenêtres de contexte et les techniques de guidage.',
        order: 1,
        lessons: [
          {
            id: 'les-ai-1',
            moduleId: 'mod-ai-1',
            title: 'Fondements des LLM et Tokenisation',
            description: 'Comment les modèles de langage convertissent le texte en tokens et prédisent la suite.',
            durationMinutes: 22,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/zjkBMFhNj_g',
            documentContent: `# Tokenisation et Mécanisme d'Attention

Un LLM ne lit pas directement des lettres ou des mots, mais des identifiants numériques appelés **Tokens**.

### Points clés :
- 1 000 tokens correspondent à environ 750 mots en anglais, un peu moins en français.
- Le mécanisme de self-attention permet au modèle de pondérer l'importance de chaque token par rapport aux autres, indépendamment de leur distance dans la phrase.`,
            order: 1
          },
          {
            id: 'les-ai-2',
            moduleId: 'mod-ai-1',
            title: 'Techniques de Prompting : Chain-of-Thought et Few-Shot',
            description: 'Maximiser la précision des réponses logiques et structurées.',
            durationMinutes: 20,
            type: 'document',
            documentContent: `# Guide du Prompting Efficace

1. **System Prompt clair** : Définissez le rôle, les contraintes strictes, le ton et le format de sortie attendu (ex: JSON strict).
2. **Few-Shot Prompting** : Donnez 2 à 3 exemples concrets entrée/sortie avant de poser la vraie question.
3. **Chain-of-Thought (Pensée pas à pas)** : Demandez au modèle d'expliciter son raisonnement avant de conclure pour réduire drastiquement les erreurs logiques.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-ai-1',
          courseId: 'course-ai-prompt',
          moduleId: 'mod-ai-1',
          title: 'Quiz : Maîtrise des Prompts & LLMs',
          description: 'Évaluez vos compétences en ingénierie de prompts.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-ai-1',
              question: 'Quel est l’impact principal de la méthode "Chain-of-Thought" (CoT) sur un LLM ?',
              options: [
                'Elle réduit le coût en jetons (tokens) de 50%',
                'Elle incite le modèle à décomposer son raisonnement étape par étape, améliorant la justesse sur les tâches complexes',
                'Elle désactive la mémoire cache du processeur',
                'Elle traduit automatiquement le texte en binaire'
              ],
              correctAnswerIndexes: [1],
              explanation: 'La pensée pas-à-pas (Chain-of-Thought) donne au modèle des cycles de calcul textuels intermédiaires pour résoudre des problèmes arithmétiques ou logiques étape par étape.',
              points: 50
            },
            {
              id: 'q-ai-2',
              question: 'Qu’est-ce que l’architecture RAG (Retrieval-Augmented Generation) apporte à un modèle de langage ?',
              options: [
                'La capacité de recalculer tous ses poids neuronaux en direct',
                'L’injection d’informations privées ou actualisées récupérées dans une base de données au moment de la génération',
                'Le remplacement de la carte graphique par un disque dur mécanique',
                'La suppression totale de la fenêtre de contexte'
              ],
              correctAnswerIndexes: [1],
              explanation: 'RAG permet d’extraire les passages les plus pertinents d’une base documentaire et de les fournir en contexte au modèle pour qu’il réponde de manière factuelle et vérifiable.',
              points: 50
            }
          ]
        }
      }
    ]
  },
  {
    id: 'course-ui-ux',
    title: 'UI/UX Design & Prototypage de Plateformes Numériques',
    subtitle: 'Créez des interfaces esthétiques, centrées utilisateur et des prototypes interactifs.',
    description: 'Découvrez la méthodologie Design Thinking, la recherche utilisateur, les wireframes, et construisez des design systems scalables pour web et mobile avec une ergonomie sans faille.',
    category: 'Design & UX',
    level: 'Débutant',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-3',
    instructorName: 'Karim Tazi',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Head of Product Design & Design System Lead',
    durationHours: 15,
    rating: 4.88,
    reviewCount: 164,
    enrolledCount: 750,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-02-10',
    learningOutcomes: [
      'Maîtriser les lois de l’ergonomie et de la psychologie visuelle (Loi de Fitts, Hick, Gestalt)',
      'Construire des palettes de couleurs harmonieuses et des échelles typographiques accessibles (WCAG AAA)',
      'Structurer un Design System cohérent (Tokens, Composants atomiques, Variantes)',
      'Réaliser des tests d’utilisabilité et itérer à partir des retours utilisateurs'
    ],
    prerequisites: [
      'Aucun prérequis technique, curiosité et intérêt pour l’esthétique et l’utilisabilité'
    ],
    modules: [
      {
        id: 'mod-ux-1',
        courseId: 'course-ui-ux',
        title: 'Module 1 : Ergonomie, Typographie & Théorie des Couleurs',
        description: 'Les règles fondamentales pour concevoir des interfaces intuitives et lisibles.',
        order: 1,
        lessons: [
          {
            id: 'les-ux-1',
            moduleId: 'mod-ux-1',
            title: 'Les Principes Fondamentaux de la Gestalt en UI',
            description: 'Proximité, similarité, continuité et clôture appliquées aux interfaces web modernes.',
            durationMinutes: 18,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/c9Wg6Cb_YlU',
            documentContent: `# Principes de la Gestalt pour les Designers

La psychologie de la forme (Gestalt) explique comment le cerveau humain organise les éléments visuels en ensembles cohérents :

1. **Loi de Proximité** : Les éléments proches les uns des autres sont perçus comme faisant partie du même groupe.
2. **Loi de Similarité** : Les objets partageant des caractéristiques visuelles (forme, couleur) semblent remplir la même fonction.
3. **Loi de Continuité** : L'œil suit naturellement les lignes et les alignements.`,
            order: 1
          }
        ],
        quiz: {
          id: 'quiz-ux-1',
          courseId: 'course-ui-ux',
          moduleId: 'mod-ux-1',
          title: 'Quiz : Principes Fondamentaux d’UI/UX',
          description: 'Validez vos connaissances sur les lois de l’ergonomie.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-ux-1',
              question: 'Selon la loi de Fitts, comment rendre un bouton d’action principal (CTA) plus rapide et facile à cliquer ?',
              options: [
                'En le rendant minuscule pour économiser de la place',
                'En augmentant sa taille relative et en le plaçant à un endroit facilement accessible par le curseur ou le pouce',
                'En le cachant dans un sous-menu contextuel',
                'En changeant sa couleur à chaque seconde'
              ],
              correctAnswerIndexes: [1],
              explanation: 'La loi de Fitts modélise le temps d’atteinte d’une cible : plus la cible est grande et proche, plus l’interaction est rapide et précise.',
              points: 50
            },
            {
              id: 'q-ux-2',
              question: 'Quelle est la norme internationale de référence pour l’accessibilité des contenus Web ?',
              options: [
                'WCAG (Web Content Accessibility Guidelines)',
                'ISO 9001',
                'HTML5 Validator',
                'CSS Zen Garden'
              ],
              correctAnswerIndexes: [0],
              explanation: 'Les directives WCAG (niveaux A, AA, AAA) définissent les standards mondiaux de contraste, navigation clavier et accessibilité pour tous les utilisateurs.',
              points: 50
            }
          ]
        }
      }
    ]
  },
  {
    id: 'course-data-science',
    title: 'Data Science & Machine Learning avec Python',
    subtitle: 'Maîtrisez NumPy, Pandas, Scikit-Learn et construisez des modèles prédictifs robustes.',
    description: 'Une formation complète pour passer des données brutes à des insights actionnables. Apprenez à collecter, nettoyer, analyser et visualiser des données, puis construire, évaluer et déployer des modèles de Machine Learning en production avec Python.',
    category: 'Data Science',
    level: 'Intermédiaire',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-4',
    instructorName: 'Dr. Salma Chraibi',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Data Scientist Senior & Experte en Machine Learning',
    durationHours: 22,
    rating: 4.87,
    reviewCount: 193,
    enrolledCount: 1105,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-03-01',
    learningOutcomes: [
      'Manipuler et analyser des datasets complexes avec Pandas et NumPy',
      'Visualiser des données avec Matplotlib, Seaborn et Plotly',
      'Construire des modèles de régression, classification et clustering',
      'Évaluer et optimiser les performances (cross-validation, GridSearch)',
      'Déployer un modèle ML via une API REST avec FastAPI'
    ],
    prerequisites: [
      'Bases de Python (variables, boucles, fonctions)',
      'Notions de statistiques descriptives'
    ],
    modules: [
      {
        id: 'mod-ds-1',
        courseId: 'course-data-science',
        title: 'Module 1 : Analyse Exploratoire & Visualisation des Données',
        description: 'Pandas, NumPy, Matplotlib et Seaborn pour explorer et comprendre vos données.',
        order: 1,
        lessons: [
          {
            id: 'les-ds-1-1',
            moduleId: 'mod-ds-1',
            title: 'Manipulation de DataFrames avec Pandas',
            description: 'Chargement, nettoyage, transformation et agrégation de données tabulaires.',
            durationMinutes: 25,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/vmEHCJofslg',
            documentContent: `# Pandas : Le couteau suisse de la Data Science\n\nPandas est la bibliothèque incontournable pour manipuler des données structurées en Python.\n\n### Opérations essentielles :\n\`\`\`python\nimport pandas as pd\n\ndf = pd.read_csv('dataset.csv')\nprint(df.head())\nprint(df.describe())\n\n# Filtrage\ndf_filtered = df[df['age'] > 25]\n\n# Groupement\ndf.groupby('categorie')['ventes'].sum()\n\`\`\`\n\n### Nettoyage des données :\n- Valeurs manquantes : \`df.fillna()\`, \`df.dropna()\`\n- Doublons : \`df.drop_duplicates()\`\n- Types : \`df.astype()\``,
            order: 1
          },
          {
            id: 'les-ds-1-2',
            moduleId: 'mod-ds-1',
            title: 'Visualisation avec Matplotlib & Seaborn',
            description: 'Créer des graphiques expressifs pour communiquer vos analyses.',
            durationMinutes: 20,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/UO98-5H1Ztk',
            documentContent: `# Visualisation de Données\n\n## Matplotlib - Fondations\n\`\`\`python\nimport matplotlib.pyplot as plt\n\nplt.figure(figsize=(10,6))\nplt.hist(df['salaire'], bins=30, color='steelblue', edgecolor='white')\nplt.title('Distribution des Salaires')\nplt.xlabel('Salaire (MAD)')\nplt.show()\n\`\`\`\n\n## Seaborn - Statistiques visuelles\n\`\`\`python\nimport seaborn as sns\nsns.heatmap(df.corr(), annot=True, cmap='coolwarm')\n\`\`\``,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-ds-1',
          courseId: 'course-data-science',
          moduleId: 'mod-ds-1',
          title: 'Quiz : Analyse Exploratoire de Données',
          description: 'Validez vos connaissances sur Pandas et la visualisation.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-ds-1',
              question: 'Quelle méthode Pandas permet d\'afficher les statistiques descriptives (moyenne, écart-type, quartiles) d\'un DataFrame ?',
              options: [
                'df.info()',
                'df.describe()',
                'df.stats()',
                'df.summary()'
              ],
              correctAnswerIndexes: [1],
              explanation: 'df.describe() génère un tableau de statistiques descriptives pour toutes les colonnes numériques : count, mean, std, min, 25%, 50%, 75%, max.',
              points: 50
            },
            {
              id: 'q-ds-2',
              question: 'Quelle bibliothèque Python est spécialement conçue pour les visualisations statistiques élégantes ?',
              options: [
                'NumPy',
                'Pandas',
                'Seaborn',
                'Scikit-Learn'
              ],
              correctAnswerIndexes: [2],
              explanation: 'Seaborn est construite sur Matplotlib et offre une interface haut niveau pour créer des graphiques statistiques attrayants avec moins de code.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-ds-2',
        courseId: 'course-data-science',
        title: 'Module 2 : Machine Learning Supervisé & Évaluation de Modèles',
        description: 'Régression, classification, validation croisée et optimisation des hyperparamètres.',
        order: 2,
        lessons: [
          {
            id: 'les-ds-2-1',
            moduleId: 'mod-ds-2',
            title: 'Classification avec Scikit-Learn : De la Théorie à la Pratique',
            description: 'Random Forest, SVM, et évaluation avec matrice de confusion.',
            durationMinutes: 30,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/0B5eIE_1vpU',
            documentContent: `# Classification avec Scikit-Learn\n\n\`\`\`python\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\nmodel = RandomForestClassifier(n_estimators=100, random_state=42)\nmodel.fit(X_train, y_train)\n\npredictions = model.predict(X_test)\nprint(classification_report(y_test, predictions))\n\`\`\`\n\n### Métriques clés :\n- **Précision** : Parmi les positifs détectés, combien sont vrais ?\n- **Rappel** : Parmi tous les vrais positifs, combien ont été détectés ?\n- **F1-Score** : Moyenne harmonique entre précision et rappel`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-cybersecurity',
    title: 'Cybersécurité & Ethical Hacking : De Zéro à Expert',
    subtitle: 'Maîtrisez les techniques d\'attaque et de défense pour sécuriser les systèmes informatiques.',
    description: 'Une formation intensive orientée pratique sur la cybersécurité offensive et défensive. Découvrez les méthodologies des hackers éthiques, apprenez à identifier les vulnérabilités critiques (OWASP Top 10), mettre en place des architectures sécurisées et obtenir vos certifications.',
    category: 'Cybersécurité',
    level: 'Avancé',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-5',
    instructorName: 'Omar Benali',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Expert Cybersécurité & Ethical Hacker Certifié CEH',
    durationHours: 28,
    rating: 4.92,
    reviewCount: 127,
    enrolledCount: 640,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-03-15',
    learningOutcomes: [
      'Comprendre les vecteurs d\'attaque courants : XSS, SQLi, CSRF, SSRF',
      'Réaliser des pentests web complets avec Burp Suite et OWASP ZAP',
      'Sécuriser les APIs REST et architectures microservices',
      'Mettre en place des politiques de sécurité et plans de réponse aux incidents',
      'Préparer les certifications CEH et CompTIA Security+'
    ],
    prerequisites: [
      'Connaissances de base en réseaux (TCP/IP, HTTP, DNS)',
      'Notions de Linux et ligne de commande'
    ],
    modules: [
      {
        id: 'mod-cyber-1',
        courseId: 'course-cybersecurity',
        title: 'Module 1 : Fondements de la Sécurité & Méthodologie de Pentest',
        description: 'Concepts CIA, threat modeling, phases d\'un test d\'intrusion.',
        order: 1,
        lessons: [
          {
            id: 'les-cyber-1-1',
            moduleId: 'mod-cyber-1',
            title: 'Triade CIA & Threat Modeling STRIDE',
            description: 'Confidentialité, Intégrité, Disponibilité et modélisation des menaces.',
            durationMinutes: 20,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/j-r6NQmRMfU',
            documentContent: `# La Triade CIA en Cybersécurité\n\nTout système de sécurité s\'articule autour de trois piliers fondamentaux :\n\n## 1. Confidentialité (Confidentiality)\nSeules les personnes autorisées peuvent accéder aux informations sensibles.\n- Chiffrement AES-256 des données au repos\n- TLS 1.3 pour les données en transit\n- Contrôle d\'accès basé sur les rôles (RBAC)\n\n## 2. Intégrité (Integrity)\nLes données ne sont pas altérées de manière non autorisée.\n- Signatures numériques et checksums (SHA-256)\n- Journaux d\'audit immuables\n\n## 3. Disponibilité (Availability)\nLes systèmes restent accessibles aux utilisateurs légitimes.\n- Architecture redondante et haute disponibilité\n- Protection anti-DDoS\n- Plan de continuité d\'activité (PCA)`,
            order: 1
          },
          {
            id: 'les-cyber-1-2',
            moduleId: 'mod-cyber-1',
            title: 'OWASP Top 10 : Les Vulnérabilités Web Critiques',
            description: 'Analyse détaillée des 10 risques de sécurité les plus critiques pour les applications web.',
            durationMinutes: 35,
            type: 'document',
            documentContent: `# OWASP Top 10 - 2023\n\n## A01 - Broken Access Control\nLa vulnérabilité la plus fréquente. Les utilisateurs peuvent agir hors de leurs permissions.\n\n**Exemple d\'attaque (IDOR) :**\n\`\`\`\nGET /api/users/12345/profile  → Accès légitime\nGET /api/users/12346/profile  → Accès non autorisé à un autre profil !\n\`\`\`\n**Correction :** Validation côté serveur de chaque accès ressource.\n\n## A02 - Cryptographic Failures\nUtilisation d\'algorithmes obsolètes (MD5, SHA1) ou stockage de mots de passe en clair.\n**Correction :** bcrypt ou Argon2 pour les mots de passe, TLS 1.3 obligatoire.\n\n## A03 - Injection (SQLi, XSS, Command)\n\`\`\`sql\n-- Attaque SQLi basique\nSELECT * FROM users WHERE id = \'1\' OR \'1\'=\'1\';\n\`\`\`\n**Correction :** Requêtes paramétrées (PreparedStatement), ORM sécurisé.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-cyber-1',
          courseId: 'course-cybersecurity',
          moduleId: 'mod-cyber-1',
          title: 'Quiz : Fondements Cybersécurité & OWASP',
          description: 'Évaluez votre maîtrise des concepts de sécurité fondamentaux.',
          passingScorePercentage: 70,
          timeLimitMinutes: 12,
          questions: [
            {
              id: 'q-cyber-1',
              question: 'Quel pilier de la triade CIA garantit que seules les personnes autorisées peuvent accéder aux données ?',
              options: [
                'Disponibilité',
                'Intégrité',
                'Confidentialité',
                'Authenticité'
              ],
              correctAnswerIndexes: [2],
              explanation: 'La Confidentialité est le pilier qui assure que l\'information est accessible uniquement aux entités autorisées, via le chiffrement, le contrôle d\'accès et l\'authentification forte.',
              points: 33
            },
            {
              id: 'q-cyber-2',
              question: 'Une attaque SQL Injection exploite principalement quel type de vulnérabilité ?',
              options: [
                'Mauvaise configuration des headers HTTP',
                'Absence de validation et d\'échappement des entrées utilisateur',
                'Algorithme de chiffrement obsolète',
                'Certificat SSL expiré'
              ],
              correctAnswerIndexes: [1],
              explanation: 'SQL Injection résulte de la concaténation directe de données utilisateur non validées dans des requêtes SQL. Les requêtes paramétrées (PreparedStatement) et les ORM sécurisés neutralisent ce risque.',
              points: 33
            },
            {
              id: 'q-cyber-3',
              question: 'Quel numéro de vulnérabilité OWASP correspond aux problèmes de contrôle d\'accès brisé ?',
              options: ['A01', 'A03', 'A07', 'A10'],
              correctAnswerIndexes: [0],
              explanation: 'A01:2021 - Broken Access Control est la vulnérabilité classée #1 par l\'OWASP depuis 2021, car 94% des applications testées présentent une forme de contrôle d\'accès défaillant.',
              points: 34
            }
          ]
        }
      }
    ]
  },
  {
    id: 'course-project-management',
    title: 'Gestion de Projet Agile & PMP : Méthodes Modernes',
    subtitle: 'Maîtrisez Scrum, Kanban, le framework SAFe et les fondamentaux du PMI pour piloter vos projets.',
    description: 'Formation complète sur les méthodologies de gestion de projets modernes. De Scrum à SAFe en passant par Kanban et les approches hybrides, devenez un chef de projet capable de livrer de la valeur en continu tout en gérant les risques, les parties prenantes et les budgets.',
    category: 'Gestion de Projet',
    level: 'Intermédiaire',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-6',
    instructorName: 'Nadia El Fassi',
    instructorAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'PMP Certified & Agile Coach Senior',
    durationHours: 20,
    rating: 4.83,
    reviewCount: 241,
    enrolledCount: 1320,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-01',
    learningOutcomes: [
      'Maîtriser le framework Scrum : rôles, cérémonies, artefacts',
      'Planifier et piloter un projet avec un Kanban Board optimisé',
      'Gérer les risques, le budget et les parties prenantes (PMBOK 7)',
      'Mettre en place un tableau de bord KPI pour le reporting exécutif',
      'Préparer la certification PMP et Scrum Master (PSM I)'
    ],
    prerequisites: [
      'Expérience de base dans un environnement professionnel',
      'Aucune certification préalable requise'
    ],
    modules: [
      {
        id: 'mod-pm-1',
        courseId: 'course-project-management',
        title: 'Module 1 : Framework Scrum & Cérémonies Agile',
        description: 'Rôles Scrum, Sprint Planning, Daily Standup, Sprint Review et Rétrospective.',
        order: 1,
        lessons: [
          {
            id: 'les-pm-1-1',
            moduleId: 'mod-pm-1',
            title: 'Les Rôles Scrum : Product Owner, Scrum Master, Dev Team',
            description: 'Responsabilités et interactions entre les trois piliers de l\'équipe Scrum.',
            durationMinutes: 22,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/9TycLR0TqFA',
            documentContent: `# Les Rôles dans le Framework Scrum\n\n## 1. Product Owner (PO)\n- Responsable de maximiser la **valeur** du produit\n- Gère et priorise le **Product Backlog**\n- Représente la voix du client et des parties prenantes\n- Prend les décisions business finales sur les fonctionnalités\n\n## 2. Scrum Master (SM)\n- Garant de l\'application correcte du framework Scrum\n- **Servant-Leader** : supprime les obstacles (impediments)\n- Coach l\'équipe vers l\'amélioration continue\n- Facilite toutes les cérémonies Scrum\n\n## 3. Équipe de Développement\n- **Auto-organisée** et **pluridisciplinaire**\n- Entre 3 et 9 membres idéalement\n- Responsable collectivement de la livraison de l\'incrément\n- Pas de sous-équipes ni de titres hiérarchiques internes`,
            order: 1
          },
          {
            id: 'les-pm-1-2',
            moduleId: 'mod-pm-1',
            title: 'Estimation Agile : Story Points, Planning Poker & Vélocité',
            description: 'Techniques d\'estimation collaborative pour prédire la capacité de livraison.',
            durationMinutes: 18,
            type: 'document',
            documentContent: `# Estimation Agile\n\n## Story Points vs Heures\nLes Story Points mesurent la **complexité relative** d\'une User Story, pas le temps.\n\n### Échelle de Fibonacci : 1, 2, 3, 5, 8, 13, 21\nLes grands écarts entre nombres forcent l\'équipe à trancher sur la complexité.\n\n## Planning Poker\n1. Le PO lit une User Story\n2. Chaque membre vote simultanément (cartes cachées)\n3. Révélation simultanée → Discussion si écart important\n4. Revoter jusqu\'à consensus\n\n## Vélocité\nMoyenne des Story Points complétés par Sprint sur les 3 derniers Sprints.\n\`\`\`\nSprint 1: 34 points | Sprint 2: 38 points | Sprint 3: 36 points\nVélocité moyenne = (34 + 38 + 36) / 3 = 36 points/sprint\n\`\`\``,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-pm-1',
          courseId: 'course-project-management',
          moduleId: 'mod-pm-1',
          title: 'Quiz : Framework Scrum & Rôles Agile',
          description: 'Vérifiez votre compréhension de Scrum et des cérémonies agile.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-pm-1',
              question: 'Quel rôle Scrum est responsable de prioriser le Product Backlog en fonction de la valeur business ?',
              options: [
                'Scrum Master',
                'Équipe de Développement',
                'Product Owner',
                'Stakeholder Manager'
              ],
              correctAnswerIndexes: [2],
              explanation: 'Le Product Owner (PO) est l\'unique responsable du Product Backlog. Il priorise les items selon la valeur business, les besoins clients et la stratégie produit.',
              points: 50
            },
            {
              id: 'q-pm-2',
              question: 'Quelle est la durée maximale recommandée d\'un Sprint dans le Guide Scrum officiel ?',
              options: [
                '1 semaine',
                '2 semaines',
                '1 mois',
                '3 mois'
              ],
              correctAnswerIndexes: [2],
              explanation: 'Le Guide Scrum 2020 indique qu\'un Sprint dure 1 mois maximum (4 semaines). En pratique, la majorité des équipes utilisent des Sprints de 2 semaines pour un feedback plus rapide.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-pm-2',
        courseId: 'course-project-management',
        title: 'Module 2 : Gestion des Risques & Reporting Exécutif',
        description: 'Identification, analyse et mitigation des risques. KPIs et tableau de bord de pilotage.',
        order: 2,
        lessons: [
          {
            id: 'les-pm-2-1',
            moduleId: 'mod-pm-2',
            title: 'Matrice des Risques et Plan de Mitigation',
            description: 'Probabilité x Impact, registre des risques et stratégies de réponse.',
            durationMinutes: 25,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/fWNDpzGcgM0',
            documentContent: `# Gestion des Risques Projet\n\n## Matrice Probabilité × Impact\n\n| Risque | Probabilité | Impact | Score | Stratégie |\n|--------|-------------|--------|-------|-----------|\n| Départ clé | Faible | Élevé | Moyen | Partage de connaissances |\n| Retard fournisseur | Moyenne | Élevé | Élevé | Fournisseur alternatif |\n| Bug critique | Élevée | Élevé | Critique | Tests automatisés |\n\n## Stratégies de Réponse\n1. **Éviter** : Éliminer le risque en changeant l\'approche\n2. **Transférer** : Assurance, contrats avec pénalités\n3. **Atténuer** : Réduire la probabilité ou l\'impact\n4. **Accepter** : Budget de réserve pour risques résiduels`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-nextjs-microservices',
    title: 'Architecture Next.js 15 & Microservices Cloud',
    subtitle: 'Concevez des applications SSR/RSC haute performance connectées à une architecture microservices résiliente.',
    description: 'Passez au niveau supérieur en architecture web moderne. Apprenez à exploiter les React Server Components, le streaming SSR, l’API Gateway, la communication événementielle et le déploiement multi-conteneurs pour des applications à fort trafic.',
    category: 'Développement Web',
    level: 'Avancé',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-1',
    instructorName: 'Dr. Yassine El Amrani',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Lead Architect & Professeur d’Ingénierie Logicielle',
    durationHours: 26,
    rating: 4.9,
    reviewCount: 189,
    enrolledCount: 840,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-05',
    learningOutcomes: [
      'Maîtriser les React Server Components (RSC) et Server Actions dans Next.js',
      'Concevoir une API Gateway et des microservices découplés',
      'Mettre en place le caching distribué avec Redis et la revalidation ISR',
      'Implémenter l’observabilité (logs structurés, traces OpenTelemetry)'
    ],
    prerequisites: [
      'Bonne maîtrise de React et TypeScript',
      'Notions de base sur les APIs REST et HTTP'
    ],
    modules: [
      {
        id: 'mod-next-1',
        courseId: 'course-nextjs-microservices',
        title: 'Module 1 : Server Components & Streaming SSR',
        description: 'Optimisation du rendu serveur, App Router et stratégies de cache.',
        order: 1,
        lessons: [
          {
            id: 'les-next-1-1',
            moduleId: 'mod-next-1',
            title: 'App Router, RSC et Frontières Client/Serveur',
            description: 'Comprendre quand exécuter le code côté serveur ou client pour minimiser le bundle JS.',
            durationMinutes: 24,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk',
            documentContent: `# React Server Components & App Router\n\n## Principes Clés\n- Par défaut, les composants dans \`app/\` sont des **Server Components**.\n- Utilisez \`'use client'\` uniquement aux feuilles de l’arbre nécessitant de l’interactivité (\`useState\`, \`useEffect\`, événements).\n- Les accès bases de données et secrets restent strictement côté serveur.`,
            order: 1
          },
          {
            id: 'les-next-1-2',
            moduleId: 'mod-next-1',
            title: 'Stratégies de Caching & Revalidation (ISR)',
            description: 'Gérer le cache statique, dynamique et la revalidation par tags.',
            durationMinutes: 20,
            type: 'document',
            documentContent: `# Caching & Revalidation\n\n- **Static Rendering** : Généré au build.\n- **Dynamic Rendering** : Évalué à chaque requête.\n- **revalidateTag('courses')** : Invalide précisément les données modifiées après une mutation.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-next-1',
          courseId: 'course-nextjs-microservices',
          moduleId: 'mod-next-1',
          title: 'Quiz : Architecture Next.js & RSC',
          description: 'Validez vos acquis sur les Server Components et le caching.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-next-1',
              question: 'Quel est l’avantage principal des React Server Components (RSC) ?',
              options: [
                'Ils remplacent complètement le CSS',
                'Ils s’exécutent uniquement côté serveur sans envoyer leur code JS au navigateur',
                'Ils désactivent le routage côté client',
                'Ils nécessitent Redux obligatoirement'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Les RSC sont rendus côté serveur et leur JavaScript n’est pas inclus dans le bundle client, réduisant la taille et améliorant le temps de chargement.',
              points: 50
            },
            {
              id: 'q-next-2',
              question: 'Quelle directive marque un composant comme Client Component ?',
              options: [
                "'use server'",
                "'use strict'",
                "'use client'",
                "'use browser'"
              ],
              correctAnswerIndexes: [2],
              explanation: "La directive 'use client' en haut du fichier indique à Next.js que le composant et ses imports peuvent s'exécuter dans le navigateur.",
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-next-2',
        courseId: 'course-nextjs-microservices',
        title: 'Module 2 : Communication Microservices & Résilience',
        description: 'Patterns Circuit Breaker, files de messages et API Gateway.',
        order: 2,
        lessons: [
          {
            id: 'les-next-2-1',
            moduleId: 'mod-next-2',
            title: 'Patterns de Résilience : Retry, Timeout & Circuit Breaker',
            description: 'Éviter les pannes en cascade dans un système distribué.',
            durationMinutes: 22,
            type: 'document',
            documentContent: `# Résilience des Microservices\n\n1. **Timeouts stricts** sur chaque appel réseau.\n2. **Retry avec Exponential Backoff + Jitter**.\n3. **Circuit Breaker** : coupe temporairement les appels vers un service défaillant.`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-devops-docker-k8s',
    title: 'DevOps, Docker & Kubernetes en Production',
    subtitle: 'Automatisez vos builds, conteneurisez vos services et orchestrez vos déploiements à grande échelle.',
    description: 'Apprenez les pratiques DevOps indispensables en entreprise : création d’images Docker multi-étapes optimisées, orchestration avec Kubernetes (Pods, Deployments, Services, Ingress) et pipelines CI/CD automatisés avec GitHub Actions.',
    category: 'Développement Web',
    level: 'Intermédiaire',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-1',
    instructorName: 'Dr. Yassine El Amrani',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Lead Architect & Professeur d’Ingénierie Logicielle',
    durationHours: 21,
    rating: 4.85,
    reviewCount: 274,
    enrolledCount: 1150,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-08',
    learningOutcomes: [
      'Rédiger des Dockerfiles multi-étapes légers et sécurisés',
      'Orchestrer une stack complète avec Docker Compose',
      'Déployer et scaler des applications sur Kubernetes (YAML, Helm)',
      'Construire des pipelines CI/CD complets avec tests et déploiement continu'
    ],
    prerequisites: [
      'Connaissance de base de la ligne de commande Linux',
      'Notions de développement web backend ou frontend'
    ],
    modules: [
      {
        id: 'mod-devops-1',
        courseId: 'course-devops-docker-k8s',
        title: 'Module 1 : Maîtrise de Docker & Conteneurisation',
        description: 'Images, conteneurs, volumes, réseaux et builds multi-étapes.',
        order: 1,
        lessons: [
          {
            id: 'les-devops-1-1',
            moduleId: 'mod-devops-1',
            title: 'Dockerfiles Multi-Étapes & Optimisation de Sécurité',
            description: 'Réduire la taille des images de 1 Go à moins de 100 Mo.',
            durationMinutes: 26,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/fqMOX6JJhGo',
            documentContent: `# Docker Multi-Stage Builds\n\n- Séparez l’étape de compilation (\`builder\`) de l’image d’exécution (\`alpine\` ou \`distroless\`).\n- Exécutez toujours le conteneur avec un utilisateur non-root (\`USER node\`).`,
            order: 1
          },
          {
            id: 'les-devops-1-2',
            moduleId: 'mod-devops-1',
            title: 'Docker Compose pour Environnements Locaux',
            description: 'Connecter application, base de données PostgreSQL et cache Redis.',
            durationMinutes: 19,
            type: 'document',
            documentContent: `# Docker Compose\n\nUtilisez \`healthcheck\` et \`depends_on: condition: service_healthy\` pour démarrer vos services dans le bon ordre.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-devops-1',
          courseId: 'course-devops-docker-k8s',
          moduleId: 'mod-devops-1',
          title: 'Quiz : Conteneurisation Docker',
          description: 'Testez vos connaissances sur les images et conteneurs Docker.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-devops-1',
              question: 'Quel est le principal bénéfice d’un Dockerfile multi-étapes (multi-stage) ?',
              options: [
                'Augmenter la taille de l’image finale',
                'Exclure les outils de build de l’image finale pour la rendre plus légère et sécurisée',
                'Exécuter plusieurs systèmes d’exploitation en parallèle',
                'Supprimer le besoin de réseau'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Le multi-stage permet de compiler dans une image complète puis de ne copier que les artefacts nécessaires dans une image minimale.',
              points: 50
            },
            {
              id: 'q-devops-2',
              question: 'Dans Kubernetes, quelle ressource gère les réplicas et les mises à jour sans interruption (rolling updates) ?',
              options: [
                'ConfigMap',
                'Secret',
                'Deployment',
                'PersistentVolume'
              ],
              correctAnswerIndexes: [2],
              explanation: 'Un Deployment gère un ReplicaSet et orchestre les mises à jour progressives (rolling updates) et rollbacks.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-devops-2',
        courseId: 'course-devops-docker-k8s',
        title: 'Module 2 : Kubernetes & CI/CD Automatisé',
        description: 'Déploiement sur cluster Kubernetes et workflows GitHub Actions.',
        order: 2,
        lessons: [
          {
            id: 'les-devops-2-1',
            moduleId: 'mod-devops-2',
            title: 'Pods, Deployments, Services & Ingress',
            description: 'Comprendre les objets fondamentaux d’un cluster Kubernetes.',
            durationMinutes: 28,
            type: 'document',
            documentContent: `# Objets Kubernetes Essentiels\n\n- **Pod** : Plus petite unité déployable.\n- **Service** : Point d’accès réseau stable vers un ensemble de Pods.\n- **Ingress** : Routage HTTP/HTTPS externe vers les Services internes.`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-deep-learning-pytorch',
    title: 'Deep Learning & Vision par Ordinateur avec PyTorch',
    subtitle: 'Construisez, entraînez et déployez des réseaux de neurones convolutifs (CNN) et Vision Transformers.',
    description: 'Plongez au cœur du Deep Learning moderne avec PyTorch. De la rétropropagation aux architectures ResNet et Vision Transformers, vous apprendrez à préparer des datasets d’images, éviter le surapprentissage et déployer vos modèles en production.',
    category: 'Intelligence Artificielle',
    level: 'Avancé',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-2',
    instructorName: 'Fatima-Zahra Bennani',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Senior AI Specialist & Chercheuse en NLP',
    durationHours: 28,
    rating: 4.95,
    reviewCount: 210,
    enrolledCount: 920,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-10',
    learningOutcomes: [
      'Manipuler les tenseurs PyTorch et le graphe de calcul automatique (Autograd)',
      'Concevoir et entraîner des réseaux CNN pour la classification et détection d’objets',
      'Appliquer le Transfer Learning et le Fine-Tuning sur des modèles pré-entraînés',
      'Exporter et servir un modèle PyTorch via ONNX et FastAPI'
    ],
    prerequisites: [
      'Maîtrise de Python et notions d’algèbre linéaire',
      'Connaissance de base en Machine Learning'
    ],
    modules: [
      {
        id: 'mod-dl-1',
        courseId: 'course-deep-learning-pytorch',
        title: 'Module 1 : Fondamentaux PyTorch & Autograd',
        description: 'Tenseurs GPU, boucle d’entraînement et fonctions de perte.',
        order: 1,
        lessons: [
          {
            id: 'les-dl-1-1',
            moduleId: 'mod-dl-1',
            title: 'Tenseurs, GPU et Différenciation Automatique',
            description: 'Comprendre Autograd et écrire une boucle d’entraînement propre.',
            durationMinutes: 25,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/V_xro1bcAuA',
            documentContent: `# Fondamentaux PyTorch\n\n## Boucle d'entraînement standard\n1. \`optimizer.zero_grad()\`\n2. \`outputs = model(inputs)\`\n3. \`loss = criterion(outputs, labels)\`\n4. \`loss.backward()\`\n5. \`optimizer.step()\``,
            order: 1
          },
          {
            id: 'les-dl-1-2',
            moduleId: 'mod-dl-1',
            title: 'Convolutions (CNN) & Transfer Learning',
            description: 'Réutiliser ResNet et EfficientNet sur vos propres données.',
            durationMinutes: 22,
            type: 'document',
            documentContent: `# Transfer Learning\n\nGeler les couches convolutives initiales et ré-entraîner la tête de classification permet d’obtenir d’excellents résultats même avec peu d’images.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-dl-1',
          courseId: 'course-deep-learning-pytorch',
          moduleId: 'mod-dl-1',
          title: 'Quiz : PyTorch & Réseaux de Neurones',
          description: 'Vérifiez votre maîtrise de la boucle d’entraînement PyTorch.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-dl-1',
              question: 'Pourquoi appelle-t-on optimizer.zero_grad() avant loss.backward() ?',
              options: [
                'Pour réinitialiser les poids du modèle à zéro',
                'Pour éviter que les gradients ne s’accumulent d’une itération à l’autre',
                'Pour libérer toute la mémoire du GPU',
                'Pour convertir le modèle en ONNX'
              ],
              correctAnswerIndexes: [1],
              explanation: 'PyTorch accumule les gradients par défaut dans .grad ; zero_grad() les remet à zéro avant chaque nouveau calcul.',
              points: 50
            },
            {
              id: 'q-dl-2',
              question: 'Quel technique permet de réutiliser un modèle pré-entraîné sur ImageNet pour une nouvelle tâche ?',
              options: [
                'Overfitting',
                'Transfer Learning',
                'One-Hot Encoding',
                'Grid Search'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Le Transfer Learning réutilise les représentations apprises sur un grand jeu de données pour accélérer et améliorer l’apprentissage sur une tâche cible.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-dl-2',
        courseId: 'course-deep-learning-pytorch',
        title: 'Module 2 : Déploiement & Inférence Rapide',
        description: 'Quantification, export ONNX et API d’inférence.',
        order: 2,
        lessons: [
          {
            id: 'les-dl-2-1',
            moduleId: 'mod-dl-2',
            title: 'Export ONNX et Service avec FastAPI',
            description: 'Passer du notebook Jupyter à une API de production.',
            durationMinutes: 20,
            type: 'document',
            documentContent: `# Déploiement de Modèles\n\nUtilisez \`model.eval()\` et \`torch.no_grad()\` lors de l’inférence pour désactiver Dropout/BatchNorm training mode et économiser la mémoire.`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-sql-bi-powerbi',
    title: 'SQL Avancé, Modélisation & Business Intelligence (Power BI)',
    subtitle: 'Transformez vos données brutes en tableaux de bord décisionnels interactifs et requêtes SQL performantes.',
    description: 'Devenez autonome sur l’analyse de données en entreprise. Apprenez le SQL analytique (Window Functions, CTE, optimisation d’index), la modélisation en étoile et la création de rapports Power BI avec DAX.',
    category: 'Data Science',
    level: 'Débutant',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-4',
    instructorName: 'Dr. Salma Chraibi',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Data Scientist Senior & Experte en Machine Learning',
    durationHours: 16,
    rating: 4.88,
    reviewCount: 312,
    enrolledCount: 1580,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-12',
    learningOutcomes: [
      'Écrire des requêtes SQL complexes avec JOIN, CTE et Window Functions',
      'Concevoir un modèle dimensionnel en étoile (Star Schema)',
      'Créer des mesures DAX dynamiques dans Power BI',
      'Construire des tableaux de bord exécutifs clairs et actionnables'
    ],
    prerequisites: [
      'Aucun prérequis technique strict ; familiarité avec Excel appréciée'
    ],
    modules: [
      {
        id: 'mod-sql-1',
        courseId: 'course-sql-bi-powerbi',
        title: 'Module 1 : SQL Analytique & Agrégations',
        description: 'Requêtes multi-tables, sous-requêtes, CTE et fonctions de fenêtrage.',
        order: 1,
        lessons: [
          {
            id: 'les-sql-1-1',
            moduleId: 'mod-sql-1',
            title: 'Jointures, GROUP BY et CTE (WITH)',
            description: 'Structurer des requêtes lisibles et maintenables.',
            durationMinutes: 21,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/HXV3zeQKqGY',
            documentContent: `# SQL Analytique\n\nLes **CTE (Common Table Expressions)** avec \`WITH\` permettent de découper une requête complexe en étapes logiques lisibles.`,
            order: 1
          },
          {
            id: 'les-sql-1-2',
            moduleId: 'mod-sql-1',
            title: 'Window Functions : RANK(), ROW_NUMBER() et OVER()',
            description: 'Calculer des classements et cumuls sans perdre le détail des lignes.',
            durationMinutes: 18,
            type: 'document',
            documentContent: `# Fonctions de Fenêtrage\n\n\`\`\`sql\nSELECT client_id, montant,\n  SUM(montant) OVER (PARTITION BY client_id ORDER BY date_commande) AS cumul\nFROM commandes;\n\`\`\``,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-sql-1',
          courseId: 'course-sql-bi-powerbi',
          moduleId: 'mod-sql-1',
          title: 'Quiz : SQL & Modélisation BI',
          description: 'Évaluez vos compétences en requêtage SQL analytique.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-sql-1',
              question: 'Quelle clause SQL permet de définir une fonction de fenêtrage (Window Function) ?',
              options: [
                'HAVING',
                'OVER',
                'UNION',
                'DISTINCT'
              ],
              correctAnswerIndexes: [1],
              explanation: 'La clause OVER (avec PARTITION BY / ORDER BY optionnels) définit la fenêtre de lignes sur laquelle la fonction s’applique.',
              points: 50
            },
            {
              id: 'q-sql-2',
              question: 'Dans un schéma en étoile (Star Schema), que contient la table centrale ?',
              options: [
                'Les dimensions descriptives uniquement',
                'Les faits et métriques quantitatives (ventes, quantités)',
                'Les logs système',
                'Les mots de passe utilisateurs'
              ],
              correctAnswerIndexes: [1],
              explanation: 'La table de faits (Fact Table) au centre stocke les événements mesurables et les clés étrangères vers les tables de dimensions.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-sql-2',
        courseId: 'course-sql-bi-powerbi',
        title: 'Module 2 : Power BI, Power Query & DAX',
        description: 'Nettoyage ETL, modélisation et dataviz efficace.',
        order: 2,
        lessons: [
          {
            id: 'les-sql-2-1',
            moduleId: 'mod-sql-2',
            title: 'Mesures DAX essentielles : CALCULATE & Time Intelligence',
            description: 'Comparer les performances N vs N-1 en un clic.',
            durationMinutes: 23,
            type: 'document',
            documentContent: `# DAX Essentiel\n\n\`CALCULATE\` est la fonction la plus importante de DAX : elle modifie le contexte de filtre avant d’évaluer une expression.`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-design-systems-figma',
    title: 'Design Systems Scalables & Accessibilité WCAG avec Figma',
    subtitle: 'Créez des bibliothèques de composants modulaires, Design Tokens et interfaces inclusives.',
    description: 'Apprenez à bâtir un Design System complet prêt pour la production : variables Figma, Design Tokens, composants avec Auto Layout, variantes avancées, documentation pour les développeurs et audit d’accessibilité WCAG 2.2.',
    category: 'Design & UX',
    level: 'Intermédiaire',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-3',
    instructorName: 'Karim Tazi',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Head of Product Design & Design System Lead',
    durationHours: 17,
    rating: 4.92,
    reviewCount: 195,
    enrolledCount: 890,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-14',
    learningOutcomes: [
      'Structurer des Design Tokens (couleurs, typographie, espacements, modes clair/sombre)',
      'Maîtriser Auto Layout, Component Properties et Variants dans Figma',
      'Garantir le contraste et la navigation clavier selon WCAG 2.2 AA',
      'Collaborer efficacement avec les développeurs via Dev Mode'
    ],
    prerequisites: [
      'Connaissances de base de Figma',
      'Notions d’UI Design'
    ],
    modules: [
      {
        id: 'mod-dsys-1',
        courseId: 'course-design-systems-figma',
        title: 'Module 1 : Design Tokens & Architecture de Composants',
        description: 'Variables Figma, nommage sémantique et composants réutilisables.',
        order: 1,
        lessons: [
          {
            id: 'les-dsys-1-1',
            moduleId: 'mod-dsys-1',
            title: 'Tokens Primitifs vs Tokens Sémantiques',
            description: 'Organiser vos couleurs et espacements pour supporter le Dark Mode sans effort.',
            durationMinutes: 20,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/FTFaQWZBqQ8',
            documentContent: `# Design Tokens\n\n- **Primitifs** : \`blue-600: #4F46E5\`\n- **Sémantiques** : \`color-bg-primary: {blue-600}\`\nCette séparation permet de changer de thème sans modifier les composants.`,
            order: 1
          },
          {
            id: 'les-dsys-1-2',
            moduleId: 'mod-dsys-1',
            title: 'Accessibilité WCAG 2.2 : Contrastes & Focus States',
            description: 'Concevoir des interfaces utilisables par tous.',
            durationMinutes: 17,
            type: 'document',
            documentContent: `# Accessibilité UI\n\n- Ratio de contraste minimal **4.5:1** pour le texte normal (niveau AA).\n- Toujours prévoir un état \`focus-visible\` clair pour la navigation au clavier.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-dsys-1',
          courseId: 'course-design-systems-figma',
          moduleId: 'mod-dsys-1',
          title: 'Quiz : Design Systems & Accessibilité',
          description: 'Testez vos connaissances sur les tokens et WCAG.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-dsys-1',
              question: 'Quel est le ratio de contraste minimum recommandé par WCAG AA pour un texte normal ?',
              options: [
                '2.0 : 1',
                '3.0 : 1',
                '4.5 : 1',
                '10.0 : 1'
              ],
              correctAnswerIndexes: [2],
              explanation: 'Le critère WCAG 2.2 niveau AA exige un contraste d’au moins 4.5:1 pour le texte courant.',
              points: 50
            },
            {
              id: 'q-dsys-2',
              question: 'Pourquoi utilise-t-on des tokens sémantiques plutôt que des valeurs hexadécimales directes ?',
              options: [
                'Pour alourdir les fichiers CSS',
                'Pour faciliter la maintenance et le support multi-thèmes (ex. Dark Mode)',
                'Pour empêcher l’utilisation d’Auto Layout',
                'Pour supprimer les composants'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Les tokens sémantiques décrivent l’intention d’usage et permettent de re-thémer l’interface globalement.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-dsys-2',
        courseId: 'course-design-systems-figma',
        title: 'Module 2 : Handoff & Gouvernance du Design System',
        description: 'Documentation, versioning et collaboration Design/Dev.',
        order: 2,
        lessons: [
          {
            id: 'les-dsys-2-1',
            moduleId: 'mod-dsys-2',
            title: 'Documenter et Versionner un Design System',
            description: 'Bonnes pratiques pour faire adopter le système par toute l’équipe.',
            durationMinutes: 18,
            type: 'document',
            documentContent: `# Gouvernance\n\nDocumentez le **Quand utiliser / Quand ne pas utiliser** pour chaque composant et maintenez un changelog clair.`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-cloud-security-devsecops',
    title: 'Sécurité Cloud AWS/Azure & Pipelines DevSecOps',
    subtitle: 'Sécurisez vos infrastructures cloud, gérez l’IAM au moindre privilège et intégrez le SAST/DAST en CI/CD.',
    description: 'Maîtrisez la sécurité des environnements cloud modernes. Apprenez à configurer IAM, VPC, chiffrement KMS, détection de vulnérabilités dans les conteneurs (Trivy) et automatisation des contrôles de sécurité dans vos pipelines CI/CD.',
    category: 'Cybersécurité',
    level: 'Avancé',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-5',
    instructorName: 'Omar Benali',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Expert Cybersécurité & Ethical Hacker Certifié CEH',
    durationHours: 23,
    rating: 4.91,
    reviewCount: 168,
    enrolledCount: 710,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-16',
    learningOutcomes: [
      'Appliquer le principe du moindre privilège avec IAM et Zero Trust',
      'Sécuriser les réseaux cloud (VPC, Security Groups, WAF)',
      'Intégrer des scanners SAST, SCA et conteneurs dans la CI/CD',
      'Gérer les secrets et certificats avec KMS et Vault'
    ],
    prerequisites: [
      'Notions de réseaux TCP/IP et d’administration Linux',
      'Expérience de base avec Docker ou un fournisseur cloud'
    ],
    modules: [
      {
        id: 'mod-secops-1',
        courseId: 'course-cloud-security-devsecops',
        title: 'Module 1 : IAM, Zero Trust & Sécurité Réseau Cloud',
        description: 'Contrôle d’accès, segmentation réseau et chiffrement des données.',
        order: 1,
        lessons: [
          {
            id: 'les-secops-1-1',
            moduleId: 'mod-secops-1',
            title: 'Principe du Moindre Privilège & Architecture Zero Trust',
            description: 'Éviter les permissions trop larges et sécuriser chaque appel inter-services.',
            durationMinutes: 24,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/inWWhr5tnEA',
            documentContent: `# Zero Trust & IAM\n\n- **Never trust, always verify** : authentifiez et autorisez chaque requête.\n- Préférez les rôles temporaires (STS / OIDC) aux clés d’accès statiques.`,
            order: 1
          },
          {
            id: 'les-secops-1-2',
            moduleId: 'mod-secops-1',
            title: 'Scanners DevSecOps : SAST, DAST et Trivy',
            description: 'Détecter les CVE et fuites de secrets avant la mise en production.',
            durationMinutes: 21,
            type: 'document',
            documentContent: `# Shift-Left Security\n\n1. **Secret Scanning** en pre-commit.\n2. **SAST & SCA** sur chaque Pull Request.\n3. **Container Scanning** (Trivy) avant le push vers le registre.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-secops-1',
          courseId: 'course-cloud-security-devsecops',
          moduleId: 'mod-secops-1',
          title: 'Quiz : Cloud Security & DevSecOps',
          description: 'Validez vos acquis sur IAM et l’automatisation sécurité.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-secops-1',
              question: 'Que signifie l’approche "Shift-Left" en DevSecOps ?',
              options: [
                'Déplacer les serveurs vers la zone géographique Ouest',
                'Intégrer les contrôles de sécurité le plus tôt possible dans le cycle de développement',
                'Désactiver les pare-feux en environnement de test',
                'Confier toute la sécurité uniquement à l’équipe support'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Shift-Left consiste à détecter et corriger les vulnérabilités dès la phase de code et de CI, avant la production.',
              points: 50
            },
            {
              id: 'q-secops-2',
              question: 'Quelle pratique IAM est recommandée pour les pipelines CI/CD accédant au cloud ?',
              options: [
                'Partager un compte administrateur root',
                'Commiter les clés AWS dans le dépôt Git',
                'Utiliser des jetons temporaires via OIDC avec des permissions minimales',
                'Désactiver l’authentification MFA'
              ],
              correctAnswerIndexes: [2],
              explanation: 'OIDC génère des identifiants éphémères à durée limitée sans stocker de secrets statiques longue durée.',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-secops-2',
        courseId: 'course-cloud-security-devsecops',
        title: 'Module 2 : Réponse aux Incidents & Monitoring',
        description: 'Logs d’audit, alertes et plan de remédiation.',
        order: 2,
        lessons: [
          {
            id: 'les-secops-2-1',
            moduleId: 'mod-secops-2',
            title: 'Audit Logs, SIEM et Détection d’Anomalies',
            description: 'Centraliser CloudTrail et automatiser les alertes critiques.',
            durationMinutes: 19,
            type: 'document',
            documentContent: `# Observabilité Sécurité\n\nActivez les logs d’audit immuables et configurez des alertes sur toute modification IAM ou exposition publique de bucket.`,
            order: 1
          }
        ]
      }
    ]
  },
  {
    id: 'course-product-management-okrs',
    title: 'Product Management, Discovery & Stratégie OKR',
    subtitle: 'Identifiez les vrais besoins utilisateurs, priorisez votre roadmap et mesurez l’impact produit.',
    description: 'Apprenez le métier de Product Manager de bout en bout : entretiens utilisateurs (Product Discovery), tests d’hypothèses, frameworks de priorisation (RICE, MoSCoW), rédaction de PRDs clairs et alignement d’équipe avec les OKRs.',
    category: 'Gestion de Projet',
    level: 'Débutant',
    language: 'Français',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    instructorId: 'inst-6',
    instructorName: 'Nadia El Fassi',
    instructorAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'PMP Certified & Agile Coach Senior',
    durationHours: 14,
    rating: 4.86,
    reviewCount: 228,
    enrolledCount: 1090,
    isPublished: true,
    certificateAvailable: true,
    createdAt: '2026-04-18',
    learningOutcomes: [
      'Mener des entretiens de Product Discovery sans biaiser les utilisateurs',
      'Prioriser efficacement avec les méthodes RICE et Impact/Effort',
      'Définir des OKRs orientés résultats (Outcomes) plutôt que fonctionnalités (Outputs)',
      'Rédiger des User Stories et Product Requirements Documents (PRD) actionnables'
    ],
    prerequisites: [
      'Aucun prérequis technique ; ouvert aux profils business, tech et design'
    ],
    modules: [
      {
        id: 'mod-prod-1',
        courseId: 'course-product-management-okrs',
        title: 'Module 1 : Product Discovery & Priorisation',
        description: 'Comprendre les problèmes utilisateurs avant de construire des solutions.',
        order: 1,
        lessons: [
          {
            id: 'les-prod-1-1',
            moduleId: 'mod-prod-1',
            title: 'Opportunity Solution Tree & Entretiens Utilisateurs',
            description: 'Cartographier les opportunités et valider les hypothèses rapidement.',
            durationMinutes: 20,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/9TycLR0TqFA',
            documentContent: `# Product Discovery\n\nNe demandez pas aux utilisateurs *« voulez-vous cette fonctionnalité ? »* ; explorez leurs comportements passés et leurs frictions réelles.`,
            order: 1
          },
          {
            id: 'les-prod-1-2',
            moduleId: 'mod-prod-1',
            title: 'Priorisation RICE & Stratégie OKR',
            description: 'Évaluer Reach, Impact, Confidence et Effort pour arbitrer la roadmap.',
            durationMinutes: 16,
            type: 'document',
            documentContent: `# Score RICE & OKR\n\n\`RICE = (Reach × Impact × Confidence) / Effort\`\n\nUn bon **OKR** combine un *Objectif* inspirant et des *Key Results* mesurables centrés sur l’impact utilisateur.`,
            order: 2
          }
        ],
        quiz: {
          id: 'quiz-prod-1',
          courseId: 'course-product-management-okrs',
          moduleId: 'mod-prod-1',
          title: 'Quiz : Product Management & OKR',
          description: 'Vérifiez votre compréhension de la discovery et de la priorisation.',
          passingScorePercentage: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              id: 'q-prod-1',
              question: 'Dans le framework RICE, que représente la lettre "C" ?',
              options: [
                'Cost (Coût)',
                'Confidence (Niveau de confiance dans les estimations)',
                'Customer (Client)',
                'Compliance (Conformité)'
              ],
              correctAnswerIndexes: [1],
              explanation: 'RICE signifie Reach, Impact, Confidence et Effort. Confidence pondère le score selon la fiabilité des données disponibles.',
              points: 50
            },
            {
              id: 'q-prod-2',
              question: 'Quelle est la caractéristique d’un bon Key Result (KR) dans un OKR ?',
              options: [
                'Une liste de tâches techniques à exécuter',
                'Un résultat mesurable reflétant un changement de comportement ou de valeur',
                'Une phrase vague sans chiffre',
                'Un budget annuel fixe'
              ],
              correctAnswerIndexes: [1],
              explanation: 'Un Key Result mesure un Outcome (résultat chiffré, ex. taux de rétention +15%) et non un simple Output (livrer une feature).',
              points: 50
            }
          ]
        }
      },
      {
        id: 'mod-prod-2',
        courseId: 'course-product-management-okrs',
        title: 'Module 2 : Roadmap, Lancement & Métriques Produit',
        description: 'Suivre l’adoption, la rétention et itérer après le lancement.',
        order: 2,
        lessons: [
          {
            id: 'les-prod-2-1',
            moduleId: 'mod-prod-2',
            title: 'North Star Metric & Boucles de Rétroaction',
            description: 'Aligner toute l’entreprise sur la valeur délivrée à long terme.',
            durationMinutes: 18,
            type: 'document',
            documentContent: `# Métriques Produit\n\nSuivez l’acquisition, l’activation, la rétention et la **North Star Metric** pour piloter vos décisions produit.`,
            order: 1
          }
        ]
      }
    ]
  }
];

// Pre-seeded progress for the initial learner to showcase interactive state immediately!
export const initialLearnerProgress: Record<string, import('../types').LearnerProgress> = {
  'course-react-fullstack': {
    courseId: 'course-react-fullstack',
    enrolledAt: '2026-02-12T10:00:00Z',
    completedLessonIds: ['les-1-1', 'les-1-2'],
    quizAttempts: {
      'quiz-mod-1': {
        quizId: 'quiz-mod-1',
        attemptDate: '2026-02-12T14:30:00Z',
        scorePercentage: 100,
        totalPoints: 60,
        earnedPoints: 60,
        passed: true,
        userAnswers: {
          'q1-1': [1],
          'q1-2': [2],
          'q1-3': [2]
        }
      }
    },
    lastActiveLessonId: 'les-1-3'
  }
};
