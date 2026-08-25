/**
 * VIRTEX - Main Application Coordinator
 * Handles Navigation, Filtering, Modals, Profile Dashboard, Search, Stats Counters & Notifications.
 */

class VirtexApp {
  constructor() {
    this.audioBtn = document.getElementById('audio-toggle-btn');
    this.mobileToggle = document.getElementById('mobile-toggle');
    this.mobileDrawer = document.getElementById('mobile-drawer');
    this.mobileClose = document.getElementById('mobile-drawer-close');
    this.paletteModal = document.getElementById('palette-modal');
    this.customModal = document.getElementById('custom-modal');
    this.gameLauncherModal = document.getElementById('game-launcher-modal');
    this.loginModal = document.getElementById('login-modal');
    this.profileModal = document.getElementById('profile-modal');
    this.toastContainer = document.getElementById('toast-container');

    this.miniGame = null;
    this.activeGameFilter = 'all';

    this.init();
  }

  init() {
    this.initNavbar();
    this.initAudioToggle();
    this.initGamesLibrary();
    this.initCommunityFeed();
    this.initStatsCounters();
    this.initScrollReveals();
    this.initCommandPalette();
    this.initModals();
    this.updateUserHUD();

    // Instantiate sub-managers
    if (window.LiveStreamManager) window.liveStreamManager = new LiveStreamManager();
    if (window.TournamentsManager) window.tournamentsManager = new TournamentsManager();
    if (window.LeaderboardManager) window.leaderboardManager = new LeaderboardManager();
    if (window.RewardsManager) window.rewardsManager = new RewardsManager();
    if (window.StoreManager) window.storeManager = new StoreManager();

    // Welcome Toast
    setTimeout(() => {
      this.showToast(
        '⚡ Neural Link Synchronized',
        'Welcome to VIRTEX 3.0. 1.2M players online across all neural clusters.',
        'success'
      );
    }, 1200);
  }

  /* ------------------------------------------------------------------------
     1. Navigation & Header
     ------------------------------------------------------------------------ */
  initNavbar() {
    const navbar = document.getElementById('main-navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      this.updateActiveNavLink();
    });

    // Mobile drawer toggle
    if (this.mobileToggle && this.mobileDrawer) {
      this.mobileToggle.addEventListener('click', () => {
        this.mobileDrawer.classList.add('is-open');
        if (window.cyberAudio) window.cyberAudio.playClick();
      });
    }

    if (this.mobileClose && this.mobileDrawer) {
      this.mobileClose.addEventListener('click', () => {
        this.mobileDrawer.classList.remove('is-open');
      });
    }

    // Close mobile drawer when clicking links
    document.querySelectorAll('.mobile-drawer-links a').forEach((link) => {
      link.addEventListener('click', () => {
        if (this.mobileDrawer) this.mobileDrawer.classList.remove('is-open');
      });
    });

