//1. Criar a cena
const cena = new THREE.Scene();

//2. Criar a câmera(o ponto de vista)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

// 3. Criar o renderizador (desenha a cena)
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('meuCanvas') });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 4. Criar um objeto simples (um cubo)
const geometria = new THREE.BoxGeometry(); // formato do cubo
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }); // cor verde
const cubo = new THREE.Mesh(geometria, material);
cena.add(cubo);

// 5. Posição da câmera
camera.position.z = 5;

// 6. Função que anima o cubo
function animar() {
  requestAnimationFrame(animar);
  cubo.rotation.x += 0.01; // gira no eixo X
  cubo.rotation.y += 0.01; // gira no eixo Y
  renderer.render(cena, camera);
}

animar();

document.addEventListener('mousemove', (event) => {
  cubo.rotation.x = event.clientY * 0.01;
  cubo.rotation.y = event.clientX * 0.01;
});

gsap.to(cubo.scale, { x: 2, y: 2, z: 2, duration: 1, yoyo: true, repeat: -1 });

