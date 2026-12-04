# Module 1 — Le génie logiciel

## Introduction au génie logiciel (complété)
- Le problème fondamental : pourquoi le logiciel est difficile (rapport CHAOS, SAAQclic)
- Définition du GL : programmer vs faire du génie logiciel
- Complexité essentielle vs accidentelle (Fred Brooks, *No Silver Bullet*)
- Présentation de la structure du cours (les six modules)

## Histoire du GL (complété)

### Quelques livres et articles fameux référencés
- *The Mythical Man-Month* (Fred Brooks)
- *The Pragmatic Programmer* (Hunt, Thomas)
- *Clean Code* (Robert Martin)
- *Design Patterns* (Gang of Four)
- *No Silver Bullet* (Fred Brooks)
- *Programming as Theory Building* (Peter Naur)

### Les années 40 à mi-60 : l'ère pré-GL
- ENIAC et les premiers ordinateurs
- Premiers assembleurs et compilateurs
- FORTRAN, LISP, ALGOL et COBOL
- Premiers OS

### Les années 60 et 70 : la crise logicielle et la naissance du GL
- Conférence NATO (crise du logiciel)
- Programmation structurée (Dijkstra)
- Modèle en cascade (waterfall)
- Modèle relationnel (Edgar Codd)
- Modèle en spirale (Barry Boehm)
- *The Mythical Man-Month* et la loi de Brooks
- *No Silver Bullet*
- Unix et C

### Les années 80 : l'ère des abstractions, du PC et du GUI
- OOP et C++
- GUI et programmation événementielle (Macintosh, Windows)
- Standardisation de la stack de networking (TCP/IP)

### Les années 90 : la naissance du web
- Web (Tim Berners-Lee)
- JavaScript
- Java
- Python (Guido van Rossum)
- Open source, Linux (Linus Torvalds)
- Design patterns (Gang of Four)
- UML
- Extreme Programming (Kent Beck)
- *The Pragmatic Programmer* et le principe DRY

### Les années 00 : l'ère de l'agilité
- Manifeste Agile (Snowbird 2001)
- Scrum, Kanban
- Web 2.0
- AWS (2006)
- GitHub (2008)

### Les années 10 : l'ère du cloud et du DevOps
- CI/CD
- Microservices
- Docker, Kubernetes
- Serverless

### Les années 20 : l'ère de l'IA
- LLM, GitHub Copilot, ChatGPT, Claude Code

# Module 2 - Concevoir un programme correct

## Introduction (complété)
- *Programming as Theory Building* (Peter Naur) : programmer comme construction d'une théorie / d'un modèle mental
- Fil conducteur du module : les outils pour formaliser, vérifier et préserver cette théorie

## Survol rapide de la programmation (complété)
- Structures de données (listes, ensembles, dictionnaires)
- Complexité algorithmique (Big O, Two Sum, recherche binaire)
- Paradigmes de programmation :
  - Impératif/procédural (Fortran, C, programmation structurée de Dijkstra)
  - Orienté-objet (Simula, Smalltalk/Alan Kay, encapsulation/héritage/polymorphisme)
  - Fonctionnel (lambda calcul, Lisp/McCarthy, Haskell, Erlang, immutabilité, fonctions d'ordre supérieur)
  - Langages multi-paradigmes (Python, tendance moderne)
- Types : compilé vs interprété, statique vs dynamique, fort vs faible,
  type hints Python/mypy, lien avec les schémas JSON et SQL

## Concurrence et parallélisme (complété)

Section en cinq sous-sections, insérée entre la programmation et les tests
parce qu'elle introduit un vocabulaire matériel et système que le reste du
cours utilisait sans l'avoir jamais défini (coeur, processus, thread,
ordonnanceur).

### Pourquoi la concurrence (complété)
- La fin du repas gratuit (Herb Sutter, 2005)
- Loi de Moore (1965) et loi de Dennard (1974) : c'est la seconde qui s'est arrêtée en 2004
- Ce qu'est un coeur, avec une illustration des trois courbes divergentes
- La concurrence n'est pas le parallélisme (Rob Pike, 2012), et la filiation
  Newsqueak, Alef, Limbo, Go, depuis les CSP de Hoare
- Attendre n'est pas calculer, la distinction qui porte toute la section

### Processus et threads (complété)
- Programme contre processus, espace d'adressage, isolation par l'unité de gestion mémoire
- Une garantie récente : MS-DOS et Mac OS classique n'en avaient aucune
- Le coût de la communication entre processus, qui explique l'existence des threads
- Coûts mesurés : un processus vaut environ cinq threads, et le piège de
  `multiprocessing` en mode spawn
- Ordonnanceur, temps partagé, changement de contexte, préemption contre
  multitâche coopératif
- Le GIL mesuré : inutile pour calculer, décisif pour attendre
- Le free-threading (PEP 703) : mêmes fichiers, deux interpréteurs, et un
  compteur qui révèle un bogue que le verrou masquait depuis toujours

### Ce qui casse (complété)
- La condition de course disséquée sur le compteur : lire, augmenter, écrire,
  avec le cas correct puis le cas fautif en tableaux
- La combinatoire des entrelacements, et un ordonnanceur imprévisible mais pas
  aléatoire, ce qui explique qu'un test relancé mille fois ne prouve rien
- Le verrou, la section critique, Dijkstra et le sémaphore (1965), avec le
  coût mesuré : correct, et trois fois plus lent
- Le lien avec la transaction et l'isolation d'ACID (Jim Gray), posé dans les
  deux sens avec la section sur le stockage
- L'interblocage, le dîner des philosophes, une démonstration qui ne se
  termine jamais, et la règle de l'ordre des verrous
- Ce que les tests ne peuvent pas voir, puis Edward Lee : Ptolemy figé après
  quatre ans malgré 100 % de couverture, et la thèse de *The Problem with
  Threads*, pont vers « Ne pas partager »

### Ne pas partager (complété)
- S'il n'y a rien à protéger : retirer le partage fait disparaître verrous et
  interblocages ; le poste de travail et le passe, avec une figure
- Hoare et CSP (1978) : la condition de course ne peut même plus s'écrire
- Hewitt et les acteurs (1973) : boîte aux lettres, messages asynchrones
- Erlang : processus légers, let it crash, superviseurs, et les neuf neuf de
  l'AXD301 désavoués par Armstrong lui-même ; WhatsApp ; lien vers Kubernetes