    // Hover audio feedback on all buttons and navlinks
    document.querySelectorAll('.btn, .nav-link, .filter-btn, .cyber-card').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (window.cyberAudio) window.cyberAudio.playHover();
      });
    });
  }

  updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  }

  initAudioToggle() {
    if (!this.audioBtn) return;

    if (window.cyberAudio && window.cyberAudio.enabled) {
      this.audioBtn.classList.add('is-active');
      const label = this.audioBtn.querySelector('.audio-label');
      if (label) label.textContent = 'SOUND: ON';
    }

    this.audioBtn.addEventListener('click', () => {
      const state = window.cyberAudio.toggleAudio();
      this.audioBtn.classList.toggle('is-active', state);
      const label = this.audioBtn.querySelector('.audio-label');
      if (label) label.textContent = state ? 'SOUND: ON' : 'SOUND: OFF';

      this.showToast(
        state ? '🔊 Audio FX Activated' : '🔇 Audio Muted',
        state ? 'Synthesized cyber audio feedback is now live.' : 'Audio has been silenced.',
        state ? 'success' : ''
      );
    });
  }

  /* ------------------------------------------------------------------------
     2. Games Library & Filter System
     ------------------------------------------------------------------------ */
  initGamesLibrary() {
    const container = document.getElementById('games-grid');
    const filterButtons = document.querySelectorAll('.game-filter-btn');
    const searchInput = document.getElementById('game-search-input');

    const render = () => {
      if (!container) return;
      const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

      const filtered = window.VIRTEX_DATA.games.filter((game) => {
        const matchesCategory =
          this.activeGameFilter === 'all' ||
          game.genre.toLowerCase() === this.activeGameFilter ||
          game.categories.includes(this.activeGameFilter);

        const matchesSearch =
          !query ||
          game.title.toLowerCase().includes(query) ||
          game.genre.toLowerCase().includes(query) ||
          game.tagline.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      });

      if (!filtered.length) {
        container.innerHTML = `
          <div style="grid-column:1/-1; text-align:center; padding:60px 20px;">
            <div style="font-size:3rem; margin-bottom:12px;">👾</div>
            <h4 style="font-size:1.4rem; color:#fff;">NO GAMES DETECTED</h4>
            <p style="color:var(--text-muted); margin-top:6px;">No neural titles match your search criteria. Try a different filter.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered
        .map((game) => {
          let badgeClass = 'badge-new';
          if (game.badge === 'HOT') badgeClass = 'badge-hot';
          if (game.badge === 'TRENDING') badgeClass = 'badge-trending';

          return `
          <div class="game-card cyber-card reveal-on-scroll">
            <div class="game-card-thumb-wrap" style="background:${game.thumbGradient}; display:flex; align-items:center; justify-content:center;">
              <div style="font-size:4.5rem; filter:drop-shadow(0 0 25px rgba(0, 240, 255, 0.7)); transform:scale(1.1);">${game.thumbIcon}</div>
              
              <div class="game-badge-dock">
                <span class="badge ${badgeClass}">${game.badge}</span>
              </div>

              <div class="game-rating-dock">
                ★ <span>${game.rating}</span>
              </div>
            </div>

            <div class="game-card-body">
              <div class="game-card-genre">⚡ ${game.genre}</div>
              <h3 class="game-card-title">${game.title}</h3>
              <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:16px; line-height:1.4;">${game.tagline}</p>

              <div class="game-card-meta">
                <div class="game-players-count">
                  <span class="pulse-dot" style="width:6px; height:6px; background:var(--neon-green); border-radius:50%;"></span>
                  <span>${game.playersOnline} Playing</span>
                </div>
                <div style="font-size:0.8rem; color:var(--text-muted);">${game.developer}</div>
              </div>

              <div class="game-card-actions">
                <button class="btn btn-glow-play btn-sm" onclick="window.VIRTEX_APP.openGameLauncher('${game.title}')">
                  ⚡ PLAY NOW
                </button>
                <button class="btn btn-outline btn-sm" onclick="window.VIRTEX_APP.openGameDetails('${game.id}')">
                  DETAILS
                </button>
              </div>
            </div>
          </div>
        `;
        })
        .join('');
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeGameFilter = btn.getAttribute('data-filter');
        if (window.cyberAudio) window.cyberAudio.playClick();
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        render();
      });
    }

    render();
  }

  openGameDetails(gameId) {
    const game = window.VIRTEX_DATA.games.find((x) => x.id === gameId);
    if (!game) return;

    if (window.cyberAudio) window.cyberAudio.playModalOpen();

    const bodyHtml = `
      <div style="display:flex; flex-direction:column; gap:20px;">
        <div style="height:200px; border-radius:var(--radius-lg); background:${game.thumbGradient}; display:flex; align-items:center; justify-content:center;">
          <div style="font-size:5.5rem; filter:drop-shadow(0 0 25px rgba(0, 240, 255, 0.8));">${game.thumbIcon}</div>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="badge badge-mythic">${game.genre}</span>
            <span style="color:#ffd700; font-family:var(--font-tech); font-weight:700; font-size:1.1rem;">★ ${game.rating} / 5.0</span>
          </div>
          <h3 style="font-size:1.8rem; color:#fff; margin-bottom:10px;">${game.title}</h3>
          <p style="font-size:1rem; color:var(--text-secondary); line-height:1.6;">${game.description}</p>
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; background:rgba(6, 10, 25, 0.8); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-subtle); text-align:center;">
          <div>
            <div style="font-size:0.75rem; color:var(--text-muted);">ACTIVE PLAYERS</div>
            <div style="font-family:var(--font-tech); font-size:1.2rem; font-weight:700; color:var(--neon-cyan);">${game.playersOnline}</div>
          </div>
          <div>
            <div style="font-size:0.75rem; color:var(--text-muted);">RELEASE</div>
            <div style="font-family:var(--font-tech); font-size:1.2rem; font-weight:700; color:#fff;">${game.releaseDate}</div>
          </div>
          <div>
            <div style="font-size:0.75rem; color:var(--text-muted);">LATENCY</div>
            <div style="font-family:var(--font-tech); font-size:1.2rem; font-weight:700; color:var(--neon-green);">< 1.4ms</div>
          </div>
        </div>
      </div>
    `;

    this.openCustomModal('⚡ GAME OVERVIEW & SPECS', bodyHtml, 'LAUNCH NEURAL STREAM', () => {
      this.openGameLauncher(game.title);
    });
  }

  /* ------------------------------------------------------------------------
     3. Game Launcher & In-Browser Playable Arcade Mini-Game
     ------------------------------------------------------------------------ */
  openGameLauncher(gameTitle = 'CYBER-RUNNER 2099') {
    if (!this.gameLauncherModal) return;

    if (window.cyberAudio) window.cyberAudio.playModalOpen();

    const titleEl = document.getElementById('launcher-game-title');
    if (titleEl) titleEl.textContent = `⚡ LAUNCHING: ${gameTitle.toUpperCase()}`;

    this.gameLauncherModal.classList.add('is-active');

    if (!this.miniGame) {
      this.miniGame = new CyberRunnerGame('minigame-canvas');
    }
    this.miniGame.start();
  }

  closeGameLauncher() {
    if (this.gameLauncherModal) {
      this.gameLauncherModal.classList.remove('is-active');
    }
    if (this.miniGame) {
      this.miniGame.stop();
    }
  }

  /* ------------------------------------------------------------------------
     4. Community Social Feed
     ------------------------------------------------------------------------ */
  initCommunityFeed() {
    const container = document.getElementById('community-feed-posts');
    if (!container) return;

    const render = () => {
      container.innerHTML = window.VIRTEX_DATA.communityPosts
        .map((p) => {
          return `
          <div class="post-card cyber-card reveal-on-scroll">
            <div class="post-header">
              <div class="post-author-box">
                <div style="width:40px; height:40px; border-radius:50%; background:var(--neon-cyan-dim); border:1px solid var(--neon-cyan); display:flex; align-items:center; justify-content:center; font-size:1.3rem;">
                  ${p.avatar}
                </div>
                <div>
                  <div class="post-author-name">${p.author} <span class="badge badge-rare" style="font-size:0.65rem; margin-left:4px;">${p.badge}</span></div>
                  <div class="post-timestamp">${p.time}</div>
                </div>
              </div>
              <span style="font-family:var(--font-tech); font-weight:700; font-size:0.85rem; color:var(--neon-purple);">${p.tag}</span>
            </div>

            <div class="post-content-text">${p.text}</div>

            <div class="post-actions-dock">
              <button class="post-act-btn ${p.liked ? 'liked' : ''}" onclick="window.VIRTEX_APP.togglePostLike('${p.id}')">
                ❤️ <span>${p.likes}</span> Likes
              </button>
              <button class="post-act-btn" onclick="window.VIRTEX_APP.openCommentModal('${p.id}')">
                💬 <span>${p.comments}</span> Comments
              </button>
              <button class="post-act-btn" onclick="window.VIRTEX_APP.sharePost('${p.id}')">
                🔗 Share
              </button>
            </div>
          </div>
        `;
        })
        .join('');
    };

    render();
  }

  togglePostLike(postId) {
    const post = window.VIRTEX_DATA.communityPosts.find((x) => x.id === postId);
    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    if (window.cyberAudio) window.cyberAudio.playClick();
    this.initCommunityFeed();
  }

  openCommentModal(postId) {
    if (window.cyberAudio) window.cyberAudio.playModalOpen();

    const bodyHtml = `
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div style="max-height:220px; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
          <div style="background:rgba(255,255,255,0.04); padding:10px 14px; border-radius:var(--radius-md);">
            <strong style="color:var(--neon-cyan); font-size:0.85rem;">ShadowPilot:</strong>
            <p style="font-size:0.9rem; color:#fff; margin-top:2px;">Insane skills! Let's team up for the Apex Clash.</p>
          </div>
          <div style="background:rgba(255,255,255,0.04); padding:10px 14px; border-radius:var(--radius-md);">
            <strong style="color:var(--text-purple); font-size:0.85rem;">ValkyrieFan:</strong>
            <p style="font-size:0.9rem; color:#fff; margin-top:2px;">GG! That final round was peak gaming.</p>
          </div>
        </div>

        <div>
          <label style="font-family:var(--font-tech); font-weight:700; color:#fff; display:block; margin-bottom:8px;">LEAVE A TRANSMISSION</label>
          <input type="text" id="community-comment-input" placeholder="Type your comment..." style="width:100%; background:rgba(0,0,0,0.5); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:12px 16px; color:#fff; font-family:var(--font-body); font-size:0.95rem;" />
        </div>
      </div>
    `;

    this.openCustomModal('💬 COMMUNITY DISCUSSION', bodyHtml, 'TRANSMIT COMMENT', () => {
      const input = document.getElementById('community-comment-input');
      if (input && input.value.trim()) {
        const post = window.VIRTEX_DATA.communityPosts.find((x) => x.id === postId);
        if (post) post.comments++;
        this.initCommunityFeed();
        this.showToast('Comment Posted!', 'Your message has been broadcast to the community.', 'success');
      }
    });
  }

  sharePost(postId) {
    if (window.cyberAudio) window.cyberAudio.playClick();
    navigator.clipboard?.writeText(window.location.href);
    this.showToast('Link Copied!', 'Transmission link copied to your neural clipboard.', 'purple');
  }

  /* ------------------------------------------------------------------------
     5. Animated Stats Counters on Scroll
     ------------------------------------------------------------------------ */
  initStatsCounters() {
    const statsSection = document.getElementById('stats-section');
    if (!statsSection) return;

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animated = true;
          this.runCounterAnimation();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(statsSection);
  }

  runCounterAnimation() {
    const counters = document.querySelectorAll('.stat-counter-val');
    counters.forEach((counter) => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
      const duration = 2000;
      const start = performance.now();

      const update = (time) => {
        const progress = Math.min(1, (time - start) / duration);
        const current = target * progress;
        counter.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  initScrollReveals() {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Command Palette (Ctrl+K / ⌘K)
     ------------------------------------------------------------------------ */
  initCommandPalette() {
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        this.toggleCommandPalette();
      }
      if (e.key === 'Escape') {
        this.closeAllModals();
      }
    });

    const triggerBtn = document.getElementById('palette-trigger-btn');
    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => this.toggleCommandPalette());
    }

    const input = document.getElementById('palette-search-input');
    const resultsContainer = document.getElementById('palette-results');

    if (input && resultsContainer) {
      input.addEventListener('input', () => {
        const query = input.value.toLowerCase().trim();
        if (!query) {
          this.renderDefaultPaletteResults();
          return;
        }

        const items = [
          ...window.VIRTEX_DATA.games.map((g) => ({ title: g.title, sub: `Game • ${g.genre}`, icon: g.thumbIcon, action: () => this.openGameLauncher(g.title) })),
          ...window.VIRTEX_DATA.tournaments.map((t) => ({ title: t.title, sub: `Tournament • ${t.prizePool}`, icon: '🏆', action: () => window.tournamentsManager.openRegisterModal(t.id) })),
          ...window.VIRTEX_DATA.storeItems.map((s) => ({ title: s.title, sub: `Store • 🪙 ${s.price}`, icon: s.icon, action: () => window.storeManager.openInspectModal(s.id) }))
        ];

        const matches = items.filter((x) => x.title.toLowerCase().includes(query) || x.sub.toLowerCase().includes(query));

        if (!matches.length) {
          resultsContainer.innerHTML = `<div style="text-align:center; padding:30px; color:var(--text-muted);">No commands found for "${query}"</div>`;
          return;
        }

        resultsContainer.innerHTML = matches
          .map(
            (m, i) => `
          <div class="palette-item" onclick="window.VIRTEX_APP.executePaletteAction(${i})">
            <div class="palette-item-left">
              <span class="palette-item-icon">${m.icon}</span>
              <div>
                <div class="palette-item-title">${m.title}</div>
                <div class="palette-item-subtitle">${m.sub}</div>
              </div>
            </div>
            <span style="font-size:0.8rem; color:var(--neon-cyan);">↵ Select</span>
          </div>
        `
          )
          .join('');

        this._currentPaletteMatches = matches;
      });
    }
  }

  toggleCommandPalette() {
    if (!this.paletteModal) return;
    const isOpen = this.paletteModal.classList.contains('is-active');
    if (isOpen) {
      this.paletteModal.classList.remove('is-active');
    } else {
      if (window.cyberAudio) window.cyberAudio.playModalOpen();
      this.paletteModal.classList.add('is-active');
      this.renderDefaultPaletteResults();
      const input = document.getElementById('palette-search-input');
      if (input) {
        input.value = '';
        setTimeout(() => input.focus(), 100);
      }
    }
  }

  renderDefaultPaletteResults() {
    const resultsContainer = document.getElementById('palette-results');
    if (!resultsContainer) return;

    const defaults = [
      { title: 'CyberStrike 2099', sub: 'Launch Tactical Neural Shooter', icon: '⚡', action: () => this.openGameLauncher('CyberStrike 2099') },
      { title: 'Apex Cyber Clash 2026', sub: 'Register for $250,000 Major', icon: '🏆', action: () => window.tournamentsManager.openRegisterModal('apex-cyber-clash') },
      { title: 'Player Profile & Stats', sub: 'Inspect Level 84 Cyber Lord', icon: '👤', action: () => this.openProfileModal() },
      { title: 'Loot Vault & Daily Rewards', sub: 'Claim Daily Login Streak', icon: '🎁', action: () => this.scrollToSection('rewards') },
      { title: 'Cyber Marketplace', sub: 'Browse Mythic Skins & Avatars', icon: '🪙', action: () => this.scrollToSection('store') }
    ];

    this._currentPaletteMatches = defaults;
    resultsContainer.innerHTML = defaults
      .map(
        (m, i) => `
      <div class="palette-item" onclick="window.VIRTEX_APP.executePaletteAction(${i})">
        <div class="palette-item-left">
          <span class="palette-item-icon">${m.icon}</span>
          <div>
            <div class="palette-item-title">${m.title}</div>
            <div class="palette-item-subtitle">${m.sub}</div>
          </div>
        </div>
        <span style="font-size:0.8rem; color:var(--neon-cyan);">↵ Go</span>
      </div>
    `
      )
      .join('');
  }

  executePaletteAction(index) {
    if (this._currentPaletteMatches && this._currentPaletteMatches[index]) {
      this.paletteModal.classList.remove('is-active');
      this._currentPaletteMatches[index].action();
    }
  }

  scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /* ------------------------------------------------------------------------
     8. Modals & Authentication
     ------------------------------------------------------------------------ */
  initModals() {
    // Backdrop click to close modals
    document.querySelectorAll('.modal-overlay').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('is-active');
          if (modal === this.gameLauncherModal && this.miniGame) {
            this.miniGame.stop();
          }
        }
      });
    });

    // Close buttons
    document.querySelectorAll('.modal-close-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.closeAllModals();
      });
    });
  }

  closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('is-active'));
    if (this.miniGame) this.miniGame.stop();
  }

  openCustomModal(title, bodyHtml, confirmText = 'CONFIRM', onConfirm = null) {
    if (!this.customModal) return;

    document.getElementById('custom-modal-title').textContent = title;
    document.getElementById('custom-modal-body').innerHTML = bodyHtml;

    const confirmBtn = document.getElementById('custom-modal-confirm');
    confirmBtn.textContent = confirmText;

    // Clone to remove previous event listeners
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);

    newConfirmBtn.addEventListener('click', () => {
      this.customModal.classList.remove('is-active');
      if (onConfirm) onConfirm();
    });

    this.customModal.classList.add('is-active');
  }

  openLoginModal() {
    if (window.cyberAudio) window.cyberAudio.playModalOpen();
    if (this.loginModal) this.loginModal.classList.add('is-active');
  }

  handleLoginSubmit(e) {
    e.preventDefault();
    if (this.loginModal) this.loginModal.classList.remove('is-active');
    if (window.cyberAudio) window.cyberAudio.playRewardClaim();
    this.showToast('Authentication Verified', 'Welcome back, Pilot. Neural connection authenticated.', 'success');
  }

  openProfileModal() {
    if (window.cyberAudio) window.cyberAudio.playModalOpen();
    if (this.profileModal) this.profileModal.classList.add('is-active');
  }

  /* ------------------------------------------------------------------------
     9. Player HUD & Rewards State
     ------------------------------------------------------------------------ */
  updateUserHUD() {
    const user = window.VIRTEX_DATA.user;
    const creditsEls = document.querySelectorAll('.user-credits-val');
    const xpBar = document.getElementById('profile-xp-fill');
    const xpText = document.getElementById('profile-xp-text');

    creditsEls.forEach((el) => {
      el.textContent = `🪙 ${user.vCredits.toLocaleString()} $VTX`;
    });

    if (xpBar && xpText) {
      const pct = Math.min(100, (user.currentXP / user.maxXP) * 100);
      xpBar.style.width = `${pct}%`;
      xpText.textContent = `${user.currentXP.toLocaleString()} / ${user.maxXP.toLocaleString()} XP (${pct.toFixed(0)}%)`;
    }
  }

  addPlayerRewards(xp, credits) {
    const user = window.VIRTEX_DATA.user;
    user.currentXP += xp;
    user.vCredits += credits;

    // Level up check
    if (user.currentXP >= user.maxXP) {
      user.level++;
      user.currentXP -= user.maxXP;
      user.maxXP = Math.floor(user.maxXP * 1.25);
      this.showToast('🚀 LEVEL UP!', `Congratulations! You advanced to Level ${user.level} Cyber Lord!`, 'reward');
    }

    this.updateUserHUD();
  }

  /* ------------------------------------------------------------------------
     10. Toast Notification Engine
     ------------------------------------------------------------------------ */
  showToast(title, message, type = 'normal') {
    if (!this.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `cyber-toast ${type === 'success' ? 'toast-success' : type === 'purple' ? 'toast-purple' : type === 'reward' ? 'toast-reward' : ''}`;

    let icon = '⚡';
    if (type === 'success') icon = '✓';
    if (type === 'purple') icon = '🔮';
    if (type === 'reward') icon = '🎁';

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-msg">${message}</div>
      </div>
    `;

    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastSlideOut 0.4s forwards';
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 400);
    }, 4500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.VIRTEX_APP = new VirtexApp();
});
