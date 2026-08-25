/**
 * VIRTEX - Live Gaming & Stream Broadcast Simulation
 * Canvas gameplay visualizer & interactive live chat stream.
 */

class LiveStreamManager {
  constructor() {
    this.canvas = document.getElementById('live-canvas-visualizer');
    this.chatContainer = document.getElementById('live-chat-messages');
    this.chatInput = document.getElementById('live-chat-input');
    this.chatSendBtn = document.getElementById('live-chat-send');
    this.viewerCountEl = document.getElementById('live-viewer-count');
    
    this.viewers = 24890;
    this.chatBots = [
      { user: "NeonSlayer", text: "THAT SNIPE WAS UNREAL! 🎯🔥", badge: "vip" },
      { user: "QuantumDrift99", text: "P3 is catching up in sector 4!", badge: "" },
      { user: "CyberMod", text: "Keep chat friendly! No spoilers.", badge: "mod" },
      { user: "AetheriaGamer", text: "VIRTEX neural ping is so clean today <1ms", badge: "" },
      { user: "GlitchMaster", text: "Pop the overdrive boost!! 🚀", badge: "" },
      { user: "ValkyrieFan", text: "GG WP! What a round!!", badge: "vip" }
    ];

    this.initCanvas();
    this.initChat();
    this.startViewerSimulation();
  }

  initCanvas() {
    if (!this.canvas) return;
    const ctx = this.canvas.getContext('2d');
    let angle = 0;

    const render = () => {
      if (!this.canvas) return;
      const w = (this.canvas.width = this.canvas.clientWidth || 600);
      const h = (this.canvas.height = this.canvas.clientHeight || 350);

      // Dark cyber arena gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#040714');
      grad.addColorStop(1, '#0c1432');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 3D Perspective Grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
      ctx.lineWidth = 1;
      const horizon = h * 0.45;

      // Vertical lines radiating
      for (let x = -w; x <= w * 2; x += 50) {
        ctx.beginPath();
        ctx.moveTo(w / 2, horizon);
        ctx.lineTo(x + Math.sin(angle) * 20, h);
        ctx.stroke();
      }

      // Horizontal moving lines
      for (let y = horizon; y < h; y += 18) {
        const offset = (angle * 30) % 18;
        ctx.beginPath();
        ctx.moveTo(0, y + offset);
        ctx.lineTo(w, y + offset);
        ctx.stroke();
      }

      // Glowing Neon Cyber Target Reticle & Combat Tracer
      ctx.save();
      const cx = w / 2 + Math.sin(angle * 1.5) * (w * 0.25);
      const cy = horizon + 40 + Math.cos(angle * 1.2) * 30;

      // Target reticle
      ctx.strokeStyle = '#00f0ff';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00f0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 36, cy);
      ctx.lineTo(cx + 36, cy);
      ctx.moveTo(cx, cy - 36);
      ctx.lineTo(cx, cy + 36);
      ctx.stroke();

      // Combat tracer laser
      ctx.strokeStyle = '#ff007f';
      ctx.shadowColor = '#ff007f';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.2, h);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.restore();

      // Simulated HUD Telemetry
      ctx.font = '600 12px Rajdhani, sans-serif';
      ctx.fillStyle = '#00f0ff';
      ctx.fillText('NEURAL BROADCAST // 4K 144FPS HDR', 20, 30);
      ctx.fillStyle = '#00ff88';
      ctx.fillText('PING: 1.1ms  |  JITTER: 0.02ms  |  LOSS: 0.00%', 20, 50);

      angle += 0.02;
      requestAnimationFrame(render);
    };

    render();
  }

  initChat() {
    if (this.chatSendBtn && this.chatInput) {
      const sendUserMessage = () => {
        const text = this.chatInput.value.trim();
        if (!text) return;

        this.appendChatMessage(window.VIRTEX_DATA.user.username, text, 'vip');
        this.chatInput.value = '';
        if (window.cyberAudio) window.cyberAudio.playClick();
      };

      this.chatSendBtn.addEventListener('click', sendUserMessage);
      this.chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendUserMessage();
      });
    }

    // Spawn bot messages periodically
    setInterval(() => {
      const randomBot = this.chatBots[Math.floor(Math.random() * this.chatBots.length)];
      this.appendChatMessage(randomBot.user, randomBot.text, randomBot.badge);
    }, 4500);
  }

  appendChatMessage(username, text, badgeType = '') {
    if (!this.chatContainer) return;

    const row = document.createElement('div');
    row.className = 'chat-msg-row';

    let badgeHtml = '';
    if (badgeType === 'mod') {
      badgeHtml = '<span class="chat-user-badge mod">[MOD]</span>';
    } else if (badgeType === 'vip') {
      badgeHtml = '<span class="chat-user-badge vip">[VIP]</span>';
    }

    row.innerHTML = `${badgeHtml}<strong class="chat-user-badge">${username}:</strong> <span class="chat-text">${this.escapeHtml(text)}</span>`;
    this.chatContainer.appendChild(row);

    // Keep scroll at bottom
    this.chatContainer.scrollTop = this.chatContainer.scrollHeight;

    // Prune excessive messages
    if (this.chatContainer.children.length > 40) {
      this.chatContainer.removeChild(this.chatContainer.firstChild);
    }
  }

  startViewerSimulation() {
    setInterval(() => {
      const delta = Math.floor((Math.random() - 0.48) * 15);
      this.viewers = Math.max(12000, this.viewers + delta);
      if (this.viewerCountEl) {
        this.viewerCountEl.textContent = this.viewers.toLocaleString() + ' Watching';
      }
    }, 3000);
  }

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}

window.LiveStreamManager = LiveStreamManager;
