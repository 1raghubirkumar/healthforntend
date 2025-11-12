/**
 * Three.js Holographic Background Animation
 * Subtle particle system with holographic orbs
 */

class HolographicBackground {
  constructor(containerId = 'three-background') {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.warn('Three.js container not found');
      return;
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particles = null;
    this.orbs = [];
    this.animationId = null;
    
    this.init();
  }

  init() {
    // Scene setup
    this.scene = new THREE.Scene();
    
    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 30;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    // Create particles
    this.createParticles();
    
    // Create holographic orbs
    this.createOrbs();

    // Handle resize
    window.addEventListener('resize', () => this.handleResize());
    
    // Start animation
    this.animate();
  }

  createParticles() {
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Color palette (cyan, blue, purple)
    const colorPalette = [
      new THREE.Color(0x00D4FF), // Cyan
      new THREE.Color(0x0066FF), // Blue
      new THREE.Color(0x7B2CBF), // Purple
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Random positions in a sphere
      const radius = 50 + Math.random() * 50;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Random color from palette
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  createOrbs() {
    const orbCount = 3;
    const orbColors = [
      new THREE.Color(0x00D4FF), // Cyan
      new THREE.Color(0x0066FF), // Blue
      new THREE.Color(0x7B2CBF), // Purple
    ];

    for (let i = 0; i < orbCount; i++) {
      const geometry = new THREE.SphereGeometry(2, 32, 32);
      const material = new THREE.MeshBasicMaterial({
        color: orbColors[i],
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
      });

      const orb = new THREE.Mesh(geometry, material);
      
      // Random initial position
      orb.position.x = (Math.random() - 0.5) * 40;
      orb.position.y = (Math.random() - 0.5) * 40;
      orb.position.z = (Math.random() - 0.5) * 40;
      
      // Store animation properties
      orb.userData = {
        speed: 0.01 + Math.random() * 0.02,
        radius: 15 + Math.random() * 10,
        angle: Math.random() * Math.PI * 2,
        verticalSpeed: 0.005 + Math.random() * 0.01,
        verticalOffset: orb.position.y
      };

      this.orbs.push(orb);
      this.scene.add(orb);
    }
  }

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate());

    // Rotate particles
    if (this.particles) {
      this.particles.rotation.y += 0.001;
      this.particles.rotation.x += 0.0005;
    }

    // Animate orbs
    this.orbs.forEach((orb, index) => {
      const data = orb.userData;
      
      // Circular motion
      data.angle += data.speed;
      orb.position.x = Math.cos(data.angle) * data.radius;
      orb.position.z = Math.sin(data.angle) * data.radius;
      
      // Vertical floating
      orb.position.y = data.verticalOffset + Math.sin(Date.now() * data.verticalSpeed + index) * 5;
      
      // Pulsing effect
      const scale = 1 + Math.sin(Date.now() * 0.001 + index) * 0.2;
      orb.scale.set(scale, scale, scale);
    });

    this.renderer.render(this.scene, this.camera);
  }

  handleResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.holographicBg = new HolographicBackground();
  });
} else {
  window.holographicBg = new HolographicBackground();
}

