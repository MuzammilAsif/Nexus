const GAMES = [
  {
    id: 1, title: "Elden Ring",
    rating: 9.5, reviews: 128450,
    category: "popular",
    release_date: "2022-02-25",
    tagline: "The Lands Between await the Tarnished.",
    description: "Elden Ring is an action role-playing game set in the Lands Between, a realm shaped by the Elden Ring and the Erdtree. Crafted in collaboration between Hidetaka Miyazaki and George R.R. Martin, this vast open world rewards exploration with brutal yet satisfying combat and breathtaking discoveries.",
    genres: ["Action RPG", "Open World", "Fantasy"],
    developer: "FromSoftware",
    publisher: "Bandai Namco",
    platforms: ["PC", "PS5", "Xbox"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900_2x.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/E3Huy2cdih0?autoplay=1",
    steam_url: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    badge: "hot",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_e80a907c2c43337e53316c71555c3c3035a1045e.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_b1692e4278a06a32ab5a769a1f3f3fc7e34e1c58.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_b04fef059ca9e35a9a37f2f9e0fad5a0b4cbfdd6.jpg"
    ],
    reviews_data: [
      { name: "Eclipse_X", score: "10/10", text: "The most ambitious open world I've ever explored. Every corner holds a secret." },
      { name: "Void_Runner", score: "9/10", text: "Masterpiece. The boss fights are unlike anything else in gaming history." }
    ]
  },
  {
    id: 2, title: "Cyberpunk 2077",
    rating: 9.0, reviews: 95120,
    category: "popular",
    release_date: "2023-09-26",
    tagline: "Night City never sleeps — and neither will you.",
    description: "Set in the megalopolis of Night City, this open-world RPG lets you craft your own legend in a world of cyberware, crime, and corporate espionage. With the Phantom Liberty expansion, the story deepens into themes of loyalty, sacrifice, and survival.",
    genres: ["Action RPG", "Cyberpunk", "Open World"],
    developer: "CD Projekt RED",
    publisher: "CD Projekt",
    platforms: ["PC", "PS5", "Xbox"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_600x900_2x.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/BO8lX3hDU30?autoplay=1",
    steam_url: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
    badge: "hot",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_b529b0abc43f55ff8e1a70826c3c6a3e8e0f5c3c.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_b0d3b58c3e25b4af5f7b3a8b2a3e2ebe4f26b6b6.jpg"
    ],
    reviews_data: [
      { name: "NeonDrifter", score: "9/10", text: "Night City is the most realized fictional world in gaming. Stunning." },
      { name: "V_Always", score: "10/10", text: "Phantom Liberty transformed this into a must-play masterpiece." }
    ]
  },
  {
    id: 3, title: "Baldur's Gate 3",
    rating: 9.8, reviews: 215000,
    category: "popular",
    release_date: "2023-08-03",
    tagline: "Gather your party. The fate of worlds await.",
    description: "An epic RPG set in the Forgotten Realms where your choices matter more than ever. With unprecedented narrative depth, reactive companions, and emergent gameplay, Baldur's Gate 3 redefines what an RPG can be. Every playthrough reveals new stories.",
    genres: ["RPG", "Strategy", "Fantasy"],
    developer: "Larian Studios",
    publisher: "Larian Studios",
    platforms: ["PC", "PS5"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/library_600x900_2x.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/oLFgYJnIoR8?autoplay=1",
    steam_url: "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
    badge: "hot",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/ss_95b3d6beaad7bbee88a8e91a6a9b0f7e8b9d26b1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/ss_e66f6a5b3b6b5a8f5e1b1a2c4c7d3b6e8b9d26b1.jpg"
    ],
    reviews_data: [
      { name: "Tav_Prime", score: "10/10", text: "No game has ever offered this level of consequence and reactivity. Larian outdid everyone." },
      { name: "DiceRoller", score: "10/10", text: "600 hours in and still discovering new story paths. Unreal." }
    ]
  },
  {
    id: 4, title: "Alan Wake 2",
    rating: 9.2, reviews: 42000,
    category: "new",
    release_date: "2023-10-27",
    tagline: "A dark place. A dark story. Your darkest nightmare.",
    description: "Alan Wake returns in a psychological horror thriller that blurs the line between fiction and reality. Playing as both Alan Wake and FBI agent Saga Anderson, unravel a terrifying mystery woven through the Dark Place — where every word shapes reality.",
    genres: ["Horror", "Thriller", "Action"],
    developer: "Remedy Entertainment",
    publisher: "Epic Games Publishing",
    platforms: ["PC", "PS5", "Xbox"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1903440/library_600x900.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/1903440/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/1JWbNtLqBnQ?autoplay=1",
    steam_url: "https://store.steampowered.com/app/1903440/Alan_Wake_2/",
    badge: "new",
    screenshots: [],
    reviews_data: [
      { name: "DarkWriter", score: "9/10", text: "The most cinematic game I've ever played. Remedy are geniuses." }
    ]
  },
  {
    id: 5, title: "Starfield",
    rating: 7.8, reviews: 89500,
    category: "new",
    release_date: "2023-09-06",
    tagline: "Space is the final frontier — and it's yours.",
    description: "Bethesda's first new universe in 25 years offers over 1,000 planets to explore. As a member of Constellation, you'll uncover humanity's greatest mystery among the stars, crafting your ship, your crew, and your destiny in the void.",
    genres: ["RPG", "Sci-Fi", "Exploration"],
    developer: "Bethesda Game Studios",
    publisher: "Bethesda Softworks",
    platforms: ["PC", "Xbox"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/library_600x900_2x.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/pYqyVpCV-3c?autoplay=1",
    steam_url: "https://store.steampowered.com/app/1716740/Starfield/",
    badge: "new",
    screenshots: [],
    reviews_data: [
      { name: "OrbitPilot", score: "8/10", text: "The ship building and exploration mechanics are incredibly deep." }
    ]
  },
  {
    id: 6, title: "Lies of P",
    rating: 8.7, reviews: 31200,
    category: "new",
    release_date: "2023-09-19",
    tagline: "The truth will set you free. Or will it?",
    description: "A dark reimagining of Pinocchio set in the Belle Époque city of Krat, overrun by monstrous automatons. This Soulslike blends precise combat with a poignant narrative about humanity, deception, and what it means to truly live.",
    genres: ["Soulslike", "Action", "Gothic"],
    developer: "Round8 Studio",
    publisher: "Neowiz",
    platforms: ["PC", "PS5", "Xbox"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/library_600x900_2x.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/2P3HMEbOyRw?autoplay=1",
    steam_url: "https://store.steampowered.com/app/1627720/Lies_of_P/",
    badge: "new",
    screenshots: [],
    reviews_data: [
      { name: "P_Follows", score: "9/10", text: "The best Soulslike not made by FromSoftware. Beautiful and brutal." }
    ]
  },
  {
    id: 7, title: "GTA VI",
    rating: null, reviews: null,
    category: "upcoming",
    release_date: "2025-Q1",
    tagline: "Return to Vice City. Bigger. Bolder. Badder.",
    description: "Rockstar's most ambitious project ever returns to the neon-drenched streets of Vice City and the fictional state of Leonida. GTA VI promises the most immersive open world ever created, featuring a dual-protagonist story including the franchise's first female lead.",
    genres: ["Open World", "Crime", "Action"],
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    platforms: ["PS5", "Xbox", "PC"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_600x900_2x.jpg",
    banner: "https://images.hdqwalls.com/wallpapers/gta-6-vice-city-2025-4k-qd.jpg",
    trailer_url: "https://www.youtube.com/embed/QdBZExpgErs?autoplay=1",
    steam_url: "https://www.rockstargames.com/VI",
    badge: "upcoming",
    screenshots: [],
    reviews_data: []
  },
  {
    id: 8, title: "Monster Hunter Wilds",
    rating: null, reviews: null,
    category: "upcoming",
    release_date: "2025-02-28",
    tagline: "Hunt. Craft. Survive. Evolve.",
    description: "The next evolution of Monster Hunter arrives with Wilds — a breathtaking ecosystem where weather, terrain, and creature behavior dynamically interact. Hunt alongside companions in a living world where every creature tells a story of survival.",
    genres: ["Action", "RPG", "Hunting"],
    developer: "Capcom",
    publisher: "Capcom",
    platforms: ["PC", "PS5", "Xbox"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2246340/library_600x900_2x.jpg",
    banner: "https://cdn.cloudflare.steamstatic.com/steam/apps/2246340/page_bg_generated_v6b.jpg",
    trailer_url: "https://www.youtube.com/embed/2T0RqE_JKT8?autoplay=1",
    steam_url: "https://store.steampowered.com/app/2246340/Monster_Hunter_Wilds/",
    badge: "upcoming",
    screenshots: [],
    reviews_data: []
  },
  {
    id: 9, title: "Death Stranding 2",
    rating: null, reviews: null,
    category: "upcoming",
    release_date: "2025",
    tagline: "On the Beach. The journey continues.",
    description: "Hideo Kojima continues his genre-defying saga as Sam Porter Bridges returns for another harrowing journey. Death Stranding 2: On the Beach promises even more surreal landscapes, profound themes, and the unique strand-based social gameplay that made the original unforgettable.",
    genres: ["Adventure", "Sci-Fi", "Drama"],
    developer: "Kojima Productions",
    publisher: "Sony Interactive",
    platforms: ["PS5"],
    image: "https://image.api.playstation.com/vulcan/ap/rnd/202309/2219/6b577f8b9b8a3a2f0b5a65c3de90f5af7b3a50a0.png",
    banner: "https://image.api.playstation.com/vulcan/ap/rnd/202309/2219/6b577f8b9b8a3a2f0b5a65c3de90f5af7b3a50a0.png",
    trailer_url: "https://www.youtube.com/embed/UBbFBITdCLU?autoplay=1",
    steam_url: "https://store.steampowered.com/",
    badge: "upcoming",
    screenshots: [],
    reviews_data: []
  }
];

/* ════════════════════════════════════════
   STATE
════════════════════════════════════════ */
let currentCategory = 'popular';
let currentHeroIndex = 0;
let heroInterval;
let currentModalGame = null;
let wishlist = new Set();

const heroGames = GAMES.filter(g => g.category === 'popular' || g.id === 4);

/* ════════════════════════════════════════
   CURSOR
════════════════════════════════════════ */
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
});

function animateRing() {
  ringX += (mouseX - ringX - 18) * 0.12;
  ringY += (mouseY - ringY - 18) * 0.12;
  cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('button, a, [onclick]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width = '56px';
    cursorRing.style.height = '56px';
    cursor.style.opacity = '0.5';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursor.style.opacity = '1';
  });
});

/* ════════════════════════════════════════
   PARTICLES
════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.5 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ════════════════════════════════════════
   HERO
════════════════════════════════════════ */
function renderHero(idx) {
  const g = heroGames[idx];
  if (!g) return;

  document.getElementById('hero-bg').style.backgroundImage = `url('${g.banner || g.image}')`;
  document.getElementById('hero-title').innerHTML = g.title.replace(/(\w+)$/, '<em>$1</em>');
  document.getElementById('hero-rating').innerHTML = g.rating
    ? `★ ${g.rating}<span style="font-size:0.7rem;color:var(--text-dim);font-family:'Rajdhani',sans-serif;margin-left:0.3rem">/10</span>`
    : '<span style="color:var(--neon-purple);font-size:0.8rem;font-family:Rajdhani">COMING SOON</span>';
  document.getElementById('hero-genre').innerHTML = g.genres.map(genre =>
    `<span class="tag">${genre}</span>`).join('');
  document.getElementById('hero-desc').textContent = g.description.slice(0, 160) + '…';

  // Indicators
  const ind = document.getElementById('hero-indicators');
  ind.innerHTML = heroGames.map((_, i) =>
    `<div class="hero-dot ${i === idx ? 'active' : ''}" onclick="goHero(${i})"></div>`
  ).join('');
}

function goHero(idx) {
  currentHeroIndex = idx;
  renderHero(idx);
  clearInterval(heroInterval);
  heroInterval = setInterval(nextHero, 5000);
}

function nextHero() {
  currentHeroIndex = (currentHeroIndex + 1) % heroGames.length;
  renderHero(currentHeroIndex);
}

function heroExplore() {
  openModal(heroGames[currentHeroIndex]);
}

function scrollToGames() {
  document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
}

/* ════════════════════════════════════════
   PARALLAX
════════════════════════════════════════ */
document.getElementById('hero').addEventListener('mousemove', e => {
  const rect = document.getElementById('hero').getBoundingClientRect();
  const xPct = (e.clientX - rect.width / 2) / rect.width;
  const yPct = (e.clientY - rect.height / 2) / rect.height;
  document.getElementById('hero-bg').style.transform = `scale(1.08) translate(${xPct * -15}px, ${yPct * -10}px)`;
  document.getElementById('hero-content').style.transform = `translate(${xPct * 5}px, ${yPct * 5}px)`;
});
document.getElementById('hero').addEventListener('mouseleave', () => {
  document.getElementById('hero-bg').style.transform = 'scale(1.08) translate(0,0)';
  document.getElementById('hero-content').style.transform = 'translate(0,0)';
});

/* ════════════════════════════════════════
   CARD 3D TILT
════════════════════════════════════════ */
function addTiltEffect(card) {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const xPct = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const yPct = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    card.style.transform = `perspective(700px) rotateX(${-yPct * 6}deg) rotateY(${xPct * 8}deg) translateZ(10px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateZ(0)';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
}

/* ════════════════════════════════════════
   STAR RENDER
════════════════════════════════════════ */
function renderStars(rating, count = 5) {
  const full = Math.floor(rating / 2);
  const half = (rating / 2) % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < count; i++) {
    if (i < full) s += '★';
    else if (i === full && half) s += '⯨';
    else s += '☆';
  }
  return s;
}

/* ════════════════════════════════════════
   GAME GRID
════════════════════════════════════════ */
function renderGrid(category) {
  const grid = document.getElementById('game-grid');
  const games = GAMES.filter(g => g.category === category);

  grid.style.opacity = '0';
  setTimeout(() => {
    grid.innerHTML = games.map(g => `
      <div class="game-card" data-id="${g.id}" onclick="openModal(getGame(${g.id}))">
        ${g.badge ? `<span class="card-badge badge-${g.badge}">${g.badge === 'hot' ? '🔥 HOT' : g.badge === 'new' ? 'NEW' : 'SOON'}</span>` : ''}
        <button class="card-wishlist-btn ${wishlist.has(g.id) ? 'wished' : ''}"
          onclick="toggleWishlist(event, ${g.id})" title="Add to Wishlist">
          ${wishlist.has(g.id) ? '♥' : '♡'}
        </button>
        <div class="card-img-wrap">
          <img src="${g.image}" alt="${g.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x400/0a1428/00d4ff?text=${encodeURIComponent(g.title)}'">
          <div class="card-overlay"></div>
          <div class="card-quick-actions">
            <button class="qa-btn" title="Quick View" onclick="event.stopPropagation(); openModal(getGame(${g.id}))">👁</button>
            <button class="qa-btn" title="Watch Trailer" onclick="event.stopPropagation(); openTrailerDirect(${g.id})">▶</button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title">${g.title}</div>
          <div class="card-tagline">${g.tagline}</div>
          <div class="card-meta">
            <div class="card-rating">
              ${g.rating ? `★ ${g.rating}` : '<span style="color:var(--neon-purple);font-size:0.7rem">SOON</span>'}
            </div>
            ${g.reviews ? `<div class="card-reviews">${(g.reviews/1000).toFixed(1)}K reviews</div>` : ''}
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.game-card').forEach(addTiltEffect);
    grid.style.transition = 'opacity 0.4s';
    grid.style.opacity = '1';
  }, 150);
}

function setCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderGrid(cat);
}

function getGame(id) { return GAMES.find(g => g.id === id); }

/* ════════════════════════════════════════
   TOP RATED
════════════════════════════════════════ */
function renderTopRated() {
  const rated = GAMES.filter(g => g.rating).sort((a,b) => b.rating - a.rating);
  document.getElementById('top-rated-list').innerHTML = rated.map((g, i) => `
    <div class="tr-item" onclick="openModal(getGame(${g.id}))">
      <div class="tr-rank ${i < 3 ? 'top' : ''}">#${i+1}</div>
      <img class="tr-img" src="${g.image}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/50x70/0a1428/00d4ff'">
      <div class="tr-info">
        <div class="tr-title">${g.title}</div>
        <div class="tr-genre">${g.genres[0]}</div>
      </div>
      <div class="tr-bar">
        <div class="tr-bar-track">
          <div class="tr-bar-fill" style="width:${g.rating * 10}%"></div>
        </div>
      </div>
      <div class="tr-score">${g.rating}</div>
    </div>
  `).join('');
}

/* ════════════════════════════════════════
   FEATURED PICKS
════════════════════════════════════════ */
function renderFeaturedPicks() {
  const picks = [GAMES.find(g => g.id === 7), GAMES.find(g => g.id === 4)];
  document.getElementById('featured-picks').innerHTML = picks.map(g => `
    <div class="featured-card" onclick="openModal(getGame(${g.id}))" style="margin-bottom:1rem">
      <img src="${g.banner || g.image}" alt="${g.title}">
      <div class="featured-card-overlay">
        <div class="featured-card-title">${g.title}</div>
        <div class="featured-card-meta">
          <span>${g.genres[0]}</span>
          ${g.rating ? `<span>★ ${g.rating}</span>` : '<span style="color:var(--neon-purple)">Coming Soon</span>'}
        </div>
      </div>
    </div>
  `).join('');
}

