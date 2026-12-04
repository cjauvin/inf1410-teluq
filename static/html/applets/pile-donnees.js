// Données de l'applet « Choisir sa pile » (static/html/applets/pile.html).
//
// Chaque étape est une décision. Chaque option peut porter des contraintes :
//   requiert : { étape: [ids] }  l'option n'existe que si l'étape vaut l'un de ces ids
//   exclut   : { étape: [ids] }  l'option disparaît si l'étape vaut l'un de ces ids
//   impose   : { étape: id }     choisir l'option tranche une étape suivante
//   oriente  : { étape: [ids] }  influence douce, signalée sans rien bloquer
// « requiert » et « exclut » ne visent que des étapes précédentes, « impose » que
// des étapes suivantes. Les contraintes dures (requiert, exclut,
// impose) doivent être vérifiables ; l'usage et l'habitude vont dans « oriente ».
//
// Chaque étape est un niveau de l'arbre, dans l'ordre. Les « vedettes » sont les
// options dessinées d'office, les autres se résument en « +N autres ». « court »
// donne un nom plus bref pour l'arbre, et « cote » le côté de l'application que
// touche le niveau. Chaque chemin mène à une application web complète : aucune
// étape n'a d'option « aucun ».

const ETAPES = [
  {
    id: "langage",
    titre: "Le langage du serveur",
    question: "Dans quel langage écrire le code qui tourne sur le serveur ?",
    court: "Langage",
    cote: "backend",
    vedettes: ["python", "typescript", "java", "php"],
    options: [
      { id: "python", nom: "Python", note: "Guido van Rossum, 1991. Le langage de ce cours, dominant en science des données et en IA." },
      { id: "typescript", nom: "JavaScript / TypeScript", court: "JS / TypeScript", note: "JavaScript (Netscape, 1995) typé par TypeScript (Microsoft, 2012). Le seul langage natif du navigateur, qui tourne aussi côté serveur grâce à Node.js (2009)." },
      { id: "go", nom: "Go", note: "Google, 2009. Compilé, volontairement simple, pensé pour les serveurs qui gèrent beaucoup de connexions à la fois." },
      { id: "java", nom: "Java", note: "Sun Microsystems, 1995, sous la direction du Canadien James Gosling. Le pilier des systèmes des grandes entreprises et des banques." },
      { id: "kotlin", nom: "Kotlin", note: "JetBrains, version 1.0 en 2016. Tourne sur la machine virtuelle Java et cohabite avec le code Java existant." },
      { id: "csharp", nom: "C#", note: "Microsoft, 2000, conçu par Anders Hejlsberg, qui créera aussi TypeScript. Le langage de .NET, devenu open source et multiplateforme." },
      { id: "ruby", nom: "Ruby", note: "Yukihiro Matsumoto, 1995. Pensé pour le plaisir du programmeur, popularisé dans le monde entier par Rails." },
      { id: "php", nom: "PHP", note: "Rasmus Lerdorf, 1995. Ce diplômé de l'Université de Waterloo a créé un langage qui fait tourner une grande part du web, à commencer par WordPress." },
      { id: "rust", nom: "Rust", note: "Projet personnel de Graydon Hoare (2006), adopté par Mozilla, version 1.0 en 2015. La sûreté de la mémoire sans ramasse-miettes, au prix d'une courbe d'apprentissage abrupte." },
      { id: "elixir", nom: "Elixir", note: "José Valim, 2012, sur la machine virtuelle d'Erlang (Ericsson, années 1980). Des millions de processus légers et la tolérance aux pannes." },
      { id: "scala", nom: "Scala", note: "Martin Odersky, EPFL, 2004. Mêle programmation fonctionnelle et objet, sur la machine virtuelle Java." },
      { id: "swift", nom: "Swift", note: "Apple, 2014, open source depuis 2015. Né pour les plateformes d'Apple, il s'aventure aussi côté serveur." },
    ],
  },
  {
    id: "framework",
    titre: "Le framework du serveur",
    question: "Sur quel framework bâtir le serveur ?",
    court: "Framework",
    cote: "backend",
    vedettes: ["django", "express", "next", "spring-boot", "laravel", "rails", "aspnet-core"],
    options: [
      // Python
      { id: "django", nom: "Django", requiert: { langage: ["python"] }, oriente: { rendu: ["gabarits"] }, note: "Adrian Holovaty et Simon Willison, au Lawrence Journal-World, publié en 2005. « Piles incluses » : ORM, administration, gabarits, authentification." },
      { id: "fastapi", nom: "FastAPI", requiert: { langage: ["python"] }, note: "Sebastián Ramírez, 2018. Bâti sur les annotations de type de Python, il génère la documentation de l'API. Celui de ce cours." },
      { id: "flask", nom: "Flask", requiert: { langage: ["python"] }, note: "Armin Ronacher, 2010, né d'un poisson d'avril. Un micro-framework qui laisse presque tous les choix ouverts." },
      { id: "litestar", nom: "Litestar", requiert: { langage: ["python"] }, note: "Lancé en 2021 sous le nom de Starlite. Un concurrent de FastAPI, développé par une équipe plutôt qu'une seule personne." },
      // JavaScript / TypeScript
      { id: "express", nom: "Express", requiert: { langage: ["typescript"] }, note: "TJ Holowaychuk, 2010. Le framework minimaliste qui définit le serveur Node.js depuis plus d'une décennie." },
      { id: "fastify", nom: "Fastify", requiert: { langage: ["typescript"] }, note: "Matteo Collina et Tomas Della Vedova, 2016. Une alternative à Express, centrée sur la performance." },
      { id: "nestjs", nom: "NestJS", requiert: { langage: ["typescript"] }, note: "Kamil Myśliwiec, 2017. Une architecture structurée, inspirée d'Angular, pour les grosses applications Node.js." },
      { id: "hono", nom: "Hono", requiert: { langage: ["typescript"] }, note: "Yusuke Wada, 2021. Très léger, il tourne aussi bien sur Node.js, Deno et Bun que sur Cloudflare Workers." },
      { id: "koa", nom: "Koa", requiert: { langage: ["typescript"] }, note: "L'équipe d'Express, 2013. Une réécriture plus moderne et plus dépouillée." },
      { id: "adonisjs", nom: "AdonisJS", requiert: { langage: ["typescript"] }, note: "Harminder Virk, 2015. Le pari des « piles incluses » à la Laravel, en TypeScript." },
      { id: "next", nom: "Next.js", requiert: { langage: ["typescript"] }, impose: { interface: "react" }, oriente: { rendu: ["hybride"] }, note: "Vercel, 2016. Un même projet pour le serveur et l'interface : choisir Next.js, c'est déjà choisir React." },
      { id: "react-router-fw", nom: "React Router (ex-Remix)", court: "React Router", requiert: { langage: ["typescript"] }, impose: { interface: "react" }, oriente: { rendu: ["hybride"] }, note: "Remix (Ryan Florence et Michael Jackson, 2021) a fusionné en 2024 avec React Router, dont il est devenu le mode framework. Depuis 2025, le nom Remix désigne un nouveau framework distinct, sans React." },
      { id: "nuxt", nom: "Nuxt", requiert: { langage: ["typescript"] }, impose: { interface: "vue" }, oriente: { rendu: ["hybride"] }, note: "Les frères Chopin, 2016. L'équivalent de Next.js pour Vue." },
      { id: "sveltekit", nom: "SvelteKit", requiert: { langage: ["typescript"] }, impose: { interface: "svelte" }, oriente: { rendu: ["hybride"] }, note: "Version 1.0 en 2022. Le framework complet de Svelte." },
      // Go
      { id: "nethttp", nom: "net/http (bibliothèque standard)", court: "net/http", requiert: { langage: ["go"] }, note: "Livré avec Go. Beaucoup d'équipes Go s'en contentent, sans framework du tout." },
      { id: "gin", nom: "Gin", requiert: { langage: ["go"] }, note: "2014. Le framework web le plus populaire de l'écosystème Go." },
      { id: "echo", nom: "Echo", requiert: { langage: ["go"] }, note: "2015. Minimaliste et rapide, un proche cousin de Gin." },
      { id: "fiber", nom: "Fiber", requiert: { langage: ["go"] }, note: "2020. Délibérément calqué sur Express, pour attirer les développeurs Node.js." },
      { id: "chi", nom: "chi", requiert: { langage: ["go"] }, note: "Un simple routeur, compatible avec la bibliothèque standard." },
      // Java et Kotlin
      { id: "spring-boot", nom: "Spring Boot", requiert: { langage: ["java", "kotlin"] }, note: "2014, sur Spring (Rod Johnson, 2003). Le standard de fait en entreprise." },
      { id: "quarkus", nom: "Quarkus", requiert: { langage: ["java", "kotlin"] }, note: "Red Hat, 2019. Java repensé pour les conteneurs : démarrage rapide, peu de mémoire." },
      { id: "micronaut", nom: "Micronaut", requiert: { langage: ["java", "kotlin"] }, note: "2018. Fait à la compilation ce que Spring fait au démarrage." },
      { id: "jakarta-ee", nom: "Jakarta EE", requiert: { langage: ["java", "kotlin"] }, note: "L'ancien Java EE, confié à la fondation Eclipse en 2017. L'héritier des serveurs d'applications des années 2000." },
      { id: "ktor", nom: "Ktor", requiert: { langage: ["kotlin"] }, note: "JetBrains, version 1.0 en 2018. Le framework natif de Kotlin, bâti sur ses coroutines." },
      // C#
      { id: "aspnet-core", nom: "ASP.NET Core", requiert: { langage: ["csharp"] }, note: "Microsoft, 2016. La réécriture open source et multiplateforme d'ASP.NET (2002)." },
      // Ruby
      { id: "rails", nom: "Ruby on Rails", requiert: { langage: ["ruby"] }, oriente: { rendu: ["html-reseau"], interface: ["hotwire"] }, note: "David Heinemeier Hansson, 2004, extrait de Basecamp. « Convention plutôt que configuration ». GitHub et la canadienne Shopify sont bâties dessus." },
      { id: "sinatra", nom: "Sinatra", requiert: { langage: ["ruby"] }, note: "Blake Mizerany, 2007. Le micro-framework qui a inspiré Express et toute une famille d'imitateurs dans d'autres langages." },
      { id: "hanami", nom: "Hanami", requiert: { langage: ["ruby"] }, note: "2014. Une alternative à Rails, plus modulaire." },
      // PHP
      { id: "laravel", nom: "Laravel", requiert: { langage: ["php"] }, note: "Taylor Otwell, 2011. A rendu PHP élégant, avec tout un écosystème autour." },
      { id: "symfony", nom: "Symfony", requiert: { langage: ["php"] }, note: "Fabien Potencier, SensioLabs, 2005. Ses composants servent aussi de fondation à Laravel et à Drupal." },
      // Rust
      { id: "axum", nom: "Axum", requiert: { langage: ["rust"] }, note: "L'équipe de Tokio, 2021. Le choix le plus courant aujourd'hui en Rust." },
      { id: "actix-web", nom: "Actix Web", requiert: { langage: ["rust"] }, note: "2017. Longtemps en tête des bancs d'essai de performance." },
      { id: "rocket", nom: "Rocket", requiert: { langage: ["rust"] }, note: "Sergio Benitez, 2016. Mise sur l'ergonomie et les vérifications à la compilation." },
      // Elixir, Scala, Swift
      { id: "phoenix", nom: "Phoenix", requiert: { langage: ["elixir"] }, oriente: { rendu: ["html-reseau"] }, note: "Chris McCord, 2014. Célèbre pour avoir maintenu deux millions de connexions WebSocket sur un seul serveur." },
      { id: "play", nom: "Play Framework", requiert: { langage: ["scala", "java"] }, note: "Guillaume Bort, 2007. Réécrit en Scala pour sa version 2, en 2012." },
      { id: "vapor", nom: "Vapor", requiert: { langage: ["swift"] }, note: "2016. Le framework serveur le plus utilisé en Swift." },
    ],
  },
  {
    id: "stockage",
    titre: "Le type de stockage",
    question: "Sous quelle forme conserver les données ?",
    court: "Stockage",
    cote: "backend",
    vedettes: ["relationnel", "document", "cle-valeur", "baas"],
    options: [
      { id: "relationnel", nom: "Relationnel (SQL)", court: "Relationnel", note: "Edgar F. Codd, IBM, 1970. Des tables, des relations, et SQL. Le choix par défaut, pour de bonnes raisons." },
      { id: "document", nom: "Document", note: "Des documents JSON sans schéma imposé. Le fer de lance du mouvement NoSQL, à la fin des années 2000." },
      { id: "cle-valeur", nom: "Clé-valeur", note: "Le plus simple des modèles, une clé, une valeur. Souvent un cache plutôt qu'un stockage principal." },
      { id: "graphe", nom: "Graphe", note: "Des nœuds et des arêtes, pour les données faites surtout de relations, comme un réseau social." },
      { id: "colonnes-larges", nom: "Colonnes larges", note: "Héritier de Bigtable (Google, 2006). Pour des volumes énormes, répartis sur beaucoup de machines." },
      { id: "series-temporelles", nom: "Séries temporelles", note: "Des mesures horodatées, comme les métriques de l'observabilité au module 5." },
      { id: "baas", nom: "Un backend en service", court: "Backend en service", note: "Une base qui vient avec son API, son authentification et ses règles d'accès, hébergée par un fournisseur ou par soi-même." },
    ],
  },
  {
    id: "base",
    titre: "La base de données",
    question: "Quel système précis ?",
    court: "Base de données",
    cote: "backend",
    vedettes: ["postgresql", "mysql", "sqlite", "mongodb", "redis", "firebase", "supabase"],
    options: [
      { id: "postgresql", nom: "PostgreSQL", requiert: { stockage: ["relationnel"] }, note: "Michael Stonebraker, Berkeley, 1986 (POSTGRES). La base la plus utilisée par les développeurs selon le sondage de Stack Overflow, depuis 2023." },
      { id: "mysql", nom: "MySQL", requiert: { stockage: ["relationnel"] }, note: "MySQL AB, Suède, 1995, propriété d'Oracle depuis 2010. Le M de la pile LAMP." },
      { id: "mariadb", nom: "MariaDB", requiert: { stockage: ["relationnel"] }, note: "Michael Widenius, 2009. Le fork de MySQL par son propre créateur, à l'annonce du rachat de Sun, et donc de MySQL, par Oracle." },
      { id: "sqlite", nom: "SQLite", requiert: { stockage: ["relationnel"] }, note: "D. Richard Hipp, 2000. Une base dans un simple fichier, sans serveur, probablement le logiciel de base de données le plus déployé au monde." },
      { id: "sql-server", nom: "SQL Server", requiert: { stockage: ["relationnel"] }, note: "Microsoft, 1989. Le compagnon naturel de .NET en entreprise." },
      { id: "oracle", nom: "Oracle Database", court: "Oracle", requiert: { stockage: ["relationnel"] }, note: "1979, la première base SQL commerciale. Encore au cœur de nombreuses banques et administrations." },
      { id: "cockroachdb", nom: "CockroachDB", requiert: { stockage: ["relationnel"] }, note: "Cockroach Labs, 2015, fondée par d'anciens de Google. Du SQL compatible avec PostgreSQL, réparti sur plusieurs centres de données." },
      { id: "mongodb", nom: "MongoDB", requiert: { stockage: ["document"] }, note: "2009. La base orientée document la plus connue, emblème du mouvement NoSQL." },
      { id: "couchdb", nom: "CouchDB", requiert: { stockage: ["document"] }, note: "Damien Katz, 2005, puis Apache. Conçue pour la réplication, y compris hors ligne." },
      { id: "redis", nom: "Redis", requiert: { stockage: ["cle-valeur"] }, note: "Salvatore Sanfilippo, 2009. La base en mémoire qui sert de cache à une bonne partie du web." },
      { id: "valkey", nom: "Valkey", requiert: { stockage: ["cle-valeur"] }, note: "2024, fork de Redis sous l'égide de la Linux Foundation, après le changement de licence de Redis." },
      { id: "dynamodb", nom: "DynamoDB", requiert: { stockage: ["cle-valeur", "document"] }, note: "Amazon, 2012, héritier de l'article Dynamo (2007). Entièrement géré, mais propre à AWS." },
      { id: "neo4j", nom: "Neo4j", requiert: { stockage: ["graphe"] }, note: "Suède, 2007. La base orientée graphe de référence, avec son langage de requêtes Cypher." },
      { id: "arangodb", nom: "ArangoDB", requiert: { stockage: ["graphe", "document"] }, note: "2011. Une base « multi-modèle », à la fois document et graphe." },
      { id: "cassandra", nom: "Apache Cassandra", court: "Cassandra", requiert: { stockage: ["colonnes-larges"] }, note: "Facebook, 2008, puis Apache. Conçue pour ne jamais s'arrêter, même quand des machines tombent." },
      { id: "scylladb", nom: "ScyllaDB", requiert: { stockage: ["colonnes-larges"] }, note: "2015. Cassandra réécrite en C++, pour aller plus vite sur moins de machines." },
      { id: "bigtable", nom: "Bigtable", requiert: { stockage: ["colonnes-larges"] }, note: "Google. L'article de 2006 qui a lancé la famille, offert en service sur Google Cloud." },
      { id: "influxdb", nom: "InfluxDB", requiert: { stockage: ["series-temporelles"] }, note: "2013. Taillée pour les métriques et les capteurs." },
      { id: "timescaledb", nom: "TimescaleDB", requiert: { stockage: ["series-temporelles"] }, note: "2017. Des séries temporelles sous forme d'extension de PostgreSQL : on garde SQL." },
      { id: "firebase", nom: "Firebase (Firestore)", court: "Firebase", requiert: { stockage: ["baas"] }, note: "Startup fondée par James Tamplin et Andrew Lee, rachetée par Google en 2014. Firestore (2017) est une base de documents temps réel, accessible directement depuis le navigateur." },
      { id: "supabase", nom: "Supabase", requiert: { stockage: ["baas"] }, note: "2020. Lancé comme l'alternative open source à Firebase, bâtie sur PostgreSQL." },
      { id: "pocketbase", nom: "PocketBase", requiert: { stockage: ["baas"] }, note: "Un backend complet dans un seul exécutable, écrit en Go, avec SQLite." },
      { id: "appwrite", nom: "Appwrite", requiert: { stockage: ["baas"] }, note: "2019. Un backend en service open source, qu'on peut héberger soi-même." },
    ],
  },
  {
    id: "rendu",
    titre: "Le mode de rendu",
    question: "Où et quand le HTML de l'interface est-il produit ?",
    court: "Rendu",
    cote: "frontend et backend",
    vedettes: ["gabarits", "html-reseau", "spa", "hybride", "statique"],
    options: [
      { id: "gabarits", nom: "Gabarits côté serveur", court: "Gabarits serveur", exclut: { framework: ["next", "react-router-fw", "nuxt", "sveltekit"] }, note: "Le serveur assemble chaque page complète, comme aux débuts du web. Simple et robuste." },
      { id: "html-reseau", nom: "HTML par le réseau", exclut: { framework: ["next", "react-router-fw", "nuxt", "sveltekit"] }, note: "Le serveur renvoie des fragments de HTML que la page insère à la volée. Le retour en grâce des années 2020 (htmx, Hotwire, LiveView)." },
      { id: "spa", nom: "Application monopage (SPA)", court: "SPA", note: "Le navigateur reçoit une page presque vide et un gros JavaScript qui construit tout. Le modèle dominant des années 2010." },
      { id: "hybride", nom: "Rendu hybride", court: "Hybride", note: "Le serveur produit le HTML, puis le JavaScript « hydrate » la page pour la rendre interactive. Le terrain des méta-frameworks." },
      { id: "ilots", nom: "Îlots", court: "Îlots", exclut: { framework: ["next", "react-router-fw", "nuxt", "sveltekit"] }, note: "Une page surtout statique, où seuls quelques îlots chargent du JavaScript. Popularisé par Astro." },
      { id: "statique", nom: "Site statique", note: "Toutes les pages sont produites d'avance. C'est ainsi qu'est fait ce cours, avec Hugo." },
    ],
  },
  {
    id: "interface",
    titre: "Le framework d'interface",
    question: "Avec quoi construire l'interface dans le navigateur ?",
    court: "Interface",
    cote: "frontend",
    vedettes: ["sans-js", "react", "vue", "svelte", "htmx"],
    options: [
      { id: "sans-js", nom: "Presque pas de JavaScript", court: "Presque pas de JS", requiert: { rendu: ["gabarits", "statique"] }, note: "Du HTML et des formulaires, comme le web l'a toujours permis. Étonnamment loin avec peu." },
      { id: "vanilla", nom: "JavaScript sans framework", court: "JS sans framework", note: "Le DOM directement. Formateur, mais vite lourd quand l'interface grossit." },
      { id: "react", nom: "React", requiert: { rendu: ["spa", "hybride", "ilots", "statique"] }, note: "Jordan Walke, Facebook, 2013. Le plus utilisé, de loin, avec un écosystème immense." },
      { id: "vue", nom: "Vue", requiert: { rendu: ["spa", "hybride", "ilots", "statique"] }, note: "Evan You, 2014, après avoir utilisé AngularJS dans ses projets chez Google. Progressif, apprécié pour sa douceur." },
      { id: "angular", nom: "Angular", requiert: { rendu: ["spa", "hybride", "statique"] }, note: "Google, 2016, réécriture complète d'AngularJS (2010). Très structuré, prisé en entreprise." },
      { id: "svelte", nom: "Svelte", requiert: { rendu: ["spa", "hybride", "ilots", "statique"] }, note: "Rich Harris, 2016, alors au Guardian. Un compilateur plutôt qu'une bibliothèque." },
      { id: "solid", nom: "Solid", requiert: { rendu: ["spa", "hybride", "ilots", "statique"] }, note: "Ryan Carniato, 1.0 en 2021. La syntaxe JSX de React, avec une réactivité fine par signaux qui a inspiré Svelte 5, Angular et bien d'autres." },
      { id: "preact", nom: "Preact", requiert: { rendu: ["spa", "hybride", "ilots", "statique"] }, note: "Jason Miller, 2015. React en 3 Ko." },
      { id: "qwik", nom: "Qwik", requiert: { rendu: ["hybride", "statique"] }, note: "Miško Hevery, le créateur d'AngularJS. Mise sur la « reprise » plutôt que l'hydratation." },
      { id: "lit", nom: "Lit", requiert: { rendu: ["spa", "statique"] }, note: "Google, 2019, confié à la fondation OpenJS en 2025. Des Web Components, standard du navigateur, plutôt que le modèle de composants propre à un framework." },
      { id: "alpine", nom: "Alpine.js", requiert: { rendu: ["gabarits", "html-reseau", "statique"] }, note: "Caleb Porzio, 2019. Un peu d'interactivité écrite directement dans le HTML." },
      { id: "htmx", nom: "htmx", requiert: { rendu: ["html-reseau"] }, note: "Carson Gross, 2020, après intercooler.js (2013). Des attributs HTML qui déclenchent des requêtes et remplacent des fragments." },
      { id: "hotwire", nom: "Hotwire (Turbo et Stimulus)", court: "Hotwire", requiert: { rendu: ["html-reseau"] }, note: "37signals, 2020. La réponse de l'équipe de Rails aux applications monopages." },
      { id: "liveview", nom: "Phoenix LiveView", court: "LiveView", requiert: { framework: ["phoenix"], rendu: ["html-reseau"] }, note: "Chris McCord, 2019. L'interface est tenue par le serveur, à travers un WebSocket." },
      { id: "blazor", nom: "Blazor", requiert: { framework: ["aspnet-core"], rendu: ["gabarits", "html-reseau", "spa", "hybride"] }, note: "Microsoft, 2018. L'interface écrite en C#, rendue sur le serveur, tenue par le serveur à travers une connexion en temps réel, ou exécutée en WebAssembly." },
    ],
  },
  {
    id: "hebergement",
    titre: "L'hébergement",
    question: "Où l'application tourne-t-elle ?",
    court: "Hébergement",
    cote: "infrastructure",
    vedettes: ["render", "vercel", "aws", "ovhcloud"],
    options: [
      { id: "render", nom: "Render", note: "2019. Une plateforme qui déploie un dépôt GitHub à chaque push, presque sans configuration." },
      { id: "railway", nom: "Railway", note: "2020. Même idée, avec la base de données à côté, en quelques clics." },
      { id: "fly", nom: "Fly.io", note: "Des conteneurs lancés près des utilisateurs, dans près d'une vingtaine de régions du monde, dont Toronto." },
      { id: "heroku", nom: "Heroku", note: "2007, racheté par Salesforce en 2010. Le modèle de toutes ces plateformes, qui a perdu son offre gratuite en 2022 et ne reçoit plus de nouvelles fonctions depuis 2026." },
      { id: "vercel", nom: "Vercel", oriente: { framework: ["next"] }, note: "Fondé en 2015, l'entreprise derrière Next.js, et la plateforme la plus naturelle pour lui." },
      { id: "netlify", nom: "Netlify", requiert: { langage: ["typescript", "go"] }, note: "2014. A popularisé le déploiement d'un site statique à chaque push, et le terme « JAMstack ». Ses fonctions serveur s'écrivent en JavaScript, en TypeScript ou en Go." },
      { id: "cloudflare", nom: "Cloudflare Workers", court: "Cloudflare", note: "Le code s'exécute à la périphérie du réseau, dans des centaines de villes. Workers absorbe peu à peu Pages, l'ancien service de sites statiques de Cloudflare." },
      { id: "aws", nom: "AWS", note: "Amazon, 2006. Le plus grand des nuages, avec plus de deux cents services." },
      { id: "gcp", nom: "Google Cloud", note: "Google, 2008 avec App Engine. Cloud Run y déploie un conteneur en une commande." },
      { id: "azure", nom: "Microsoft Azure", court: "Azure", note: "Microsoft, 2010. Le compagnon naturel de .NET et des entreprises clientes de Microsoft." },
      { id: "ovhcloud", nom: "OVHcloud", note: "Octave Klaba, Roubaix, 1999. Son centre de données de Beauharnois, au Québec, garde les données au Canada." },
      { id: "digitalocean", nom: "DigitalOcean", note: "2011. Les machines virtuelles simples et bon marché qui ont séduit les développeurs." },
      { id: "hetzner", nom: "Hetzner", note: "Allemagne, 1997. Des serveurs à des prix qui défient les grands nuages." },
      { id: "kubernetes", nom: "Kubernetes géré", court: "Kubernetes", note: "EKS, GKE, AKS… Puissant, et presque toujours démesuré pour un premier projet (module 5)." },
      { id: "maison-serveur", nom: "Un serveur à la maison", court: "Serveur maison", note: "Un vieux portable ou un Raspberry Pi derrière la box internet. On apprend énormément, à ses risques." },
    ],
  },
];

if (typeof module !== "undefined") module.exports = { ETAPES };
