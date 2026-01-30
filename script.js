// Variables globales
let scene, camera, renderer, stars = [];
let particles, particleSystem;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

// Inicializar Three.js
function init() {
    // Crear escena
    scene = new THREE.Scene();
    
    // Crear cámara
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 1000;
    
    // Crear renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('canvas-container').appendChild(renderer.domElement);
    
    // Crear estrellas
    createStars();
    
    // Eventos de mouse
    document.addEventListener('mousemove', onDocumentMouseMove);
    window.addEventListener('resize', onWindowResize);
    
    // Iniciar animación
    animate();
}

// Crear estrellas para el universo
function createStars() {
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 2,
        transparent: true,
        opacity: 0.8
    });
    
    const starVertices = [];
    
    for (let i = 0; i < 10000; i++) {
        const x = THREE.MathUtils.randFloatSpread(2000);
        const y = THREE.MathUtils.randFloatSpread(2000);
        const z = THREE.MathUtils.randFloatSpread(2000);
        
        starVertices.push(x, y, z);
    }
    
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    particleSystem = new THREE.Points(starGeometry, starMaterial);
    scene.add(particleSystem);
}

// Manejar movimiento del mouse
function onDocumentMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) * 0.05;
    mouseY = (event.clientY - windowHalfY) * 0.05;
}

// Manejar redimensión de ventana
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
}

// Función de animación principal
function animate() {
    requestAnimationFrame(animate);
    
    // Rotar estrellas
    particleSystem.rotation.x += 0.0005;
    particleSystem.rotation.y += 0.0005;
    
    // Mover cámara suavemente según posición del mouse
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    
    renderer.render(scene, camera);
}

// Obtener una frase aleatoria de la API
async function getQuote() {
    const button = document.getElementById('generate-btn');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const quoteBox = document.querySelector('.quote-box');
    
    // Mostrar estado de carga
    button.classList.add('loading');
    
    try {
        // Usar una API de frases o un array local si la API falla
        const response = await fetch('https://api.quotable.io/random');
        const data = await response.json();
        
        // Actualizar texto de la cita
        quoteText.textContent = `"${data.content}"`;
        quoteAuthor.textContent = `- ${data.author}`;
        
        // Mostrar animación de la cita
        quoteBox.classList.remove('show');
        void quoteBox.offsetWidth; // Forzar reflow
        quoteBox.classList.add('show');
    } catch (error) {
        console.error('Error obteniendo la cita:', error);
        
        // Array local de frases como fallback
        const quotes = [
            { text: "El universo es cambiante e incierto, pero tu determinación puede ser tu ancla.", author: "Cosmos" },
            { text: "Cada estrella que ves fue una vez invisible para ti.", author: "Universo" },
            { text: "La vida no se trata de encontrar a alguien que complemente tu existencia, sino de crearla.", author: "Realidad" },
            { text: "El tiempo es relativo, pero cada momento es tuyo para definir.", author: "Presente" },
            { text: "No busques la felicidad, créala.", author: "Sabiduría" },
            { text: "Tu mente es un universo infinito de posibilidades.", author: "Interior" },
            { text: "La verdad duele, pero libera.", author: "Realidad" },
            { text: "No temas al vacío, es donde comienza la creación.", author: "Nada" },
            { text: "Cada caída es una oportunidad para aprender a levantarte más fuerte.", author: "Resiliencia" },
            { text: "El miedo es solo una sombra de la ignorancia.", author: "Luz" }
        ];
        
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteText.textContent = `"${randomQuote.text}"`;
        quoteAuthor.textContent = `- ${randomQuote.author}`;
        
        // Mostrar animación de la cita
        quoteBox.classList.remove('show');
        void quoteBox.offsetWidth; // Forzar reflow
        quoteBox.classList.add('show');
    } finally {
        // Quitar estado de carga
        button.classList.remove('loading');
    }
}

// Evento para el botón de generar frase
document.getElementById('generate-btn').addEventListener('click', getQuote);

// Iniciar la aplicación cuando se cargue la página
window.onload = function() {
    init();
    
    // Mostrar el contenedor con animación
    document.querySelector('.quote-container').classList.add('fade-in');
};