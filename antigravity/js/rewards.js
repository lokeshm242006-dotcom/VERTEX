/**
 * VIRTEX - Daily Rewards & Loot Vault Management
 * 7-Day login streak claimer, particle confetti & XP progression.
 */

class RewardsManager {
  constructor() {
    this.rewards = window.VIRTEX_DATA.dailyRewards;
    this.container = document.getElementById('rewards-streak-grid');
    this.render();
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = this.rewards
      .map((r) => {
        let statusBadge = '';
        let btnHtml = '';

        if (r.claimed) {
          statusBadge = '<span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-muted);">CLAIMED</span>';
          btnHtml = `<button class="btn btn-outline btn-sm" disabled style="opacity:0.4; cursor:not-allowed;">✓ CLAIMED</button>`;
        } else if (r.isToday) {
          statusBadge = '<span class="badge badge-new">AVAILABLE TODAY</span>';
          btnHtml = `<button class="btn btn-primary btn-sm" onclick="window.rewardsManager.claimDayReward(${r.day})">⚡ CLAIM</button>`;
        } else {
          statusBadge = `<span class="badge" style="color:var(--text-muted);">DAY ${r.day}</span>`;
          btnHtml = `<button class="btn btn-outline btn-sm" disabled style="opacity:0.4; cursor:not-allowed;">🔒 LOCKED</button>`;
        }

        return `
        <div class="reward-day-card ${r.claimed ? 'claimed' : ''} ${r.isToday ? 'active-today' : ''} ${r.isMythic ? 'mythic-day' : ''}">
          <div style="width:100%; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-family:var(--font-tech); font-weight:700; font-size:0.85rem; color:${r.isMythic ? '#ffd700' : 'var(--neon-cyan)'};">DAY 0${r.day}</span>
            ${r.isMythic ? '<span class="badge badge-mythic">MYTHIC</span>' : ''}
          </div>

          <div class="reward-icon">${r.icon}</div>
          <div class="reward-amount">${r.reward}</div>
          
          <div style="margin-top:14px; width:100%;">
            ${btnHtml}
          </div>
        </div>
      `;
      })
      .join('');
  }

  claimDayReward(day) {
    const r = this.rewards.find((x) => x.day === day);
    if (!r || r.claimed) return;

    r.claimed = true;
    r.isToday = false;

    // Add V-Credits & XP
    const creditsToAdd = typeof r.amount === 'number' ? r.amount : 1500;
    const xpToAdd = 2500;

    if (window.VIRTEX_APP) {
      window.VIRTEX_APP.addPlayerRewards(xpToAdd, creditsToAdd);
      window.VIRTEX_APP.showToast(
        '🎁 Daily Streak Claimed!',
        `Received +${creditsToAdd.toLocaleString()} V-Credits and +${xpToAdd.toLocaleString()} XP!`,
        'reward'
      );
    }

    if (window.cyberAudio) window.cyberAudio.playRewardClaim();
    this.render();
  }
}

window.RewardsManager = RewardsManager;
