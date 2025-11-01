// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('webgl-canvas'),
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Camera position
camera.position.z = 5;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x667eea, 2, 100);
pointLight1.position.set(5, 5, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xf5576c, 2, 100);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

const pointLight3 = new THREE.PointLight(0x00f2fe, 1.5, 100);
pointLight3.position.set(0, 5, -5);
scene.add(pointLight3);

// Create main 3D object - Torus Knot
const torusGeometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const torusMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.7,
    roughness: 0.2,
    wireframe: false
});
const torusKnot = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(torusKnot);

// Create secondary object - Icosahedron
const icoGeometry = new THREE.IcosahedronGeometry(0.5, 0);
const icoMaterial = new THREE.MeshStandardMaterial({
    color: 0x667eea,
    metalness: 0.8,
    roughness: 0.3,
    wireframe: true
});
const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
icosahedron.position.set(3, 0, 0);
scene.add(icosahedron);

// Create particle system
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0xffffff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Mouse interaction
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) / windowHalfX;
    mouseY = (event.clientY - windowHalfY) / windowHalfY;
});

// Scroll interaction
let scrollY = 0;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});

// Animation loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();
    
    // Rotate main torus knot
    torusKnot.rotation.x = elapsedTime * 0.3;
    torusKnot.rotation.y = elapsedTime * 0.5;
    
    // Rotate icosahedron
    icosahedron.rotation.x = elapsedTime * 0.5;
    icosahedron.rotation.y = elapsedTime * 0.7;
    
    // Orbit icosahedron around center
    icosahedron.position.x = Math.cos(elapsedTime * 0.5) * 3;
    icosahedron.position.z = Math.sin(elapsedTime * 0.5) * 3;
    
    // Animate particles
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.03;
    
    // Smooth mouse interaction
    targetX = mouseX * 0.5;
    targetY = mouseY * 0.5;
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    
    // Animate lights
    pointLight1.position.x = Math.cos(elapsedTime * 0.5) * 5;
    pointLight1.position.z = Math.sin(elapsedTime * 0.5) * 5;
    
    pointLight2.position.x = Math.cos(elapsedTime * 0.7 + Math.PI) * 5;
    pointLight2.position.z = Math.sin(elapsedTime * 0.7 + Math.PI) * 5;
    
    // Scroll effect
    torusKnot.position.y = scrollY * 0.001;
    
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Start animation
animate();

// Add card hover effects
const cards = document.querySelectorAll('.card');
cards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        torusMaterial.color.setHex(0x667eea);
    });
    
    card.addEventListener('mouseleave', () => {
        torusMaterial.color.setHex(0xffffff);
    });
});

// Performance optimization for mobile
if (window.innerWidth < 768) {
    particlesMaterial.size = 0.015;
    renderer.setPixelRatio(1);
}
