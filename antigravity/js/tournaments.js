/**
 * VIRTEX - Tournament & Championship Management
 * Live countdown timers, registration modal & bracket inspection.
 */

class TournamentsManager {
  constructor() {
    this.tournaments = window.VIRTEX_DATA.tournaments;
    this.container = document.getElementById('tournaments-grid');
    this.render();
    this.startCountdownLoop();
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = this.tournaments
      .map((t, idx) => {
        return `
        <div class="tournament-card cyber-card reveal-on-scroll">
          <div class="tournament-card-header">
            <span class="badge ${idx === 0 ? 'badge-mythic' : 'badge-trending'}">${t.badge}</span>
            <span class="tournament-game-tag">⚡ ${t.game}</span>
          </div>

          <h3 class="tournament-title">${t.title}</h3>

          <div class="tournament-prize-box">
            <div class="prize-label">Guaranteed Prize Pool</div>
            <div class="prize-amount">${t.prizePool}</div>
          </div>

          <div class="tournament-timer-block">
            <div class="countdown-box" id="timer-${t.id}">
              <div class="countdown-unit"><span class="countdown-val" id="d-${t.id}">00</span><span class="countdown-lbl">Days</span></div>
              <span class="countdown-sep">:</span>
              <div class="countdown-unit"><span class="countdown-val" id="h-${t.id}">00</span><span class="countdown-lbl">Hours</span></div>
              <span class="countdown-sep">:</span>
              <div class="countdown-unit"><span class="countdown-val" id="m-${t.id}">00</span><span class="countdown-lbl">Mins</span></div>
              <span class="countdown-sep">:</span>
              <div class="countdown-unit"><span class="countdown-val" id="s-${t.id}">00</span><span class="countdown-lbl">Secs</span></div>
            </div>
          </div>

          <div class="tournament-meta-list">
            <div class="t-meta-row">
              <span class="t-meta-key">Format:</span>
              <span class="t-meta-val">${t.format}</span>
            </div>
            <div class="t-meta-row">
              <span class="t-meta-key">Slots Registered:</span>
              <span class="t-meta-val" id="slots-${t.id}">${t.slotsFilled} / ${t.slotsTotal}</span>
            </div>
            <div class="t-meta-row">
              <span class="t-meta-key">Region:</span>
              <span class="t-meta-val">${t.region}</span>
            </div>
          </div>

          <button class="btn btn-primary" onclick="window.tournamentsManager.openRegisterModal('${t.id}')">
            ⚡ JOIN TOURNAMENT
          </button>
        </div>
      `;
      })
      .join('');
  }

  startCountdownLoop() {
    const update = () => {
      const now = Date.now();
      this.tournaments.forEach((t) => {
        const target = new Date(t.targetDate).getTime();
        const diff = Math.max(0, target - now);

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        const dEl = document.getElementById(`d-${t.id}`);
        const hEl = document.getElementById(`h-${t.id}`);
        const mEl = document.getElementById(`m-${t.id}`);
        const sEl = document.getElementById(`s-${t.id}`);

        if (dEl) dEl.textContent = String(days).padStart(2, '0');
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(mins).padStart(2, '0');
        if (sEl) sEl.textContent = String(secs).padStart(2, '0');
      });
    };

    update();
    setInterval(update, 1000);
  }

  openRegisterModal(tournamentId) {
    const t = this.tournaments.find((x) => x.id === tournamentId);
    if (!t) return;

    if (window.cyberAudio) window.cyberAudio.playModalOpen();

    const modalBody = `
      <div style="display:flex; flex-direction:column; gap:20px;">
        <div style="background:rgba(0, 240, 255, 0.08); border:1px solid var(--border-glass); padding:16px; border-radius:var(--radius-md);">
          <div style="font-size:0.85rem; color:var(--neon-cyan); font-weight:700;">TOURNAMENT ENTRY</div>
          <h4 style="font-size:1.3rem; margin:4px 0 8px;">${t.title}</h4>
          <p style="font-size:0.9rem; color:var(--text-secondary);">Prize Pool: <strong style="color:#ffd700;">${t.prizePool}</strong> | Slots Remaining: ${t.slotsTotal - t.slotsFilled}</p>
        </div>

        <div>
          <label style="font-family:var(--font-tech); font-weight:700; color:#fff; display:block; margin-bottom:8px;">ROSTER SQUAD / TEAM NAME</label>
          <input type="text" id="tourney-team-input" value="${window.VIRTEX_DATA.user.clan}" style="width:100%; background:rgba(0,0,0,0.5); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:12px 16px; color:#fff; font-family:var(--font-body); font-size:1rem;" />
        </div>

        <div>
          <label style="font-family:var(--font-tech); font-weight:700; color:#fff; display:block; margin-bottom:8px;">LEAD PILOT / CAPTAIN</label>
          <input type="text" value="${window.VIRTEX_DATA.user.username} (Level 84)" disabled style="width:100%; background:rgba(255,255,255,0.05); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:12px 16px; color:var(--neon-cyan); font-family:var(--font-tech); font-size:1rem;" />
        </div>

        <div style="font-size:0.85rem; color:var(--text-muted);">
          ⚡ By registering, you agree to the VIRTEX Anti-Cheat Neural Code of Conduct and Zero-Latency Fair Play Charter.
        </div>
      </div>
    `;

    if (window.VIRTEX_APP) {
      window.VIRTEX_APP.openCustomModal('🏆 TOURNAMENT REGISTRATION', modalBody, 'CONFIRM REGISTRATION', () => {
        t.slotsFilled++;
        const slotsEl = document.getElementById(`slots-${t.id}`);
        if (slotsEl) slotsEl.textContent = `${t.slotsFilled} / ${t.slotsTotal}`;

        if (window.cyberAudio) window.cyberAudio.playRewardClaim();
        if (window.VIRTEX_APP) {
          window.VIRTEX_APP.showToast('Squad Registered!', `Your team has officially entered ${t.title}. Prepare for battle!`, 'success');
        }
      });
    }
  }
}

window.TournamentsManager = TournamentsManager;
