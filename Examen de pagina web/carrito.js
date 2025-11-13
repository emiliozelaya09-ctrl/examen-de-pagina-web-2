// --- CONFIGURACIÓN DE FIREBASE (MANDATORIA) ---
// Ajusta estos valores con tu configuración real de Firebase (desde la consola de Firebase).
// Si no tienes Firebase, el código usará localStorage como respaldo.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, setDoc, onSnapshot, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "TU_API_KEY_AQUI",  // Reemplaza con tu API Key real
    authDomain: "TU_AUTH_DOMAIN_AQUI",  // Ej: "tu-proyecto.firebaseapp.com"
    projectId: "TU_PROJECT_ID_AQUI",  // Ej: "tu-proyecto"
    storageBucket: "TU_STORAGE_BUCKET_AQUI",  // Ej: "tu-proyecto.appspot.com"
    messagingSenderId: "TU_MESSAGING_SENDER_ID_AQUI",  // Ej: "123456789"
    appId: "TU_APP_ID_AQUI"  // Ej: "1:123456789:web:abcdef123456"
};

let app, db, auth;
try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
} catch (error) {
    console.warn("Firebase no configurado correctamente. Usando localStorage como respaldo.", error);
    app = null;  // Desactiva Firebase si falla
}

let userId = null;
let dbInitialized = false;

// Estado local del carrito (sincronizado con Firebase o localStorage)
let cartItems = [];
let currentView = 'products';  // 'products' o 'cart'

// Productos de ejemplo (expande esto con más productos o carga dinámicamente desde una API)
const products = [
    { id: 'p1', name: 'Camiseta', price: 20.00, image: 'https://via.placeholder.com/150' },
    { id: 'p2', name: 'Pantalones', price: 40.00, image: 'https://via.placeholder.com/150' },
    { id: 'p3', name: 'Zapatos', price: 60.00, image: 'https://via.placeholder.com/150' },
];
// ... (código anterior de carrito.js permanece igual)
// Función para inicializar Firebase Auth y obtener userId
async function initFirebaseAuth() {
    if (!app) return;  // Firebase no está configurado  }correctamente

    try {
        await signInAnonymously(auth);}
    catch (error) {
        console.error("Error al iniciar sesión anónimamente:", error);
        return;
    }}