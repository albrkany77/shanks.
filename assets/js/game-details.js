// assets/js/game-details.js
document.addEventListener('DOMContentLoaded', function () {
  const games = {
    'elden-ring': {
      title: 'Elden Ring',
      heroTitle: 'Elden Ring',
      image: 'assets/images/1.jfif',
      tag: '-75%',
      genre: 'Action RPG',
      mode: 'Single Player / Online',
      platform: 'PC / PS5 / Xbox',
      oldPrice: '$98',
      newPrice: '$24',
      discount: '-75%',
      description: 'Explore a vast dark fantasy world, fight powerful bosses, and create your own build in a deep action RPG experience.',
      features: [
        'Open-world exploration with dynamic weather',
        'Challenging boss fights and dungeons',
        'Deep character customization and builds',
        'Rich lore and interconnected regions'
      ],
      release: '2022',
      dev: 'FromSoftware',
      langs: 'English, Japanese, Arabic (Subtitles)'
    },

    'mw2': {
      title: 'Call of Duty: MW2',
      heroTitle: 'MODERN WARFARE® II',
      image: 'assets/images/3.jpg',
      tag: '-24%',
      genre: 'Shooter / Action',
      mode: 'Single & Multiplayer',
      platform: 'PC / PS5 / Xbox',
      oldPrice: '$92',
      newPrice: '$22',
      discount: '-76%',
      description: 'Fast-paced tactical shooter with a cinematic campaign and intense multiplayer modes.',
      features: [
        'Cinematic single-player campaign',
        'Competitive online multiplayer',
        'Co-op missions and special ops',
        'Large arsenal of modern weapons'
      ],
      release: '2022',
      dev: 'Infinity Ward',
      langs: 'English, Arabic, Spanish'
    },

    'fortnite': {
      title: 'Fortnite',
      heroTitle: 'Fortnite',
      image: 'assets/images/social-image-chapter4-s3-3840x2160-d35912cc25ad.jpg',
      tag: 'Free To Play',
      genre: 'Battle Royale / Action',
      mode: 'Online Multiplayer',
      platform: 'PC / Consoles / Mobile',
      oldPrice: '$45',
      newPrice: '$30',
      discount: '-33%',
      description: 'Colorful battle royale with building mechanics, creative mode, and frequent live events.',
      features: [
        '100-player battle royale matches',
        'Building and creative sandbox modes',
        'Frequent events and collaborations',
        'Cross-platform play'
      ],
      release: '2017',
      dev: 'Epic Games',
      langs: 'Multiple languages'
    },

    'gta-v': {
      title: 'GTA V',
      heroTitle: 'Grand Theft Auto V',
      image: 'assets/images/Grand_Theft_Auto_V.png', // ✅ نفس صورة المتجر
      tag: '-76%',
      genre: 'Open World / Adventure',
      mode: 'Single Player / Online',
      platform: 'PC / PS4 / PS5 / Xbox',
      oldPrice: '$92',
      newPrice: '$22',
      discount: '-76%',
      description: 'Open-world action game set in Los Santos with a huge sandbox and GTA Online.',
      features: [
        'Huge detailed open world city',
        'Story mode with three protagonists',
        'GTA Online with constant updates',
        'Heists, vehicles, and mini-games'
      ],
      release: '2013',
      dev: 'Rockstar Games',
      langs: 'English + many others'
    },

    'pubg': {
      title: 'PUBG',
      heroTitle: 'PUBG: Battlegrounds',
      image: 'assets/images/8.jfif',
      tag: '-70%',
      genre: 'Battle Royale / Action',
      mode: 'Online Multiplayer',
      platform: 'PC / Consoles / Mobile',
      oldPrice: '$50',
      newPrice: '$15',
      discount: '-70%',
      description: 'Realistic battle royale shooter focused on survival, looting, and tactical gunplay.',
      features: [
        'Realistic gunplay and ballistics',
        'Large maps with vehicles',
        'Solo, duo, and squad modes',
        'Ranked and casual playlists'
      ],
      release: '2017',
      dev: 'KRAFTON',
      langs: 'Multiple languages'
    },

    'valorant': {
      title: 'Valorant',
      heroTitle: 'Valorant',
      image: 'assets/images/17.jfif',
      tag: '-50%',
      genre: 'Shooter / Tactical',
      mode: 'Online Multiplayer',
      platform: 'PC',
      oldPrice: '$40',
      newPrice: '$20',
      discount: '-50%',
      description: 'Competitive 5v5 tactical shooter with unique agents and abilities.',
      features: [
        '5v5 tactical gunplay',
        'Agents with unique abilities',
        'Ranked and unranked modes',
        'Esports-focused design'
      ],
      release: '2020',
      dev: 'Riot Games',
      langs: 'Multiple languages'
    },

    'apex': {
      title: 'Apex Legends',
      heroTitle: 'Apex Legends',
      image: 'assets/images/9.jfif',
      tag: '-42%',
      genre: 'Battle Royale / Action',
      mode: 'Online Multiplayer',
      platform: 'PC / Consoles',
      oldPrice: '$60',
      newPrice: '$35',
      discount: '-42%',
      description: 'Hero-based battle royale with unique legends, abilities, and fast-paced movement.',
      features: [
        'Hero-based battle royale gameplay',
        'Squad-based combat with ping system',
        'Unique movement and mobility',
        'Seasonal updates and new legends'
      ],
      release: '2019',
      dev: 'Respawn Entertainment',
      langs: 'Multiple languages'
    },

    'god-of-war': {
      title: 'God of War',
      heroTitle: 'God of War',
      image: 'assets/images/16.jfif',
      tag: '-39%',
      genre: 'Action / Adventure',
      mode: 'Single Player',
      platform: 'PC / PS4 / PS5',
      oldPrice: '$80',
      newPrice: '$49',
      discount: '-39%',
      description: 'Story-driven action adventure following Kratos and Atreus through Norse mythology.',
      features: [
        'Cinematic story and characters',
        'Third-person combat with Leviathan axe',
        'Exploration and environmental puzzles',
        'Stunning visuals and soundtrack'
      ],
      release: '2018',
      dev: 'Santa Monica Studio',
      langs: 'English, Arabic (UI/Subtitles), others'
    },

    // ==== من هنا بدأت أغيّر المسارات حسب المتجر ====

    'forza-horizon-5': {
      title: 'Forza Horizon 5',
      heroTitle: 'Forza Horizon 5',
      image: 'assets/images/20.jfif', // ✅
      tag: '-51%',
      genre: 'Racing',
      mode: 'Single & Multiplayer',
      platform: 'PC / Xbox',
      oldPrice: '$79',
      newPrice: '$39',
      discount: '-51%',
      description: 'Open-world racing game set in a vibrant Mexico with hundreds of cars.',
      features: [
        'Open-world driving in diverse environments',
        'Hundreds of customizable cars',
        'Online events and seasonal content',
        'Expeditions, races, and challenges'
      ],
      release: '2021',
      dev: 'Playground Games',
      langs: 'Multiple languages'
    },

    'nfs-heat': {
      title: 'Need For Speed Heat',
      heroTitle: 'Need For Speed Heat',
      image: 'assets/images/21.jfif', // ✅ بدل game-nfs.png
      tag: '-58%',
      genre: 'Racing',
      mode: 'Single & Multiplayer',
      platform: 'PC / Consoles',
      oldPrice: '$69',
      newPrice: '$29',
      discount: '-58%',
      description: 'Street racing game with day/night system and police chases.',
      features: [
        'Day and night racing modes',
        'Police chases and heat system',
        'Car customization and tuning',
        'Story-driven campaign'
      ],
      release: '2019',
      dev: 'Ghost Games',
      langs: 'Multiple languages'
    },

    'age-of-empires-iv': {
      title: 'Age of Empires IV',
      heroTitle: 'Age of Empires IV',
      image: 'assets/images/22.jfif', // ✅ بدل game-aoe4.png
      tag: '-42%',
      genre: 'Strategy',
      mode: 'Single & Multiplayer',
      platform: 'PC',
      oldPrice: '$60',
      newPrice: '$35',
      discount: '-42%',
      description: 'Historical real-time strategy game with multiple civilizations and campaigns.',
      features: [
        'Historical RTS gameplay',
        'Multiple unique civilizations',
        'Story campaigns with narration',
        'Online multiplayer battles'
      ],
      release: '2021',
      dev: 'Relic Entertainment',
      langs: 'Multiple languages'
    },

    'civilization-vi': {
      title: 'Civilization VI',
      heroTitle: 'Civilization VI',
      image: 'assets/images/23.jfif', // ✅ بدل game-civ6.png
      tag: '-51%',
      genre: 'Strategy / Turn-based',
      mode: 'Single & Multiplayer',
      platform: 'PC / Consoles / Switch',
      oldPrice: '$55',
      newPrice: '$27',
      discount: '-51%',
      description: 'Turn-based 4X strategy game where you build and expand a civilization through the ages.',
      features: [
        'Turn-based 4X strategy gameplay',
        'Multiple leaders with unique abilities',
        'Scientific, cultural, and domination victories',
        'Expansions adding new mechanics'
      ],
      release: '2016',
      dev: 'Firaxis Games',
      langs: 'Multiple languages'
    },

    'gran-turismo-7': {
      title: 'Gran Turismo 7',
      heroTitle: 'Gran Turismo 7',
      image: 'assets/images/24.jfif', // ✅ بدل game-granturismo7.png
      tag: '-43%',
      genre: 'Racing / Simulation',
      mode: 'Single & Multiplayer',
      platform: 'PS4 / PS5',
      oldPrice: '$70',
      newPrice: '$40',
      discount: '-43%',
      description: 'Realistic racing simulator with detailed cars and tracks.',
      features: [
        'Realistic driving physics',
        'Large collection of cars',
        'Multiple race modes and licenses',
        'Photo mode and tuning options'
      ],
      release: '2022',
      dev: 'Polyphony Digital',
      langs: 'Multiple languages'
    },

    'f1-2023': {
      title: 'F1 2023',
      heroTitle: 'F1 23',
      image: 'assets/images/25.jfif', // ✅ بدل game-f1.png
      tag: '-44%',
      genre: 'Racing / Simulation',
      mode: 'Single & Multiplayer',
      platform: 'PC / Consoles',
      oldPrice: '$75',
      newPrice: '$42',
      discount: '-44%',
      description: 'Official Formula 1 racing game with authentic tracks and teams.',
      features: [
        'Official F1 teams, drivers, and circuits',
        'Career and story modes',
        'Online multiplayer leagues',
        'Assists for beginners and sim options'
      ],
      release: '2023',
      dev: 'Codemasters',
      langs: 'Multiple languages'
    },

    'assetto-corsa': {
      title: 'Assetto Corsa',
      heroTitle: 'Assetto Corsa',
      image: 'assets/images/26.jfif', // ✅ بدل game-assetto.png
      tag: '-58%',
      genre: 'Racing / Simulation',
      mode: 'Single & Multiplayer',
      platform: 'PC / Consoles',
      oldPrice: '$60',
      newPrice: '$25',
      discount: '-58%',
      description: 'Hardcore racing simulator focused on realistic handling and mod support.',
      features: [
        'Highly realistic physics engine',
        'Support for mods and custom content',
        'Track days and racing events',
        'Multiple camera and control options'
      ],
      release: '2014',
      dev: 'Kunos Simulazioni',
      langs: 'Multiple languages'
    },

    'wrc-generations': {
      title: 'WRC Generations',
      heroTitle: 'WRC Generations',
      image: 'assets/images/30.jfif', // ✅ بدل game-wrc.png
      tag: '-49%',
      genre: 'Rally Racing',
      mode: 'Single & Multiplayer',
      platform: 'PC / Consoles',
      oldPrice: '$65',
      newPrice: '$33',
      discount: '-49%',
      description: 'Rally racing game featuring official WRC cars, teams, and stages.',
      features: [
        'Official WRC cars and teams',
        'Various rally stages and surfaces',
        'Career and championship modes',
        'Dynamic weather and time of day'
      ],
      release: '2022',
      dev: 'KT Racing',
      langs: 'Multiple languages'
    },

    'total-war-three-kingdoms': {
      title: 'Total War: Three Kingdoms',
      heroTitle: 'Total War: Three Kingdoms',
      image: 'assets/images/27.jfif', // ✅ بدل game-totalwar.png
      tag: '-51%',
      genre: 'Strategy',
      mode: 'Single Player',
      platform: 'PC',
      oldPrice: '$80',
      newPrice: '$39',
      discount: '-51%',
      description: 'Historical strategy game combining turn-based empire management and real-time battles.',
      features: [
        'Turn-based campaign map',
        'Real-time tactical battles',
        'Character and relationship system',
        'Romance and Records modes'
      ],
      release: '2019',
      dev: 'Creative Assembly',
      langs: 'Multiple languages'
    },

    'company-of-heroes-3': {
      title: 'Company of Heroes 3',
      heroTitle: 'Company of Heroes 3',
      image: 'assets/images/28.jfif', // ✅ بدل game-coh3.png
      tag: '-36%',
      genre: 'Strategy / RTS',
      mode: 'Single & Multiplayer',
      platform: 'PC',
      oldPrice: '$72',
      newPrice: '$46',
      discount: '-36%',
      description: 'World War II real-time strategy game with dynamic campaigns and tactical combat.',
      features: [
        'Dynamic campaign map',
        'Destructible environments',
        'Infantry and vehicle tactics',
        'Single-player and multiplayer modes'
      ],
      release: '2023',
      dev: 'Relic Entertainment',
      langs: 'Multiple languages'
    },

    'starcraft-ii': {
      title: 'StarCraft II',
      heroTitle: 'StarCraft II',
      image: 'assets/images/29.jfif', // ✅ بدل game-starcraft2.png
      tag: '-55%',
      genre: 'Sci-Fi / Strategy',
      mode: 'Single & Multiplayer',
      platform: 'PC',
      oldPrice: '$40',
      newPrice: '$18',
      discount: '-55%',
      description: 'Sci-fi RTS with three unique factions and competitive multiplayer.',
      features: [
        'Three unique races: Terran, Zerg, Protoss',
        'Story campaigns and co-op missions',
        'Highly competitive multiplayer scene',
        'Custom maps and arcade modes'
      ],
      release: '2010',
      dev: 'Blizzard Entertainment',
      langs: 'Multiple languages'
    },

    'stellaris': {
      title: 'Stellaris',
      heroTitle: 'Stellaris',
      image: 'assets/images/31.jfif', // ✅ بدل game-stellaris.png
      tag: '-47%',
      genre: 'Strategy / Space',
      mode: 'Single & Multiplayer',
      platform: 'PC / Consoles',
      oldPrice: '$55',
      newPrice: '$29',
      discount: '-47%',
      description: 'Grand strategy game set in space where you build and manage a galactic empire.',
      features: [
        'Explore and colonize star systems',
        'Diplomacy, war, and espionage',
        'Multiple alien species and ethics',
        'Random events and narrative content'
      ],
      release: '2016',
      dev: 'Paradox Interactive',
      langs: 'Multiple languages'
    }
  };

  // قراءة id من الرابط
  const params = new URLSearchParams(window.location.search);
  const gameId = params.get('id') || 'elden-ring';
  const game = games[gameId] || games['elden-ring'];

  // عناصر الهيرو
  const heroTitleEl = document.getElementById('game-hero-title');
  const breadcrumbEl = document.getElementById('game-breadcrumb');

  // عناصر الصورة
  const imgEl = document.getElementById('game-image');
  const tagEl = document.getElementById('game-tag');

  // عناصر النصوص
  const titleEl = document.getElementById('game-title');
  const genreEl = document.getElementById('game-genre');
  const modeEl = document.getElementById('game-mode');
  const platformEl = document.getElementById('game-platform');

  const oldPriceEl = document.getElementById('game-old-price');
  const newPriceEl = document.getElementById('game-new-price');
  const discountEl = document.getElementById('game-discount');

  const descEl = document.getElementById('game-description');
  const featuresEl = document.getElementById('game-features');

  const releaseEl = document.getElementById('game-release');
  const devEl = document.getElementById('game-dev');
  const langsEl = document.getElementById('game-langs');

  // تعبئة البيانات في الصفحة
  heroTitleEl.textContent = game.heroTitle;
  breadcrumbEl.textContent = `Home > Our Shop > ${game.title}`;

  imgEl.src = game.image;
  imgEl.alt = game.title;
  if (tagEl) tagEl.textContent = game.tag || '';

  titleEl.textContent = game.title;
  genreEl.textContent = game.genre;
  modeEl.textContent = game.mode;
  platformEl.textContent = game.platform;

  oldPriceEl.textContent = game.oldPrice;
  newPriceEl.textContent = game.newPrice;
  discountEl.textContent = game.discount || '';

  descEl.textContent = game.description;

  // المميزات
  featuresEl.innerHTML = '';
  (game.features || []).forEach(f => {
    const li = document.createElement('li');
    li.textContent = '✔ ' + f;
    featuresEl.appendChild(li);
  });

  releaseEl.textContent = game.release;
  devEl.textContent = game.dev;
  langsEl.textContent = game.langs;
});
