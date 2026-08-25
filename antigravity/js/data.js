/**
 * VIRTEX - Platform Master Mock Data
 * Comprehensive dataset for games, tournaments, leaderboard, store, news, and community.
 */

window.VIRTEX_DATA = {
  // Current User Session Data
  user: {
    username: "CYBER_GHOST_99",
    clan: "NEXUS-PRIME",
    title: "Level 84 Cyber Lord",
    level: 84,
    currentXP: 84250,
    maxXP: 100000,
    vCredits: 4850,
    avatar: "assets/avatars/player-ghost.svg",
    globalRank: 14,
    matchesPlayed: 1420,
    totalWins: 1114,
    winRate: "78.4%",
    kdRatio: "3.42",
    achievementsUnlocked: 28,
    achievementsTotal: 35,
    recentMatches: [
      { game: "CyberStrike 2099", result: "VICTORY", score: "42 - 18", kd: "22/4/11", time: "12m ago" },
      { game: "Quantum Drift", result: "VICTORY", score: "1st Place", kd: "Lap: 1:12.4", time: "1h ago" },
      { game: "Solaris Siege", result: "DEFEAT", score: "Stage 9", kd: "84K Dmg", time: "3h ago" },
      { game: "Void Nexus", result: "VICTORY", score: "Match Won", kd: "18/3/9", time: "5h ago" }
    ]
  },

  // Games Library (Action, Adventure, Racing, Strategy, Multiplayer, RPG, VR)
  games: [
    {
      id: "cyberstrike-2099",
      title: "CyberStrike 2099",
      genre: "Action",
      categories: ["action", "multiplayer"],
      rating: 4.9,
      playersOnline: "84.2K",
      badge: "HOT",
      tagline: "High-octane tactical neural shooter in a dystopian megacity.",
      description: "Step into the rain-slicked neon alleys of Neo-Veridia. Engage in ultra-fast 5v5 tactical neural combat featuring cybernetic augmentations, energy shields, and gravity-defying mobility.",
      developer: "VIRTEX Neural Studios",
      releaseDate: "2026",
      thumbGradient: "linear-gradient(135deg, #00f0ff, #7928ca)",
      thumbIcon: "⚡",
      bgArtwork: "cyberstrike"
    },
    {
      id: "quantum-drift",
      title: "Quantum Drift: Neo Tokyo",
      genre: "Racing",
      categories: ["racing", "multiplayer"],
      rating: 4.8,
      playersOnline: "62.4K",
      badge: "TRENDING",
      tagline: "Antigravity hovercraft racing with warp-speed physics.",
      description: "Pilot hypersonic quantum hover-racers across multi-tiered neon skylines. Utilize photon drafting, EMP pulses, and magnetic drift boosts to shatter sound barriers.",
      developer: "Hyperion Dynamics",
      releaseDate: "2026",
      thumbGradient: "linear-gradient(135deg, #ff007f, #9d4edd)",
      thumbIcon: "🏎️",
      bgArtwork: "quantumdrift"
    },
    {
      id: "solaris-siege",
      title: "Solaris Siege: Galaxy",
      genre: "Strategy",
      categories: ["strategy", "multiplayer"],
      rating: 4.7,
      playersOnline: "45.8K",
      badge: "POPULAR",
      tagline: "Real-time orbital fleet warfare and planet colonization.",
      description: "Command colossal dreadnoughts and quantum swarms in massive 64-player galactic conquest battles. Build orbital battlements and deploy neural defense matrices.",
      developer: "Aegis Interactive",
      releaseDate: "2025",
      thumbGradient: "linear-gradient(135deg, #0077ff, #00ff88)",
      thumbIcon: "🌌",
      bgArtwork: "solarissiege"
    },
    {
      id: "void-nexus",
      title: "Void Nexus: Infinite",
      genre: "Adventure",
      categories: ["adventure", "action"],
      rating: 4.9,
      playersOnline: "58.1K",
      badge: "NEW",
      tagline: "Dimensional rift exploration and cosmic monster hunts.",
      description: "Traverse collapsed multiverses, discover forbidden alien relics, and master dark energy magic in this open-universe cooperative action RPG.",
      developer: "Chronos Labs",
      releaseDate: "2026",
      thumbGradient: "linear-gradient(135deg, #9d4edd, #00f0ff)",
      thumbIcon: "🪐",
      bgArtwork: "voidnexus"
    },
    {
      id: "neon-valkyrie",
      title: "Neon Valkyrie",
      genre: "Action",
      categories: ["action", "multiplayer"],
      rating: 4.8,
      playersOnline: "71.9K",
      badge: "HOT",
      tagline: "Hyper-stylish mecha swordplay and aerial combat.",
      description: "Equip titanium winged exo-frames and duel enemy titans across floating sky cities. Fluid parry mechanics, laser katanas, and orbital strikes.",
      developer: "VIRTEX Neural Studios",
      releaseDate: "2026",
      thumbGradient: "linear-gradient(135deg, #ff007f, #ffcc00)",
      thumbIcon: "⚔️",
      bgArtwork: "neonvalkyrie"
    },
    {
      id: "neural-syndicate",
      title: "Neural Syndicate",
      genre: "Multiplayer",
      categories: ["multiplayer", "strategy"],
      rating: 4.6,
      playersOnline: "39.4K",
      badge: "VR READY",
      tagline: "Cyberpunk espionage, stealth infiltrations, and netrunning.",
      description: "Assemble a syndicate of cyber hackers, mercs, and covert operatives. Break through corporate firewalls and seize proprietary zero-day AI cores.",
      developer: "Ghost Protocol Inc.",
      releaseDate: "2025",
      thumbGradient: "linear-gradient(135deg, #00ff88, #0077ff)",
      thumbIcon: "🤖",
      bgArtwork: "neuralsyndicate"
    }
  ],

  // Tournaments
  tournaments: [
    {
      id: "apex-cyber-clash",
      title: "Apex Cyber Clash 2026",
      game: "CyberStrike 2099",
      prizePool: "$250,000",
      targetDate: new Date(Date.now() + 48 * 3600 * 1000 + 15 * 60 * 1000).toISOString(),
      slotsTotal: 1024,
      slotsFilled: 894,
      status: "Registration Open",
      badge: "MAJOR CHAMPIONSHIP",
      format: "5v5 Double Elimination",
      region: "Global (Neural Cluster 1-4)"
    },
    {
      id: "neon-rift-masters",
      title: "Neon Rift Masters Grand Prix",
      game: "Quantum Drift",
      prizePool: "$100,000",
      targetDate: new Date(Date.now() + 120 * 3600 * 1000).toISOString(),
      slotsTotal: 512,
      slotsFilled: 412,
      status: "Starting Soon",
      badge: "PRO LEAGUE",
      format: "Solo Hypersonic Speed Trials",
      region: "North America & Europe"
    },
    {
      id: "quantum-strike-invitational",
      title: "Quantum Strike Invitational",
      game: "Solaris Siege",
      prizePool: "$75,000",
      targetDate: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
      slotsTotal: 256,
      slotsFilled: 250,
      status: "Almost Full",
      badge: "ELITE CUP",
      format: "32-Fleet Galactic Bracket",
      region: "Asia-Pacific & Global"
    }
  ],

  // Global Leaderboard
  leaderboard: {
    weekly: [
      { rank: 1, name: "KRONOS_PRIME", level: 99, score: "1,842,500", wins: 412, winRate: "89.2%", title: "Grand Titan", avatar: "👑" },
      { rank: 2, name: "VALKYRIE_99", level: 95, score: "1,620,100", wins: 388, winRate: "85.4%", title: "Apex Valkyrie", avatar: "⚡" },
      { rank: 3, name: "VOID_WALKER", level: 91, score: "1,490,800", wins: 360, winRate: "83.1%", title: "Dimension Lord", avatar: "🌌" },
      { rank: 4, name: "CYBER_GHOST_99", level: 84, score: "1,340,250", wins: 312, winRate: "78.4%", title: "Cyber Lord (YOU)", avatar: "👻" },
      { rank: 5, name: "NEO_PHANTOM", level: 82, score: "1,210,400", wins: 295, winRate: "76.0%", title: "Phantom Blade", avatar: "🗡️" },
      { rank: 6, name: "HYPER_SONIC", level: 80, score: "1,150,000", wins: 280, winRate: "74.8%", title: "Warp Master", avatar: "🚀" },
      { rank: 7, name: "AETHER_QUEEN", level: 79, score: "1,090,300", wins: 265, winRate: "73.2%", title: "Solar Archon", avatar: "✨" },
      { rank: 8, name: "GLITCH_RUNNER", level: 77, score: "985,000", wins: 250, winRate: "71.5%", title: "Zero Day", avatar: "👾" }
    ],
    monthly: [
      { rank: 1, name: "KRONOS_PRIME", level: 99, score: "7,420,000", wins: 1540, winRate: "88.7%", title: "Grand Titan", avatar: "👑" },
      { rank: 2, name: "VOID_WALKER", level: 91, score: "6,890,200", wins: 1420, winRate: "84.2%", title: "Dimension Lord", avatar: "🌌" },
      { rank: 3, name: "VALKYRIE_99", level: 95, score: "6,640,000", wins: 1390, winRate: "83.9%", title: "Apex Valkyrie", avatar: "⚡" },
      { rank: 4, name: "CYBER_GHOST_99", level: 84, score: "5,820,000", wins: 1114, winRate: "78.4%", title: "Cyber Lord (YOU)", avatar: "👻" },
      { rank: 5, name: "SHADOW_NET", level: 86, score: "5,410,000", wins: 1040, winRate: "77.1%", title: "Net Warden", avatar: "🕸️" }
    ],
    allTime: [
      { rank: 1, name: "KRONOS_PRIME", level: 99, score: "48,920,000", wins: 10420, winRate: "90.1%", title: "Eternal Titan", avatar: "👑" },
      { rank: 2, name: "VALKYRIE_99", level: 95, score: "42,150,000", wins: 9120, winRate: "86.5%", title: "Apex Valkyrie", avatar: "⚡" },
      { rank: 3, name: "NEXUS_OVERLORD", level: 97, score: "39,800,000", wins: 8840, winRate: "85.2%", title: "System Sovereign", avatar: "🔱" },
      { rank: 4, name: "CYBER_GHOST_99", level: 84, score: "31,420,000", wins: 6420, winRate: "78.4%", title: "Cyber Lord (YOU)", avatar: "👻" }
    ]
  },

  // Daily Streak Rewards
  dailyRewards: [
    { day: 1, reward: "500 V-Credits", icon: "💰", claimed: true, isToday: false },
    { day: 2, reward: "750 V-Credits", icon: "💰", claimed: true, isToday: false },
    { day: 3, reward: "Cyber Crate", icon: "📦", claimed: true, isToday: false },
    { day: 4, reward: "1,200 V-Credits", icon: "💰", claimed: false, isToday: true, amount: 1200 },
    { day: 5, reward: "Rare Hologram", icon: "🔮", claimed: false, isToday: false, amount: "Rare Hologram" },
    { day: 6, reward: "2,000 V-Credits", icon: "💰", claimed: false, isToday: false, amount: 2000 },
    { day: 7, reward: "Mythic Neo Blade", icon: "⚔️", claimed: false, isToday: false, isMythic: true, amount: "Mythic Skin" }
  ],

  // Store Items
  storeItems: [
    {
      id: "skin-katana-mythic",
      title: "Mythic Photon Katana",
      category: "Weapon FX",
      rarity: "MYTHIC",
      price: 2400,
      badge: "MYTHIC",
      icon: "⚔️",
      gradient: "linear-gradient(135deg, #ffd700, #ff007f)",
      desc: "Prismatic laser blade infused with supercharged neural plasma and custom kill animation."
    },
    {
      id: "skin-valkyrie-armor",
      title: "Neo Valkyrie Exo-Suit",
      category: "Player Skins",
      rarity: "LEGENDARY",
      price: 1800,
      badge: "LEGENDARY",
      icon: "🛡️",
      gradient: "linear-gradient(135deg, #00f0ff, #9d4edd)",
      desc: "Aerospace-grade titanium armor adorned with glowing ultraviolet reactive nano-fibers."
    },
    {
      id: "pet-cyber-wolf",
      title: "Holo-Cyber Wolf Companion",
      category: "Cyber Pets",
      rarity: "EPIC",
      price: 1200,
      badge: "EPIC",
      icon: "🐺",
      gradient: "linear-gradient(135deg, #00ff88, #0077ff)",
      desc: "Interactive holographic predator pet that reacts dynamically to your in-game emote actions."
    },
    {
      id: "avatar-glitch-phantom",
      title: "Glitch Phantom Mask",
      category: "Avatars",
      rarity: "RARE",
      price: 850,
      badge: "RARE",
      icon: "🎭",
      gradient: "linear-gradient(135deg, #9d4edd, #ff007f)",
      desc: "Animated cyber mask with responsive audio waveform eyes and glitch distortion trails."
    }
  ],

  // Community Feed
  communityPosts: [
    {
      id: "post-1",
      author: "Valkyrie_Queen",
      avatar: "⚡",
      badge: "Pro Player",
      time: "24m ago",
      text: "Just hit rank #2 globally in CyberStrike 2099! That 1v5 clutch on the Neo-Veridia rooftops was insane. Check out the tournament bracket this weekend! 🔥🚀",
      likes: 342,
      comments: 58,
      liked: false,
      tag: "#CyberStrike #Esports"
    },
    {
      id: "post-2",
      author: "Quantum_Drifter",
      avatar: "🏎️",
      badge: "Speedrunner",
      time: "1h ago",
      text: "New World Record on Neo Tokyo Speed Ring: 1:08.94! The new photon drift booster upgrade is completely cracked. Who is challenging the leaderboard? ⏱️⚡",
      likes: 512,
      comments: 94,
      liked: true,
      tag: "#QuantumDrift #WorldRecord"
    },
    {
      id: "post-3",
      author: "Nexus_Command",
      avatar: "🤖",
      badge: "VIRTEX Dev",
      time: "3h ago",
      text: "VIRTEX 3.4 Neural Update is rolling out! Enjoy 40% lower ping routing, 4K 144FPS cloud streaming, and our new Arcade Launcher mini-game. Drop your feedback below!",
      likes: 1280,
      comments: 310,
      liked: true,
      tag: "#VIRTEX #PatchNotes"
    }
  ],

  // Online Friends
  friends: [
    { name: "NEO_PHANTOM", game: "CyberStrike 2099", status: "ingame", avatar: "🗡️" },
    { name: "VALKYRIE_99", game: "In Lobby", status: "online", avatar: "⚡" },
    { name: "HYPER_SONIC", game: "Quantum Drift", status: "ingame", avatar: "🏎️" },
    { name: "CHRONO_KID", game: "Away", status: "idle", avatar: "⏳" }
  ],

  // News & Announcements
  news: [
    {
      id: "news-1",
      title: "VIRTEX 3.4 Neural Engine Architecture Deployed",
      tag: "Platform Update",
      date: "August 24, 2026",
      excerpt: "Our quantum server network now delivers sub-2ms ping across all continental clusters with seamless ray-traced cloud rendering.",
      readTime: "3 min read"
    },
    {
      id: "news-2",
      title: "$250,000 Apex Cyber Clash 2026 Registration Open",
      tag: "Esports",
      date: "August 22, 2026",
      excerpt: "Over 1,000 teams will battle across 3 intense weekends in the biggest tactical shooter tournament in virtual gaming history.",
      readTime: "4 min read"
    },
    {
      id: "news-3",
      title: "New Game Announcement: Void Nexus Infinite Expansion",
      tag: "Game Release",
      date: "August 20, 2026",
      excerpt: "Explore 14 new solar systems and battle colossal space leviathans in the upcoming Void Nexus Infinite universe update.",
      readTime: "5 min read"
    }
  ]
};
