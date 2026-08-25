/**
 * VIRTEX - Global Leaderboard & Hall of Fame Manager
 * Dynamic timeframe tabs, top 3 podium spotlight & ranking tables.
 */

class LeaderboardManager {
  constructor() {
    this.currentTab = 'weekly';
    this.podiumEl = document.getElementById('leaderboard-podium');
    this.tableBodyEl = document.getElementById('leaderboard-tbody');
    this.tabButtons = document.querySelectorAll('.leaderboard-tab-btn');

    this.bindTabs();
    this.render();
  }

  bindTabs() {
    this.tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentTab = btn.getAttribute('data-tab');
        if (window.cyberAudio) window.cyberAudio.playClick();
        this.render();
      });
    });
  }

  render() {
    const list = window.VIRTEX_DATA.leaderboard[this.currentTab] || [];
    if (!list.length) return;

    // Render Podium (Top 3)
    const top3 = list.slice(0, 3);
    if (this.podiumEl && top3.length >= 3) {
      this.podiumEl.innerHTML = `
        <!-- Rank 2 (Silver) -->
        <div class="podium-card podium-rank-2 cyber-card">
          <div class="podium-crown">🥈</div>
          <div class="podium-avatar"><div style="font-size:2.8rem; display:flex; align-items:center; justify-content:center; height:100%;">${top3[1].avatar}</div></div>
          <div class="podium-name">${top3[1].name}</div>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">LVL ${top3[1].level} • ${top3[1].title}</div>
          <div class="podium-score">${top3[1].score} PTS</div>
          <div style="font-size:0.75rem; color:var(--neon-green); margin-top:4px;">Win Rate: ${top3[1].winRate}</div>
        </div>

        <!-- Rank 1 (Gold) -->
        <div class="podium-card podium-rank-1 cyber-card">
          <div class="podium-crown">👑</div>
          <div class="podium-avatar"><div style="font-size:2.8rem; display:flex; align-items:center; justify-content:center; height:100%;">${top3[0].avatar}</div></div>
          <div class="podium-name" style="font-size:1.35rem; color:#ffd700;">${top3[0].name}</div>
          <div style="font-size:0.85rem; color:var(--text-purple); margin-bottom:8px;">LVL ${top3[0].level} • ${top3[0].title}</div>
          <div class="podium-score" style="font-size:1.3rem; color:#ffd700;">${top3[0].score} PTS</div>
          <div style="font-size:0.8rem; color:var(--neon-green); margin-top:4px;">Win Rate: ${top3[0].winRate}</div>
        </div>

        <!-- Rank 3 (Bronze) -->
        <div class="podium-card podium-rank-3 cyber-card">
          <div class="podium-crown">🥉</div>
          <div class="podium-avatar"><div style="font-size:2.8rem; display:flex; align-items:center; justify-content:center; height:100%;">${top3[2].avatar}</div></div>
          <div class="podium-name">${top3[2].name}</div>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">LVL ${top3[2].level} • ${top3[2].title}</div>
          <div class="podium-score">${top3[2].score} PTS</div>
          <div style="font-size:0.75rem; color:var(--neon-green); margin-top:4px;">Win Rate: ${top3[2].winRate}</div>
        </div>
      `;
    }

    // Render Table (Rank 4+)
    const rest = list.slice(3);
    if (this.tableBodyEl) {
      this.tableBodyEl.innerHTML = rest
        .map((p) => {
          const isMe = p.name.includes('YOU');
          return `
          <tr style="${isMe ? 'background:rgba(0, 240, 255, 0.08); border-left:3px solid var(--neon-cyan);' : ''}">
            <td class="rank-number">#${p.rank}</td>
            <td>
              <div class="table-user-cell">
                <span style="font-size:1.4rem;">${p.avatar}</span>
                <div>
                  <div class="table-user-name" style="${isMe ? 'color:var(--neon-cyan);' : ''}">${p.name}</div>
                  <div style="font-size:0.75rem; color:var(--text-muted);">${p.title}</div>
                </div>
              </div>
            </td>
            <td><span class="badge ${p.level > 80 ? 'badge-epic' : 'badge-rare'}">LVL ${p.level}</span></td>
            <td><strong style="color:#fff; font-family:var(--font-tech); font-size:1.05rem;">${p.score}</strong></td>
            <td><span style="font-family:var(--font-tech); font-size:1rem; color:var(--text-secondary);">${p.wins} Wins</span></td>
            <td><span style="color:var(--neon-green); font-weight:700; font-family:var(--font-tech);">${p.winRate}</span></td>
            <td>
              <button class="btn btn-outline btn-sm" onclick="window.leaderboardManager.challengePlayer('${p.name}')">
                ⚔️ CHALLENGE
              </button>
            </td>
          </tr>
        `;
        })
        .join('');
    }
  }

  challengePlayer(playerName) {
    if (window.cyberAudio) window.cyberAudio.playClick();
    if (window.VIRTEX_APP) {
      window.VIRTEX_APP.showToast('Match Challenge Sent!', `Neural 1v1 duel invite transmitted to ${playerName}. Waiting for acceptance...`, 'purple');
    }
  }
}

window.LeaderboardManager = LeaderboardManager;