- Go : la formule de Gerrand à la lettre, le compteur réécrit sans verrou, et
  trois réponses à Lee, encourager (Go), interdire (Erlang), prouver (Rust)
- QNX, l'angle canadien : un micronoyau où tout communique par messages,
  dans les mots de sa documentation
- Ne rien partager, ou ne partager que ce qui ne change pas : l'immutabilité
  du paradigme fonctionnel, Hickey, et multiprocessing.Queue en Python

### Ne jamais bloquer (complété)
- Le problème C10K (Dan Kegel, 1999) : le thread par client condamné par une
  division, et la boucle d'événements comme réponse
- En quoi la boucle diffère des threads : c'est le programme qui décide quand
  changer de casserole, le multitâche coopératif revenu dans un seul processus,
  avec une illustration (sonnette.svg) et un tableau processus, thread, boucle
- Node.js (Ryan Dahl, 2009) décrit par lui-même, la fonction de rappel, la pile
  JavaScript complète, et Node comme assemblage de V8, libuv et une trentaine
  de dépendances, avec les deux logos
- Regarder la boucle tourner dans la page : l'ordre 1, 2, 3, 4, microtâches et
  tâches, puis une boucle de deux secondes qui retarde une minuterie de 100 ms
- Le même code trois fois : fonctions de rappel, promesses (Liskov et Shrira
  1988, Promises/A+, ECMAScript 2015), puis async et await (F#, C# 5.0, PEP 492,
  ECMAScript 2017), trois blocs JavaScript exécutables
- asyncio (PEP 3156, 2012) avec le premier bloc Python exécutable de la
  section, uvloop et libuv, FastAPI et async def
- La limite : une boucle ne calcule pas plus vite, to_thread contre
  ProcessPoolExecutor mesurés, worker_threads de Node, et la règle complète qui
  referme la section
## Les tests (complété)
- Pourquoi tester : confronter le modèle mental (Naur) à la réalité
- Tests comme substitut partiel au compilateur en Python
- Le mécanisme de base : `assert`
- Pyramide des tests : unitaires, d'intégration, end-to-end
- pytest comme framework de test
- TDD (Test-Driven Development) : cycle Red-Green-Refactor (Kent Beck)
- Coverage (coverage.py, pytest-cov) et ses limites
- Fixtures : `@pytest.fixture`, scopes, yield/teardown, `conftest.py`
- Mocking : `monkeypatch` (setattr, setenv/delenv), mention de `unittest.mock`
- Property-based testing (Hypothesis) et lien avec le fuzzing
- Encart « Dans VS Code » (septembre 2026) : l'explorateur de tests, la
  configuration, le lancement, un bogue qu'on provoque soi-même, la couverture
  et le bouton de débogage ; cinq captures

## Le débogage (complété)

Section courte insérée entre les tests et le versioning (poids 25), née du
chantier des encarts « Dans VS Code » : le débogage n'avait aucune section.
- Le bogue a d'abord été un insecte : Edison, la mite du Mark II le 9 septembre
  1947 (Smithsonian), la photo du journal de bord
- Le print, ou l'aveu de tout le monde : le palindrome d'Ésope, Kernighan 1979,
  les trois limites du print, deux blocs exécutables
- Arrêter le temps : point d'arrêt, pile d'appels, pas à pas, pdb et
  breakpoint() (PEP 553), une session réelle, GDB et Stallman
- Le débogueur est une boucle interactive (REPL) arrêtée : ipdb via
  PYTHONBREAKPOINT, le notebook comme point d'arrêt permanent et son piège
- Dans VS Code : une facture avec TPS et TVQ (Revenu Québec) et un bogue dans
  la TVQ, la chasse pas à pas avec touches et boutons, points d'arrêt
  conditionnels et logpoints, la pile sur factorielle, le notebook dans
  l'éditeur ; six captures de l'auteur

## Le versioning avec git (complété)
- Problème fondamental du changement
- Histoire du versioning (SCCS → CVS → SVN → Git)
- Objets git (blobs, trees, commits), branches, merges, DAG
- Encart « Dans VS Code » (septembre 2026) : la vue de contrôle de source, la
  différence côte à côte, l'index et le commit, le Source Control Graph et la
  Timeline, la branche dans la barre d'état, le conflit et l'éditeur de
  fusion, GitLens et GitHub Pull Requests ; deux captures

## La gestion des dépendances (complété)
- Problème de la réutilisation et de la décomposition
- Sécurité de la chaîne d'approvisionnement
- Versionnement sémantique (SemVer)
- uv comme outil concret (bibliothèques, applications, venv, lock files)
- Encart « Dans VS Code » (septembre 2026) : la découverte du venv, le cas
  brisé avec le mauvais interpréteur puis la réparation ; deux captures

## L'intégration continue - CI (complété)
- Le problème : vérifications manuelles, "ça marche sur ma machine"
- Historique : Extreme Programming (Kent Beck), article de Martin Fowler (2006)
- Aparté sur YAML : syntaxe de base, pièges (indentation, types implicites)
- GitHub Actions : concepts (workflow, event, job, step, action, runner)
- Exemple concret : projet Python avec pytest, workflow CI, démo sur GitHub
- Au-delà des tests : linting (ruff), formatage, type checking (mypy), sécurité des dépendances
- Lien CI → CD (déploiement continu), renvoi au module 5

# Module 3 - Du programme au système

## Introduction : la complexité comme problème central (complété)
- Le passage du programme au système
- Complexité essentielle vs accidentelle (Brooks, *No Silver Bullet*)
- La gestion de la complexité comme fil conducteur
- Les principes fameux comme heuristiques (introduction, avec renvoi vers
  la page de référence transversale `content/docs/principes.md`)
- Les principes sont développés en profondeur dans les sections où ils
  sont le plus pertinents (dans ce module et les suivants)
- Renvoi vers l'applet de la pile technologique, dans la page des travaux
  notés : les quatre dimensions vues comme une suite de choix qui se
  contraignent

NOTE : revisiter les modules 1 et 2 pour y intégrer des références aux
principes pertinents (ex: DRY dans la gestion des dépendances, etc.)