/* ════════════════════════════════════════
   MODAL
════════════════════════════════════════ */
function openModal(game) {
  if (!game) return;
  currentModalGame = game;

  document.getElementById('modal-banner').src = game.banner || game.image;
  document.getElementById('modal-cover').src = game.image;
  document.getElementById('modal-title').textContent = game.title;
  document.getElementById('modal-tags').innerHTML = game.genres.map(g =>
    `<span class="tag">${g}</span>`).join('');

  if (game.rating) {
    document.getElementById('modal-score').textContent = game.rating;
    document.getElementById('modal-stars').innerHTML = renderStars(game.rating);
    document.getElementById('modal-review-count').innerHTML =
      `<strong>${game.reviews?.toLocaleString()}</strong> reviews`;
  } else {
    document.getElementById('modal-score').innerHTML = '<span style="font-size:1rem;color:var(--neon-purple)">TBA</span>';
    document.getElementById('modal-stars').innerHTML = '';
    document.getElementById('modal-review-count').innerHTML = '<span style="color:var(--text-dim)">Not yet released</span>';
  }

  document.getElementById('modal-desc').textContent = game.description;

  document.getElementById('modal-details').innerHTML = `
    <div class="detail-item"><label>Developer</label><value>${game.developer}</value></div>
    <div class="detail-item"><label>Publisher</label><value>${game.publisher}</value></div>
    <div class="detail-item"><label>Release Date</label><value>${game.release_date}</value></div>
    <div class="detail-item"><label>Platforms</label><value>${game.platforms.join(' · ')}</value></div>
  `;

  document.getElementById('btn-steam').href = game.steam_url;

  document.getElementById('modal-screenshots').innerHTML = game.screenshots?.map(s =>
    `<img src="${s}" alt="screenshot" loading="lazy">`
  ).join('') || '';

  document.getElementById('modal-reviews').innerHTML = game.reviews_data?.length
    ? `<div class="reviews-title">// PLAYER REVIEWS</div>` + game.reviews_data.map(r => `
      <div class="review-card">
        <div class="review-header">
          <div class="reviewer-avatar">${r.name[0]}</div>
          <div class="reviewer-name">${r.name}</div>
          <div class="review-score">★ ${r.score}</div>
        </div>
        <div class="review-text">${r.text}</div>
      </div>
    `).join('')
    : '';

  document.getElementById('game-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('game-modal').classList.remove('active');
  document.body.style.overflow = '';
  currentModalGame = null;
}

document.getElementById('game-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('game-modal')) closeModal();
});

