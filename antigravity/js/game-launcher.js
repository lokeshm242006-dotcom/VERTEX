/**
 * VIRTEX - Playable In-Browser Arcade Mini-Game: "CYBER-RUNNER 2099"
 * Embedded within the Game Launcher Modal.
 */

class CyberRunnerGame {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.isRunning = false;
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('virtex_high_score') || '0', 10);
    this.player = { x: 50, y: 150, width: 34, height: 20, vy: 0, speed: 6, hp: 100 };
    this.obstacles = [];
    this.energyOrbs = [];
    this.lasers = [];
    this.particles = [];
    this.keys = {};
    this.spawnTimer = 0;
    this.orbTimer = 0;
    this.animationId = null;

    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'Space' && this.isRunning) {
        e.preventDefault();
        this.fireLaser();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // Touch controls support
    if (this.canvas) {
      this.canvas.addEventListener('touchstart', (e) => {
        if (!this.isRunning) return;
        const touch = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        const touchY = touch.clientY - rect.top;
        this.player.y = (touchY / rect.height) * this.canvas.height;
        this.fireLaser();
      });

      this.canvas.addEventListener('touchmove', (e) => {
        if (!this.isRunning) return;
        const touch = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        const touchY = touch.clientY - rect.top;
        this.player.y = Math.max(20, Math.min(this.canvas.height - 30, (touchY / rect.height) * this.canvas.height));
      });
    }
  }

  start() {
    this.canvas.width = this.canvas.clientWidth || 700;
    this.canvas.height = 360;
    this.isRunning = true;
    this.score = 0;
    this.player = { x: 60, y: this.canvas.height / 2, width: 32, height: 18, vy: 0, hp: 100 };
    this.obstacles = [];
    this.energyOrbs = [];
    this.lasers = [];
    this.particles = [];
    this.spawnTimer = 0;
    this.orbTimer = 0;

    if (this.animationId) cancelAnimationFrame(this.animationId);
    this.loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animationId) cancelAnimationFrame(this.animationId);
  }

  fireLaser() {
    if (window.cyberAudio) window.cyberAudio.playLaser();
    this.lasers.push({
      x: this.player.x + this.player.width,
      y: this.player.y + this.player.height / 2,
      vx: 12,
      size: 4
    });
  }

  createExplosion(x, y, color = '0, 240, 255') {
    for (let i = 0; i < 15; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        size: Math.random() * 3 + 1,
        color: color,
        alpha: 1,
        life: 25
      });
    }
  }

  loop() {
    if (!this.isRunning) return;

    this.update();
    this.render();

    this.animationId = requestAnimationFrame(() => this.loop());
  }

  update() {
    // Player movement
    if (this.keys['KeyW'] || this.keys['ArrowUp']) {
      this.player.y -= this.player.speed || 6;
    }
    if (this.keys['KeyS'] || this.keys['ArrowDown']) {
      this.player.y += this.player.speed || 6;
    }

    // Keep player in bounds
    this.player.y = Math.max(15, Math.min(this.canvas.height - this.player.height - 15, this.player.y));

    // Spawn obstacles
    this.spawnTimer++;
    if (this.spawnTimer > 45) {
      this.spawnTimer = 0;
      this.obstacles.push({
        x: this.canvas.width + 40,
        y: Math.random() * (this.canvas.height - 50) + 15,
        width: Math.random() * 20 + 20,
        height: Math.random() * 35 + 20,
        vx: -(Math.random() * 3 + 4 + this.score * 0.005),
        color: '#ff0055'
      });
    }

    // Spawn Energy Orbs
    this.orbTimer++;
    if (this.orbTimer > 60) {
      this.orbTimer = 0;
      this.energyOrbs.push({
        x: this.canvas.width + 30,
        y: Math.random() * (this.canvas.height - 40) + 20,
        radius: 8,
        vx: -3.5,
        pulse: 0
      });
    }

    // Update Lasers
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const laser = this.lasers[i];
      laser.x += laser.vx;

      // Check collision with obstacles
      for (let j = this.obstacles.length - 1; j >= 0; j--) {
        const obs = this.obstacles[j];
        if (
          laser.x > obs.x &&
          laser.x < obs.x + obs.width &&
          laser.y > obs.y &&
          laser.y < obs.y + obs.height
        ) {
          this.createExplosion(obs.x + obs.width / 2, obs.y + obs.height / 2, '255, 0, 85');
          if (window.cyberAudio) window.cyberAudio.playHit();
          this.obstacles.splice(j, 1);
          this.lasers.splice(i, 1);
          this.score += 50;
          break;
        }
      }

      if (laser && laser.x > this.canvas.width) {
        this.lasers.splice(i, 1);
      }
    }

    // Update Obstacles
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.x += obs.vx;

      // Check collision with player
      if (
        this.player.x < obs.x + obs.width &&
        this.player.x + this.player.width > obs.x &&
        this.player.y < obs.y + obs.height &&
        this.player.y + this.player.height > obs.y
      ) {
        this.createExplosion(this.player.x, this.player.y, '255, 0, 85');
        if (window.cyberAudio) window.cyberAudio.playHit();
        this.player.hp -= 34;
        this.obstacles.splice(i, 1);

        if (this.player.hp <= 0) {
          this.gameOver();
          return;
        }
      } else if (obs.x < -60) {
        this.obstacles.splice(i, 1);
        this.score += 10;
      }
    }

    // Update Energy Orbs
    for (let i = this.energyOrbs.length - 1; i >= 0; i--) {
      const orb = this.energyOrbs[i];
      orb.x += orb.vx;
      orb.pulse += 0.1;

      const dx = this.player.x + this.player.width / 2 - orb.x;
      const dy = this.player.y + this.player.height / 2 - orb.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 24) {
        this.createExplosion(orb.x, orb.y, '0, 240, 255');
        if (window.cyberAudio) window.cyberAudio.playRewardClaim();
        this.score += 100;
        this.player.hp = Math.min(100, this.player.hp + 15);
        this.energyOrbs.splice(i, 1);
      } else if (orb.x < -30) {
        this.energyOrbs.splice(i, 1);
      }
    }

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      p.alpha = p.life / 25;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Background Grid
    ctx.fillStyle = '#050714';
    ctx.fillRect(0, 0, w, h);

    // Speed Lines
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 30; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw Player (Futuristic Neon Hovercraft)
    ctx.save();
    ctx.translate(this.player.x, this.player.y);

    // Engine glow trail
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(-18, 9);
    ctx.lineTo(0, 13);
    ctx.fillStyle = '#00f0ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00f0ff';
    ctx.fill();

    // Craft Body
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(this.player.width, this.player.height / 2);
    ctx.lineTo(0, this.player.height - 2);
    ctx.lineTo(8, this.player.height / 2);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Draw Lasers
    ctx.strokeStyle = '#00f0ff';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#00f0ff';
    ctx.lineWidth = 3;
    this.lasers.forEach((l) => {
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(l.x + 14, l.y);
      ctx.stroke();
    });
    ctx.shadowBlur = 0;

    // Draw Obstacles (Cyber Red Mines/Blocks)
    this.obstacles.forEach((obs) => {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 0, 85, 0.85)';
      ctx.strokeStyle = '#ff0055';
      ctx.lineWidth = 2;
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ff0055';
      ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      ctx.restore();
    });

    // Draw Energy Orbs
    this.energyOrbs.forEach((orb) => {
      ctx.save();
      ctx.beginPath();
      const r = orb.radius + Math.sin(orb.pulse) * 2;
      ctx.arc(orb.x, orb.y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#00f0ff';
      ctx.shadowBlur = 18;
      ctx.shadowColor = '#00f0ff';
      ctx.fill();
      ctx.restore();
    });

    // Draw Particles
    this.particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    });

    // HUD Display
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 16px Orbitron, sans-serif';
    ctx.fillText(`SCORE: ${this.score}`, 20, 30);

    // HP Bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(w - 140, 16, 120, 12);
    ctx.fillStyle = this.player.hp > 40 ? '#00ff88' : '#ff0055';
    ctx.fillRect(w - 140, 16, (this.player.hp / 100) * 120, 12);
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 1;
    ctx.strokeRect(w - 140, 16, 120, 12);
    ctx.font = '600 11px Rajdhani, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('SHIELDS', w - 195, 26);
  }

  gameOver() {
    this.isRunning = false;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('virtex_high_score', this.highScore.toString());
    }

    // Award XP
    if (window.VIRTEX_APP) {
      const earnedXP = Math.floor(this.score / 2);
      const earnedCredits = Math.floor(this.score / 10);
      window.VIRTEX_APP.addPlayerRewards(earnedXP, earnedCredits);
    }

    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(5, 7, 17, 0.85)';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    ctx.font = '800 28px Orbitron, sans-serif';
    ctx.fillStyle = '#ff0055';
    ctx.textAlign = 'center';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ff0055';
    ctx.fillText('NEURAL LINK SEVERED', this.canvas.width / 2, this.canvas.height / 2 - 20);

    ctx.font = '600 18px Space Grotesk, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 0;
    ctx.fillText(`FINAL SCORE: ${this.score}  |  BEST: ${this.highScore}`, this.canvas.width / 2, this.canvas.height / 2 + 20);

    ctx.font = '700 14px Rajdhani, sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.fillText('PRESS "RETRY GAME" BUTTON BELOW TO RE-ENGAGE', this.canvas.width / 2, this.canvas.height / 2 + 55);
    ctx.textAlign = 'left';
  }
}

window.CyberRunnerGame = CyberRunnerGame;