NOTE : définir les termes SRE (Site Reliability Engineer) et SWE (Software
Engineer) quelque part dans le cours (probablement module 5 ou module 1)

## Architecture et modularité (complété)
- Introduction : pourquoi découper ?
- Parnas et l'information hiding (1972)
  - Exemple KWIC (Key Word In Context) reproduit en Python
  - Deux décompositions comparées : par flux vs par information hiding
  - Principe : Separation of Concerns
- Couplage et cohésion
  - Définitions avec exemples Python
  - Lien avec DRY : la duplication comme symptôme de mauvais découpage
- SOLID (principes de conception OO)
  - Focus sur S (Single Responsibility) et D (Dependency Inversion)
  - Les autres (O, L, I) traités plus brièvement
  - Perspective critique : lien avec YAGNI
- Dessiner une conception : UML
  - Les Three Amigos (1994-1995), l'adoption par l'OMG (1997), les trois usages selon Fowler (2003) : seule l'esquisse a survécu
  - Le diagramme de classes de l'exemple `OrderService` (interface, réalisation, association, multiplicité, dépendance)
  - Le diagramme de séquence du paiement, avec la carte refusée (lignes de vie, messages, réponses, fragment `alt`)
  - Diagrammes en texte avec Mermaid (2014), dans git et sur GitHub (2022), PlantUML (2009)
- Composition over inheritance
  - Exemple Python : héritage vs composition
  - Lien avec le principe d'inversion des dépendances
- Les couches (layers)
  - Pattern présentation → logique → données
  - Exemple concret en Python
- Monolithe vs microservices
  - Le monolithe comme point de départ raisonnable
  - Quand et pourquoi découper
  - Loi de Conway (pont vers module 4)
- Design patterns (GoF, 1994)
  - Vocabulaire partagé comme contribution principale
  - Patterns absorbés par les langages modernes (Strategy, Iterator, Singleton en Python)
  - Exemple : Strategy en style GoF vs Python idiomatique
- Patterns architecturaux
  - Client-server
  - MVC (Reenskaug, 1979) et frameworks web (Rails, Django, Flask, etc.)
  - Pipes and filters (philosophie Unix, lien avec KWIC)
  - Architecture événementielle (event-driven, Kafka, RabbitMQ)

## Les APIs (complété)

### L’API comme concept évolutif
- L’API au sens originel : l’interface d’une bibliothèque (fonctions qu’on appelle dans son propre code)
- Le virage réseau : l’API comme contrat entre systèmes distribués (introduction du réseau, latence, pannes, sérialisation)
- L’API comme produit : Stripe, Twilio, etc. Documentation, versioning, SLAs. L’économie de l’API.

### Les paradigmes d’APIs réseau
- RPC (Remote Procedure Call) : faire semblant que l’appel réseau est un appel de fonction
  - CORBA, XML-RPC, SOAP
  - Les fallacies of distributed computing (Peter Deutsch, 1994) : pourquoi l’illusion du RPC transparent est dangereuse
- REST (Roy Fielding, thèse de doctorat, 2000) : rupture conceptuelle, manipulation de ressources
  - HTTP comme protocole applicatif (verbes, codes de statut, headers)
  - Richardson Maturity Model (niveaux 0-3)
  - HATEOAS : la vision originale de Fielding vs la pratique (billet de 2008)
  - Exemple concret : API FastAPI avec curl
