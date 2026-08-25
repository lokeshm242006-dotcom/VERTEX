/**
 * VIRTEX - Futuristic Cyber Store & Marketplace Manager
 * Item inspection modal, currency deduction & instant unlock inventory.
 */

class StoreManager {
  constructor() {
    this.items = window.VIRTEX_DATA.storeItems;
    this.container = document.getElementById('store-grid');
    this.render();
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = this.items
      .map((item) => {
        let badgeClass = 'badge-rare';
        if (item.rarity === 'MYTHIC') badgeClass = 'badge-mythic';
        if (item.rarity === 'LEGENDARY') badgeClass = 'badge-legendary';
        if (item.rarity === 'EPIC') badgeClass = 'badge-epic';

        return `
        <div class="store-item-card cyber-card reveal-on-scroll">
          <div class="store-item-preview" style="background:radial-gradient(circle at center, rgba(157, 78, 221, 0.25) 0%, #060919 80%);">
            <div style="font-size:4.5rem; filter:drop-shadow(0 0 20px rgba(0, 240, 255, 0.5)); transform:rotate(-5deg);">${item.icon}</div>
            <div style="position:absolute; top:12px; left:12px;">
              <span class="badge ${badgeClass}">${item.badge}</span>
            </div>
          </div>

          <div class="store-item-body">
            <div style="font-family:var(--font-tech); font-size:0.85rem; color:var(--neon-cyan); font-weight:700;">${item.category}</div>
            <h4 class="store-item-title">${item.title}</h4>
            <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.4;">${item.desc}</p>

            <div class="store-price-row">
              <div class="store-price">🪙 ${item.price.toLocaleString()} $VTX</div>
              <button class="btn btn-outline btn-sm" onclick="window.storeManager.openInspectModal('${item.id}')">
                🔍 INSPECT & BUY
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join('');
  }

  openInspectModal(itemId) {
    const item = this.items.find((x) => x.id === itemId);
    if (!item) return;

    if (window.cyberAudio) window.cyberAudio.playModalOpen();

    const userCredits = window.VIRTEX_DATA.user.vCredits;
    const canAfford = userCredits >= item.price;

    const modalBody = `
      <div style="display:flex; flex-direction:column; gap:24px;">
        <div style="display:flex; align-items:center; justify-content:center; padding:30px; background:radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, #030612 80%); border-radius:var(--radius-lg); border:1px solid var(--border-glass);">
          <div style="font-size:6rem; filter:drop-shadow(0 0 30px rgba(0, 240, 255, 0.7)); animation:floatAnim 3s ease-in-out infinite;">
            ${item.icon}
          </div>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="badge badge-mythic">${item.rarity} ITEM</span>
            <span style="font-family:var(--font-tech); font-weight:700; color:var(--neon-cyan);">${item.category}</span>
          </div>
          <h3 style="font-size:1.6rem; color:#fff; margin-bottom:8px;">${item.title}</h3>
          <p style="font-size:0.95rem; color:var(--text-secondary); line-height:1.6;">${item.desc}</p>
        </div>

        <div style="background:rgba(6, 10, 25, 0.8); border:1px solid var(--border-subtle); padding:16px 20px; border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:0.8rem; color:var(--text-muted);">YOUR BALANCE</div>
            <div style="font-family:var(--font-display); font-size:1.2rem; color:#ffd700;">🪙 ${userCredits.toLocaleString()} $VTX</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.8rem; color:var(--text-muted);">ITEM PRICE</div>
            <div style="font-family:var(--font-display); font-size:1.3rem; color:#fff;">🪙 ${item.price.toLocaleString()} $VTX</div>
          </div>
        </div>

        ${
          !canAfford
            ? `<div style="color:#ff0055; font-size:0.9rem; font-weight:600; text-align:center;">⚠️ Insufficient V-Credits. Complete matches or claim daily rewards to earn more!</div>`
            : `<div style="color:var(--neon-green); font-size:0.9rem; text-align:center;">✓ Instant Neural Authorization Ready</div>`
        }
      </div>
    `;

    if (window.VIRTEX_APP) {
      window.VIRTEX_APP.openCustomModal(
        '⚡ ITEM BLUEPRINT INSPECT',
        modalBody,
        canAfford ? 'PURCHASE ITEM' : 'CLOSE',
        () => {
          if (!canAfford) return;

          // Deduct credits
          window.VIRTEX_DATA.user.vCredits -= item.price;
          window.VIRTEX_APP.updateUserHUD();

          if (window.cyberAudio) window.cyberAudio.playRewardClaim();
          window.VIRTEX_APP.showToast('Item Acquired!', `Equipped ${item.title} to your Neural Locker!`, 'success');
        }
      );
    }
  }
}

window.StoreManager = StoreManager;
