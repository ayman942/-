// Scene setup
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x667eea, 10, 50);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 15;
camera.position.y = 2;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Orbit controls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 5;
controls.maxDistance = 30;

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight1.position.set(5, 10, 5);
directionalLight1.castShadow = true;
scene.add(directionalLight1);

const directionalLight2 = new THREE.DirectionalLight(0xff00ff, 0.5);
directionalLight2.position.set(-5, 5, -5);
scene.add(directionalLight2);

const pointLight1 = new THREE.PointLight(0x00ffff, 1, 50);
pointLight1.position.set(10, 10, 10);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xff00ff, 1, 50);
pointLight2.position.set(-10, -10, -10);
scene.add(pointLight2);

// Particle background
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 100;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.1,
    color: 0xffffff,
    transparent: true,
    opacity: 0.6
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Text mesh variable
let textMesh;
let textMaterial;
let isRotating = true;
let isWireframe = false;

// Load font and create 3D text
const loader = new THREE.FontLoader();
loader.load('https://threejs.org/examples/fonts/helvetiker_bold.typeface.json', function (font) {
    const textGeometry = new THREE.TextGeometry('NICK', {
        font: font,
        size: 3,
        height: 1.5,
        curveSegments: 12,
        bevelEnabled: true,
        bevelThickness: 0.3,
        bevelSize: 0.2,
        bevelOffset: 0,
        bevelSegments: 8
    });

    textGeometry.center();

    textMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        metalness: 0.7,
        roughness: 0.2,
        emissive: 0x00ffff,
        emissiveIntensity: 0.3
    });

    textMesh = new THREE.Mesh(textGeometry, textMaterial);
    textMesh.castShadow = true;
    textMesh.receiveShadow = true;
    scene.add(textMesh);

    // Add glow effect
    const glowGeometry = textGeometry.clone();
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.3,
        side: THREE.BackSide
    });
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    glowMesh.scale.multiplyScalar(1.1);
    textMesh.add(glowMesh);
});

// Add floating geometric shapes
const shapes = [];
const geometries = [
    new THREE.BoxGeometry(0.5, 0.5, 0.5),
    new THREE.SphereGeometry(0.3, 16, 16),
    new THREE.TetrahedronGeometry(0.4),
    new THREE.OctahedronGeometry(0.4)
];

for (let i = 0; i < 20; i++) {
    const geometry = geometries[Math.floor(Math.random() * geometries.length)];
    const material = new THREE.MeshStandardMaterial({
        color: Math.random() * 0xffffff,
        metalness: 0.5,
        roughness: 0.5,
        transparent: true,
        opacity: 0.6
    });
    const mesh = new THREE.Mesh(geometry, material);
    
    mesh.position.x = (Math.random() - 0.5) * 30;
    mesh.position.y = (Math.random() - 0.5) * 30;
    mesh.position.z = (Math.random() - 0.5) * 30;
    
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;
    
    mesh.userData.rotationSpeed = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02
    };
    
    scene.add(mesh);
    shapes.push(mesh);
}

// Animation
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Rotate text
    if (textMesh && isRotating) {
        textMesh.rotation.y += 0.01;
        textMesh.rotation.x = Math.sin(time * 0.5) * 0.1;
        textMesh.position.y = Math.sin(time) * 0.5;
    }

    // Animate particles
    particlesMesh.rotation.y += 0.0005;
    particlesMesh.rotation.x += 0.0002;

    // Animate shapes
    shapes.forEach(shape => {
        shape.rotation.x += shape.userData.rotationSpeed.x;
        shape.rotation.y += shape.userData.rotationSpeed.y;
        shape.rotation.z += shape.userData.rotationSpeed.z;
        shape.position.y += Math.sin(time + shape.position.x) * 0.01;
    });

    // Animate lights
    pointLight1.position.x = Math.sin(time) * 15;
    pointLight1.position.z = Math.cos(time) * 15;
    pointLight2.position.x = Math.cos(time) * 15;
    pointLight2.position.z = Math.sin(time) * 15;

    controls.update();
    renderer.render(scene, camera);
}

animate();

// Event listeners
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Toggle rotation
document.getElementById('toggleRotation').addEventListener('click', function() {
    isRotating = !isRotating;
    this.textContent = isRotating ? 'Pause' : 'Play';
});

// Color picker
document.getElementById('colorPicker').addEventListener('input', function(e) {
    if (textMaterial) {
        const color = new THREE.Color(e.target.value);
        textMaterial.color = color;
        textMaterial.emissive = color;
    }
});

// Toggle wireframe
document.getElementById('toggleWireframe').addEventListener('click', function() {
    if (textMaterial) {
        isWireframe = !isWireframe;
        textMaterial.wireframe = isWireframe;
        this.textContent = isWireframe ? 'Solid' : 'Wireframe';
    }
});

// Reset camera
document.getElementById('resetCamera').addEventListener('click', function() {
    camera.position.set(0, 2, 15);
    controls.reset();
});