- GraphQL (Facebook, 2015) : le client décide de la forme des données
  - Problème du over-fetching/under-fetching
  - Comparaison SQL vs GraphQL (niveaux différents de l'architecture)
  - Schéma introspectable comme alternative à HATEOAS pour la découvrabilité
  - Exemple concret : serveur Strawberry avec curl
- gRPC (Google, 2015) : retour au RPC avec les leçons apprises (Protobuf, HTTP/2, streaming)
- Webhooks : l’inversion du modèle requête-réponse (lien avec l’architecture événementielle)

### Design d’API et schémas
- Principes de design : nommage, versioning, gestion des erreurs, idempotence
- Schémas comme contrat : OpenAPI/Swagger (REST), fichiers .proto (gRPC), schéma introspectable (GraphQL)
- Lien avec DRY : le schéma comme source unique de vérité
- Lien avec la section sur les schémas (module 3, données)

### Appeler une API depuis le navigateur : CORS
- Le problème : une page sur localhost:5173 (Vite) appelle l’API FastAPI sur localhost:8000, erreur CORS réelle de Chrome
- L’origine (schéma, hôte, port) et la politique de même origine (Netscape Navigator 2.02, 1995), exemple d’AccèsD
- La politique bloque la lecture, pas l’envoi : le serveur répond 200, curl voit tout, lien avec le CSRF (module 5)
- Histoire : JSONP (Bob Ippolito, 5 décembre 2005), CORS (Tellme, VoiceXML 2.1, mars 2004 ; W3C, 16 janvier 2014 ; aujourd’hui dans le standard Fetch du WHATWG)
- La correction : CORSMiddleware, l’en-tête Access-Control-Allow-Origin
- Requêtes simples et requête préliminaire OPTIONS : le POST en JSON n’est jamais envoyé sans autorisation
- Pièges : le joker *, les cookies, Starlette qui renvoie l’origine avec allow_credentials
- Éviter le problème : le proxy de Vite, le proxy inverse, transition vers le BFF
- Illustration générée par scripts/gen_cors.py

### Le pattern Backend For Frontend (BFF)
- BFF (Sam Newman, 2015) : un backend dédié par type de client
- Lien avec GraphQL : deux réponses au même problème (besoins différents par client)
- Lien avec la fragmentation multi-plateforme (section interfaces, tensions et convergences)
- Nuance : YAGNI quand un seul type de client, complémentarité avec GraphQL

## Les interfaces utilisateur (complété)

### Perspective historique (complété)
- Les terminaux texte et les interfaces en ligne de commande (CLI)
  - Teletypes (TTY), terminaux vidéo (VT100), shells (Bourne Shell, Bash, Zsh, PowerShell)
  - Puissance de composition de la CLI, lien avec pipes and filters (Unix)
- Xerox PARC, Smalltalk et la naissance du GUI (années 70-80)
  - Alto (1973), métaphore du bureau, souris (Engelbart, 1968)
  - Smalltalk (Alan Kay), MVC (Reenskaug, 1979), renvoi vers la section architecture
  - Macintosh (1984), Windows (1985/1990)
- Le modèle événementiel : de la boucle d'événements aux callbacks
  - Inversion du contrôle, exemple comparé CLI vs Tkinter en Python
- Visual Basic (1991) : démocratisation du développement GUI par drag-and-drop (RAD)
- Les toolkits desktop : Tk, Win32/MFC, Cocoa, GTK, Java AWT/Swing, Qt
  - Tension multiplateforme : Java "write once, run anywhere" vs Qt code natif
- Flash/ActionScript (Macromedia, puis Adobe) : le web interactif avant HTML5, mort annoncée par Steve Jobs (2010)
- Web 2.0 (Tim O'Reilly, 2004) : AJAX, Google Maps, le web comme média de participation
- Le web comme plateforme UI : HTML/CSS/JS, avantage du déploiement, migration des applications desktop vers le web

### L'architecture des applications web (complété)
- Le modèle traditionnel : rendu côté serveur (SSR), pages complètes, formulaires (PHP, Django, Rails)
- AJAX : le navigateur devient un acteur, tension client/serveur
- Single Page Application (SPA) : principe, avantages, inconvénients, renvoi vers les frameworks JS
- Le retour du SSR et les approches hybrides : hydration, meta-frameworks (Next.js, Nuxt, SvelteKit)
- Static Site Generation (SSG) et Jamstack : Hugo, Jekyll, Gatsby, Astro, CDN

### Les frameworks JavaScript (complété)
- Le DOM (Document Object Model) : représentation vivante de la page, API de manipulation
- La tension déclaratif vs impératif comme fil conducteur
- jQuery (2006, John Resig) : simplification du DOM, uniformisation des navigateurs, spaghetti jQuery
- Angular (2010 AngularJS / 2016 Angular) : framework complet, two-way data binding, TypeScript, opinionné
- React (2013, Facebook) : DOM virtuel, composants fonctionnels, hooks, JSX, Separation of Concerns revisitée
  - Composants : concept universel du UI, correspondance OOP naturelle, approche fonctionnelle de React
- Vue.js (2014, Evan You) : approche progressive, réactivité par observables, templates avec directives
- Svelte (2016, Rich Harris) : compilation, disparition du framework au runtime, SvelteKit
- Préoccupations transversales : state management (Redux, Pinia, stores), routing côté client, meta-frameworks

### Desktop, web et mobile : tensions et convergences (complété)
- Applications desktop natives : performance, accès système, distribution complexe
- Applications mobiles natives (iOS/Swift, Android/Kotlin) : écosystèmes fermés, app stores, commission 30%
  - Langages et toolkits : Objective-C/Swift/UIKit/SwiftUI, Java/Kotlin/Android SDK/Jetpack Compose
  - Conventions de design : Human Interface Guidelines (Apple), Material Design (Google)
- Responsive web design (Ethan Marcotte, 2010, *A List Apart*) : media queries CSS, adaptation dynamique
- Frameworks cross-platform : React Native (2015), Flutter (2018, Dart, Skia/Impeller), .NET MAUI, Kotlin Multiplatform
- Progressive Web Apps (PWA, Google 2015) : service workers, manifeste, mode hors-ligne, résistance d'Apple
- Electron (GitHub, 2014) : Chromium embarqué, VS Code/Slack/Discord, consommation mémoire
- Tauri (2022) : WebView natif, backend Rust, alternative légère à Electron
- WebAssembly (WASM, W3C 2017) : code compilé dans le navigateur, Figma, Google Earth
- La tension fondamentale : write once run anywhere vs expérience native optimale

## Les données (complété)

### La représentation des données (complété)
- Données vs information vs connaissances (pyramide DIKW)
- Encodage et sérialisation (ASCII, UTF-8, CSV, XML, JSON, Protobuf)
- La notion de schéma (SQL DDL, type hints, OpenAPI, JSON Schema)
- Évolution des schémas (compatibilité avant/arrière)

### Le stockage des données (complété)
- Arc historique : modèle hiérarchique (IMS, IBM, 1966) → réseau (CODASYL, 1969) → relationnel (Codd, 1970)
- Transactions et propriétés ACID (Jim Gray)
- ORMs et impedance mismatch (Hibernate, ActiveRecord, SQLAlchemy)
- La révolution NoSQL (2009) :
  - Bases clé-valeur (Redis, caching, invalidation)
  - Bases orientées documents (MongoDB, lien avec IMS)
  - Bases orientées colonnes (OLTP vs OLAP, data warehouse, ETL)
  - Bases orientées graphes (Neo4j, Cypher, lien avec CODASYL)
- Bases de séries temporelles (InfluxDB, Prometheus, TimescaleDB)
- Bases vectorielles (embeddings, Word2Vec, RAG, ANN/HNSW)

### Au-delà des bases de données (complété)
- Recherche et indexation (Salton, SMART, index inversé, TF-IDF, Elasticsearch)
- Stockage objet (S3, MinIO, data lake vs data warehouse)
- Données répliquées et CRDTs (Shapiro et al. 2011, Automerge, Yjs)
- Registres immuables et blockchain (Nakamoto 2008, event sourcing, chaînage cryptographique)

# Module 4 - Construire en équipe

## Introduction (complété)
- Brooks (*The Mythical Man-Month*) : la communication comme coût quadratique
- Loi de Conway : l’organisation et le logiciel se façonnent mutuellement
- Tension autonomie vs coordination comme problème central

## Git distribué et GitHub (complété)
- Distinction git vs GitHub (Torvalds 2005, Preston-Werner/Wanstrath/Hyett 2008, rachat Microsoft 2018)
- Git distribué : push, pull, clone, remotes, le "quatrième endroit"
- Pull requests et collaboration (scénario Leila/Sara)
- Workflows git : Git Flow (Driessen 2010), GitHub Flow, trunk-based development
- Code reviews : inspections de Fagan (IBM 1976), objectifs, dimension humaine, pratiques Google
- Protection de branches et lien CI

## L’agilité (complété)
- Le manifeste Agile et contexte historique (complété)
- Mention d’XP avec renvois vers module 2 (TDD, CI) (complété)
- Perspective critique (complété) : l’agilité dévoyée, "Agile is Dead" (Dave Thomas, 2014),
  Dark Scrum (Ron Jeffries), loi de Goodhart, industrie des certifications, cargo cult agile,
  dette organisationnelle

### Scrum (complété)
- Historique : Takeuchi et Nonaka (1986), Sutherland et Schwaber (1990s), Scrum Guide
- Rôles : Product Owner, Scrum Master, équipe de développement
- Rappel de la loi de Conway : composition de l'équipe comme décision architecturale implicite
- Démonstration GitHub Projects (scénario RéservaSalle, équipe Leila/Sara/Marco/Nadia) :
  - Mise en place : vues (Table, Board, Roadmap), colonnes (Status), ajout In Review, champs (Story Points, Iteration)
  - Product backlog : user stories (format « En tant que... »), labels (story, tech, bug), introduction de l’outil `gh`
  - Cérémonies du sprint : sprint planning (estimation, vélocité, objectif de sprint), daily standup, sprint review, rétrospective
  - Déroulement d’un sprint : flux des issues (Todo → In Progress → In Review → Done), lien avec branches/PR, automatisation, mots-clés de fermeture (Fixes #1) qui relient issue, commit et travaux notés
  - Auto-calibration : vélocité mesurée, amélioration continue via les rétrospectives

### Kanban (complété)
- Historique : Toyota (Taiichi Ohno, TPS, flux tiré), David Anderson (2010)
- Principes fondamentaux : visualisation du flux, limites de WIP, flux continu
- Analogie de l'autoroute pour illustrer le WIP
- Métriques : cycle time et lead time (contraste avec la vélocité de Scrum)
- Démonstration GitHub Projects (scénario RéservaSalle) :
  - Configuration : mêmes colonnes, pas de story points ni d'itérations, limites de WIP
  - Flux de travail : « stop starting, start finishing », régulation par les limites
- Comparaison Scrum vs Kanban, Scrumban, critères de choix

## Gestion de projet et coordination (complété)
- Documentation comme outil de coordination :
  - ADRs (Architecture Decision Records, Michael Nygard 2011), lien avec Naur
  - RFCs internes (Google design docs, Rust RFCs, PEPs Python, TC39 JavaScript)
- Communication synchrone vs asynchrone :
  - Slack (Stewart Butterfield 2013, histoire de Glitch), Microsoft Teams, Discord
  - Zoom et la pandémie de 2020
  - Watercooler conversations et communication informelle
  - GitLab "handbook first", Basecamp/Shape Up (Ryan Singer 2019)
  - Manœuvre de Conway inverse, *Team Topologies* (Skelton et Pais, 2019)
- Estimation :
  - Difficulté fondamentale (lien avec Brooks, optimisme chronique)
  - Planning poker, effet d'ancrage
  - Approches alternatives (découpage en petites tâches)
- Dette technique :
  - Métaphore de Ward Cunningham (OOPSLA 1992)
  - Quadrant de Fowler (2009) : délibérée/accidentelle × prudente/imprudente
  - Refactoring (Fowler 1999), lien avec tests et CI (module 2), architecture (module 3)
  - Gestion en équipe : allocation sprint, arbitrage features vs dette, communication avec les gestionnaires
  - Lien vers module 5 : conséquences opérationnelles de la dette non remboursée

# Module 5 - Faire vivre le logiciel

## Introduction (complété)
- Le mur historique entre dev et ops : « on l'a codé, maintenant c'est votre problème »
- *The Phoenix Project* (Gene Kim, 2013) et la naissance du mouvement DevOps
- Les trois voies de DevOps (flow, feedback, apprentissage continu) comme grille de lecture
- La Twelve-Factor App (Adam Wiggins, Heroku, 2011) : présentation générale, principes distribués dans le module
- Pont avec les modules précédents (CI du module 2, équipes du module 4)

## « Où est-ce que ça tourne ? » (complété)
- L'ère pré-cloud : le serveur physique, le datacenter, la colocation
- La virtualisation (VMware, Xen) et le virage vers l'abstraction
- Le cloud (AWS 2006, GCP, Azure) : IaaS, PaaS, SaaS, pay-as-you-go
- Serverless / FaaS (Lambda 2014) : pousser l'abstraction à l'extrême
- La conteneurisation : contexte historique (chroot, cgroups, namespaces Linux),
  Docker (Solomon Hykes, 2013), section existante intégrée
- L'orchestration : Kubernetes (Google, Borg → K8s 2014), pods, deployments,
  services, ingress, labels/selectors, modèle déclaratif, control loop
- Tutoriel k3d : transposer l'app Flask+Redis de docker compose vers Kubernetes
  - k3d (cluster local), k9s (TUI), kubectl
  - Manifests YAML, résilience (kill pod, recréation automatique),
    scaling horizontal (3 répliques, load balancing), nodes
- Infrastructure as Code :
  - Le problème du snowflake server
  - Le paradigme déclaratif comme fil rouge (SQL, K8s, Terraform, Ansible)
  - Terraform (HashiCorp 2014) : HCL, plan/apply, state, provisioning
  - Configuration management : Puppet (2005), Chef (2009), Ansible (Red Hat 2012, agentless, playbooks)
  - GitOps (Weaveworks 2017) : git comme source de vérité pour l'infrastructure

## « Comment je le déploie ? » (complété)
- Du CI au CD : reprendre le fil du module 2
  - *Continuous Delivery* (Jez Humble et David Farley, 2010) : le livre fondateur
  - Le deployment pipeline comme concept
  - Distinction continuous delivery vs continuous deployment
- Le pipeline en pratique avec GitHub Actions
  - Workflow CI/CD complet : job tests → job deploy
  - Mécanismes : `needs`, environments, secrets, tag par `github.sha`
  - Lien avec les commandes connues : `uv sync`, `docker build`, `kubectl set image`
  - Facteur III de la Twelve-Factor App (config dans l'environnement)
- Stratégies de déploiement
  - Rolling update : remplacement progressif, comportement par défaut de Kubernetes
    - Démonstration k3d : ajout d'un endpoint `/version`, observation de la transition avec `curl`
  - Blue-green deployment : deux environnements, bascule instantanée (Martin Fowler, Humble/Farley)
  - Canary deployment : déploiement progressif, monitoring des métriques (Netflix)
  - Synthèse et combinaisons possibles
- Feature flags
  - Découpler déploiement et activation
  - Exemple Python : variable d'environnement comme flag
  - Dark launching (Facebook, 2008) : ancêtre des feature flags
  - Outils spécialisés : LaunchDarkly, Unleash, Flagsmith
  - Mise en garde : dette technique des flags non nettoyés
- Immutable infrastructure
  - Philosophie : ne jamais modifier, toujours remplacer
  - Lien avec l'immutabilité en programmation fonctionnelle (module 2)
  - Facteur V (build/release/run) : les trois phases du déploiement
  - Facteur X (dev/prod parity) : Docker comme solution
  - Facteur III (config) : la configuration comme seule variable entre environnements

## « Est-ce que ça marche ? » (complété)
- Introduction : perte de visibilité en production, deuxième voie de DevOps (feedback)
  - Origine du terme : Rudolf Kálmán (théorie du contrôle, 1960), filtre de Kálmán
  - Monitoring vs observabilité : Charity Majors (Honeycomb, 2017-2018)
- Les trois piliers de l'observabilité : logs, métriques, traces
- Logs (complété) :
  - Du `print()` au logging structuré, exemple Python progressif
  - syslog (Eric Allman, 1983), module `logging` Python, logs JSON structurés
  - Stack ELK (Elasticsearch, Logstash, Kibana, 2012-2014)
  - Twelve-Factor facteur XI : logs comme flux d'événements (stdout)
- Métriques (complété) :
  - Quatre golden signals (Google SRE 2016) : latence, trafic, erreurs, saturation
  - Graphite (Chris Davis, Orbitz, 2008) et StatsD (Etsy, 2011) : modèle push
  - Prometheus (SoundCloud, 2012, inspiré de Borgmon) : modèle pull, CNCF
  - Types de métriques : counter, gauge, histogram, summary
  - Instrumentation Python avec `prometheus_client`
  - Grafana (Torkel Ödegaard, 2014) : visualisation et dashboards
- Tracing distribué (complété) :
  - Dapper (Google, 2010) : trace ID, spans, arborescence
  - Zipkin (Twitter, 2012), Jaeger (Uber, 2017)
  - OpenTelemetry (2019) : fusion OpenTracing + OpenCensus, standard unifié
  - Granularité : interactions entre services, pas appels de fonctions (→ profilers)
- Alertes (complété) :
  - Fatigue d'alerte, parallèle avec le domaine médical
  - Alertes actionnables (Google SRE) : pages, tickets, logs
  - Symptômes vs causes, seuils réalistes, runbooks
- SLIs, SLOs, SLAs (complété) :
  - SLI : mesure du point de vue utilisateur (ratio bonnes/totales)
  - SLO : cible sur un SLI, coût exponentiel des "9"
  - SLA : contrat formel avec conséquences financières
  - Error budget : le droit à l'erreur comme ressource, lien avec la troisième voie de DevOps
- Tutoriel pratique (complété) : app FastAPI instrumentée + Prometheus + Grafana dans k3d

## « Que faire quand ça casse ? » (complété)
- L'incident est inévitable : accepter la faillibilité (AWS S3 2017, GitLab 2017)
- Site Reliability Engineering (Ben Treynor Sloss, Google 2003, livre 2016) : cadre de référence
- Error budgets : quantifier le droit à l'erreur, lien avec les SLOs (section observabilité)
- Anatomie d'un incident : détection → triage → mitigation → résolution → postmortem
- On-call et incident commander : rôles concrets pendant un incident
- Postmortems blameless : John Allspaw (Etsy, 2012), Sidney Dekker, just culture
- Chaos engineering : Netflix Chaos Monkey (2010), Principles of Chaos Engineering (2014), game days
- Runbooks et automatisation : du document au code, lien avec Kubernetes health checks
- La dette technique comme source d'incidents : lien avec le module 4 (Ward Cunningham 1992)

## « Est-ce que c'est sécuritaire ? » (complété)
- Introduction : la sécurité comme préoccupation transversale (Equifax 2017, Desjardins 2019)
- DevSecOps et shift left : intégrer la sécurité dans le pipeline
- OWASP Top 10 : tour d'horizon des vulnérabilités web les plus courantes
- Injection SQL : confusion données/code côté serveur, requêtes paramétrées, ORMs
- Cross-Site Scripting (XSS) : reflected vs stored, échappement HTML, Jinja2/React
- Cross-Site Request Forgery (CSRF) : cookies automatiques, jetons CSRF, Flask-WTF
  - CORS ne protège pas contre le CSRF : la politique de même origine bloque la lecture, pas l’envoi (lien vers la section CORS du module 3)
- Au-delà du code applicatif : transition vers l'infrastructure et les dépendances
- Chaîne d'approvisionnement logicielle : SolarWinds (2020), xz Utils (2024), CVE, Dependabot
- HTTPS/TLS : chiffrement en transit, certificats, Let's Encrypt (2015)
- Gestion des secrets : variables d'environnement, Twelve-Factor App facteur III, python-dotenv, secrets managers
- Authentification et autorisation :
  - Distinction authn vs authz
  - Sessions et cookies (Flask, Set-Cookie, Redis)
  - JWT stateless (FastAPI, header.payload.signature, claims, refresh tokens)
  - OAuth 2.0 : autorisation déléguée, analogie clé de valet, scopes, OpenID Connect, `gh auth login`
- Principe du moindre privilège : fil conducteur de la section, retour sur Desjardins

## « Est-ce que ça va tenir la charge ? » (complété)
- Introduction : le succès comme défi (fail whale de Twitter, Black Friday de Shopify)
- Scalabilité verticale vs horizontale : scaling up vs scaling out, single point of failure
- Load balancing : round-robin, least connections, weighted round-robin, IP hash, health checks
  - Outils : nginx, HAProxy, Kubernetes Services/Ingress, load balancers cloud
- Caching :
  - Mémoïsation (Donald Michie 1968) : `@functools.cache`, lien avec le caching distribué
  - Couches de cache : navigateur (Cache-Control, ETag), CDN, cache applicatif (Redis, Memcached)
  - Pattern cache-aside, TTL, invalidation explicite
  - Citation de Phil Karlton sur l'invalidation de cache
- CDN (Content Delivery Network) :
  - Principe : distribution géographique, latence, points de présence (PoPs)
  - Akamai (1998), Cloudflare, CloudFront, Fastly
  - Usage courant : bibliothèques JS/CSS sur CDN public (cdnjs, jsDelivr, unpkg)
  - Lien avec SSG (module 3), edge computing (Cloudflare Workers, Lambda@Edge)
- Réplication et sharding :
  - Réplication leader-follower : lectures distribuées, replication lag
  - Sharding (partitionnement horizontal) : clé de sharding, hot spots, compromis
  - YAGNI : sharding comme solution de dernier recours
- Théorème CAP (Eric Brewer, PODC 2000, preuve Gilbert et Lynch 2002) :
  - Consistency, Availability, Partition tolerance
  - Explication intuitive (scénario bancaire)
  - CP vs AP vs CA, cohérence à terme (eventual consistency)
  - PostgreSQL/MySQL (CP) vs Cassandra/DynamoDB (AP)
- Files d'attente et traitement asynchrone :
  - Modèle synchrone vs asynchrone, appel bloquant vs non-bloquant
  - Lien avec l'architecture événementielle (module 3), RabbitMQ, Kafka
  - Celery (Python) : tâches en arrière-plan, broker Redis/RabbitMQ
- Conclusion : scalabilité comme spectre de compromis, YAGNI, citation de Knuth (premature optimization)

# Module 6 - Le logiciel dans le monde

## L'open source (complété)
- Les origines du logiciel libre :
  - Stallman au MIT, anecdote de l'imprimante Xerox, Emacs
  - Projet GNU (1983), FSF (1985), les quatre libertés
  - Linux (Torvalds 1991), message Usenet original, modèle de développement ouvert
  - Aparté sur le shareware (DOOM, WinZip, WinRAR) comme modèle alternatif
- De "libre" à "open source" :
  - *The Cathedral and the Bazaar* (Eric Raymond, 1997), loi de Linus
  - Netscape et la libération du code (1998), Mozilla, Firefox
  - L'écosystème des navigateurs et moteurs open source (Chromium, WebKit, Gecko)
  - Création du terme "open source" (Christine Peterson, 1998), OSI, tension avec Stallman
- Les licences open source :
  - Copyleft (GPL) vs licences permissives (MIT, BSD, Apache)
  - Controverses : React/Facebook (2017), MongoDB SSPL (2018), Elasticsearch (2021),
    Terraform/OpenTofu (2023), Redis/Valkey (2024), Ext JS/Sencha
- L'économie de l'open source :
  - Red Hat (services/support, acquisition IBM 34G$ en 2019)
  - Dual licensing (MySQL), open core (GitLab, Grafana), SaaS (GitHub, WordPress.com)
- La fragilité cachée de l'open source :
  - Heartbleed (OpenSSL, 2014), Core Infrastructure Initiative, OpenSSF
  - left-pad (npm, 2016), fragilité des micro-dépendances
  - xz Utils backdoor (2024), vulnérabilité sociale du mainteneur épuisé
  - xkcd "Dependency" (#2347)
  - Lien avec la chaîne d'approvisionnement (module 2) et la sécurité (module 5)

## L'économie du logiciel (complété)
- Du logiciel en boîte au shareware :
  - IBM unbundling (1969), naissance de l'industrie logicielle autonome
  - Licences perpétuelles : SAP (1972), Oracle (1977), Microsoft (shrink-wrap software)
  - Dimension québécoise : CGI (1976), DMR (1973, acquise par Fujitsu 2002), services sur mesure
  - Shareware : BBS, CD-ROM, DOOM (id Software, 1993), modèle freemium avant la lettre
  - Jeu vidéo comme laboratoire économique : WoW (abonnement), Fortnite (free-to-play), Xbox Game Pass (catalogue)
- Le logiciel comme service :
  - Salesforce (1999), slogan "No Software", licence perpétuelle → abonnement récurrent
  - Microsoft 365, Adobe Creative Cloud (2013), transition SaaS
  - Plateformes et marketplaces : App Store (2008), commission 30 %, Epic v. Apple (2021)
  - API economy : Stripe, Twilio, Mapbox, lien avec les APIs (module 3)
  - Shopify (Ottawa, 2006, Tobias Lütke) comme convergence SaaS/marketplace/API
- La culture startup et le capital de risque :
  - Venture capital, croissance vs rentabilité
  - *Blitzscaling* (Reid Hoffman, 2018), "Move fast and break things" (Zuckerberg)
  - Uber, WeWork, Theranos : levées massives sans viabilité prouvée
  - Critiques : pression, dette technique volontaire, métriques de croissance vs qualité
- Pourquoi le logiciel coûte cher :
  - Coût de conception, pas de reproduction ; loi de Brooks (*Mythical Man-Month*)
  - Standish Group CHAOS reports (depuis 1994), dépassements et abandons
  - Boucle avec modules 2 (tests), 3 (architecture), 4 (agilité), 5 (automatisation)

## Monopoles et régulation (complété)
- L'histoire de la concentration : IBM (consent decree 1956, unbundling 1969),
  AT&T (démantèlement 1982, impact sur Unix), Microsoft (procès antitrust 1998-2001),
  GAFAM (domination multi-marchés, acquisitions comme arme concurrentielle)
- Mécanismes de monopole propres au logiciel : effets de réseau, marchés bifaces
  (Tirole/Rochet), lock-in et coûts de changement, coût marginal quasi nul, "winner takes all"
- Tentatives de régulation : amendes Google (EU), Digital Markets Act (2022),
  procès antitrust Google (2020-2024)
- Protection des données : RGPD (EU, 2018), PIPEDA (Canada), Loi 25 (Québec, 2021),
  conséquences concrètes pour les développeurs
- Questions ouvertes : interopérabilité, portabilité des données, droit à la réparation,
  enshittification (Cory Doctorow, 2023), serveurs sirènes et valeur des données
  (Jaron Lanier, *Who Owns the Future?*, 2013), rôle des choix techniques des ingénieurs

## Catastrophes, éthique et responsabilité (complété)
- Catastrophes techniques :
  - Therac-25 (radiothérapie mortelle, 1985-87, race condition, absence de tests)
  - Ariane 5 (explosion au lancement, 1996, integer overflow, réutilisation de code)
  - Knight Capital (440M$ en 45 minutes, 2012, déploiement manuel, code mort)
  - Boeing 737 MAX MCAS (2018-2019, pression organisationnelle, capteur unique)
- Échecs de grands projets gouvernementaux canadiens :
  - Système de paye Phénix (fédéral, 2016, IBM/PeopleSoft, 2,5G$)
  - SAAQclic (Québec, 2023, SAP/LGS, 458M$, big bang)
  - Programme MVP/Curam (fédéral, 2025, Merative, 1,75G$ → 6,6G$)
  - Patterns communs : logiciel commercial adapté, waterfall imposé par contrats,
    signaux d'alarme ignorés, loi de Brooks
- Lois de Lehman sur l'évolution du logiciel (1974) : changement continu,
  complexité croissante, ironie des projets de remplacement
- Éthique et responsabilité : biais algorithmiques, ACM Code of Ethics (2018),
  OIQ et asymétrie de la réglementation professionnelle au Québec
- Boucle avec le module 1 : la crise du logiciel revisitée avec des cas concrets et modernes

## Le métier de développeur (complété)
- Le mythe du "10x developer" (Sackman, Erikson, Grant, 1968), syndrome de l'imposteur, burnout
- Craft vs engineering : Manifesto for Software Craftsmanship (2009), complément au Manifeste Agile
- *Working Effectively with Legacy Code* (Michael Feathers, 2004) : définition du legacy code,
  lien avec Peter Naur (programmation comme construction d'une théorie)
- Évolution du rôle : programmeur → développeur → full-stack → DevOps → SWE/SRE (Google, 2003) →
  AI-augmented
- La dette intellectuelle du domaine :
  - Les idées qui reviennent en cycle (Lisp → fonctionnel moderne, Smalltalk MVC → React, etc.)
  - "Worse is better" (Richard Gabriel, 1989) : Unix/C vs Lisp, JavaScript, PHP
  - Fred Brooks revisité : "No Silver Bullet" (1986), complexité essentielle vs accidentelle,
    transition vers la section sur l'IA

## Le développement assisté par IA (complété)
- D'où vient l'intelligence artificielle :
  - IA symbolique (Turing 1950, Dartmouth 1956, systèmes experts, hivers de l'IA),
    héritage dans la programmation moderne (compilateurs, parsing, Intellisense)
  - Machine learning (perceptron 1958, Minsky/Papert 1969, backpropagation
    Rumelhart/Hinton/Williams 1986, SVM, applications concrètes années 90-2000)
  - Deep learning et Montréal (Hinton/LeCun/Bengio, prix Turing 2018, MILA,
    ImageNet/AlexNet 2012)
  - Modèles de langage : Bengio 2003 (word embeddings), Bahdanau/Cho/Bengio 2014
    (mécanisme d'attention, MILA), Transformer (Google 2017, "Attention is All You Need"),
    GPT/GPT-2/GPT-3 (OpenAI 2018-2020), capacités émergentes des LLM
- L'IA entre dans l'éditeur :
  - Autocomplétion symbolique (Intellisense 1996) vs neuronale (Kite 2014, Tabnine 2018)
  - GitHub Copilot (2021, Codex/GPT-3), moment charnière
  - ChatGPT (novembre 2022), chute du trafic Stack Overflow
  - Agents : Cursor, Claude Code, passage de l'assistant à l'agent
- Le vibe coding :
  - Andrej Karpathy (février 2025), démocratisation vs fragilité
  - Dijkstra, "On the foolishness of 'natural language programming'" (1979),
    l'ambiguïté comme problème fondamental
  - L'analogie compilateur/LLM : chaque génération monte en abstraction,
    mais différences clés (déterminisme, garanties, ambiguïté)
  - Naur : code sans théorie = legacy code instantané (Feathers),
    accélérateur pour seniors, piège pour débutants
- Ce qui change dans les pratiques du GL :
  - Tests (module 2) : filet de sécurité indispensable, TDD inversé
  - Code review (module 4) : hallucinations plausibles
  - Architecture (module 3) : bon design rend l'IA plus efficace
  - Débogage : reste fondamentalement humain
- Démonstrations avec Claude Code :
  - Exploration d'un codebase (Requests) : architecture en couches, chemin d'une requête,
    pattern Adapter, reconstruction de la théorie du programme
  - Création d'une application (mdcheck) : cycle spécifier → générer → tester → corriger,
    bug de la regex (images Markdown), importance de la relecture critique
- Questions ouvertes :
  - Propriété intellectuelle (recours collectif Copilot 2022)
  - Fiabilité et hallucinations
  - Dépendance et déqualification (deskilling), parallèle avec les pilotes d'avion
  - Position de Yoshua Bengio sur les risques de l'IA (2023), parallèle Oppenheimer
  - Retour à Brooks : déplacement de frontière entre complexité accidentelle et essentielle
- Conclusion du cours : Naur, la valeur du développeur dans la compréhension, pas la production

# Pages transversales

## Travaux notés (`content/docs/travaux-notés/index.md`)
- Le projet, sous-section « Choisir sa pile » : la notion de pile
  technologique (*stack*), et l'applet
  « Choisir sa pile » (`static/html/applets/pile.html`, données dans
  `pile-donnees.js`) : un arbre inversé de huit niveaux (langage, framework,
  stockage, base de données, rendu, interface, composants et style,
  hébergement), un compteur des
  piles encore possibles, la raison de chaque option fermée, et un bilan des
  décisions qui mériteraient un ADR (lien vers le module 4)

## Journal des modifications (`content/docs/journal.md`, depuis le 28 octobre 2026)
- Les changements qui comptent pour un lecteur depuis le début de la session
  (1er septembre 2026) : nouvelles sections, travaux notés, corrections de
  faits, adresses de pages modifiées
- Convention *Keep a Changelog* (Olivier Lacan) : entrées datées, Ajouté /
  Modifié / Corrigé, mention « Travaux notés » pour ce qui touche l'évaluation
- Règle pour les inscriptions continues : une exigence ajoutée après
  l'inscription d'un étudiant lui est recommandée, pas imposée
- Chaque correction a un lien « voir le diff » vers son commit sur GitHub
- Tenu à jour à chaque push qui compte, comme ce plan