/* ════════════════════════════════════════
   TRAILER
════════════════════════════════════════ */
function openTrailer() {
  if (!currentModalGame) return;
  document.getElementById('trailer-frame').src = currentModalGame.trailer_url;
  document.getElementById('trailer-modal').classList.add('active');
}

function openTrailerDirect(id) {
  const game = getGame(id);
  if (!game) return;
  currentModalGame = game;
  document.getElementById('trailer-frame').src = game.trailer_url;
  document.getElementById('trailer-modal').classList.add('active');
}

function closeTrailer() {
  document.getElementById('trailer-modal').classList.remove('active');
  document.getElementById('trailer-frame').src = '';
}

document.getElementById('trailer-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('trailer-modal')) closeTrailer();
});

/* ════════════════════════════════════════
   WISHLIST
════════════════════════════════════════ */
function toggleWishlist(e, id) {
  e.stopPropagation();
  const game = getGame(id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast(`💔 Removed "${game.title}" from wishlist`);
  } else {
    wishlist.add(id);
    showToast(`♥ Added "${game.title}" to wishlist`);
  }
  updateWishlistBtn();
  renderGrid(currentCategory);
}

function updateWishlistBtn() {
  const btn = document.getElementById('wishlist-btn');
  const count = document.getElementById('wishlist-count');
  btn.firstChild.textContent = wishlist.size > 0 ? '♥' : '♡';
  if (wishlist.size > 0) {
    count.style.display = 'flex';
    count.textContent = wishlist.size;
  } else {
    count.style.display = 'none';
  }
}

/* ════════════════════════════════════════
   SEARCH
════════════════════════════════════════ */
function toggleSearch() {
  const overlay = document.getElementById('search-overlay');
  overlay.classList.toggle('active');
  if (overlay.classList.contains('active')) {
    document.getElementById('search-input').focus();
    document.getElementById('search-results').innerHTML = '';
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function handleSearch(val) {
  const results = document.getElementById('search-results');
  if (!val.trim()) { results.innerHTML = ''; return; }
  const matches = GAMES.filter(g =>
    g.title.toLowerCase().includes(val.toLowerCase()) ||
    g.genres.some(genre => genre.toLowerCase().includes(val.toLowerCase()))
  );
  results.innerHTML = matches.length
    ? matches.map(g => `
      <div class="search-result-item" onclick="selectSearchResult(${g.id})">
        <img src="${g.image}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/50x70/0a1428/00d4ff'">
        <div class="sr-info">
          <h4>${g.title}</h4>
          <p>${g.genres.join(' · ')} | ${g.rating ? `★ ${g.rating}` : 'Coming Soon'}</p>
        </div>
      </div>`).join('')
    : `<div style="text-align:center;color:var(--text-dim);padding:2rem;font-family:'Rajdhani',sans-serif;letter-spacing:2px">NO GAMES FOUND</div>`;
}

function selectSearchResult(id) {
  toggleSearch();
  setTimeout(() => openModal(getGame(id)), 350);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeTrailer(); toggleSearch(); }
});

/* ════════════════════════════════════════
   TOAST
════════════════════════════════════════ */
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = msg;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

/* ════════════════════════════════════════
   NEWSLETTER
════════════════════════════════════════ */
function subscribeNewsletter() {
  showToast('🚀 You\'re subscribed! Welcome to NEXUS.');
}

/* ════════════════════════════════════════
   SCROLL ANIMATIONS (Intersection Observer)
════════════════════════════════════════ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function observeReveal(selector) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
  });
}

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
renderHero(0);
heroInterval = setInterval(nextHero, 5000);
renderGrid('popular');
renderTopRated();
renderFeaturedPicks();

setTimeout(() => {
  observeReveal('.game-card');
  observeReveal('.tr-item');
  observeReveal('.stat-item');
}, 500);