// Variables del juego
let wolfichas = 0;

// Elementos del DOM
const scoreDisplay = document.getElementById('score');
const wolfichaBtn = document.getElementById('wolficha-btn');
const saveBtn = document.getElementById('save-btn');
const loadBtn = document.getElementById('load-btn');

// Actualizar la interfaz en pantalla
function updateUI() {
    scoreDisplay.textContent = Math.floor(wolfichas);
}

// Evento al hacer clic en la Wolficha
wolfichaBtn.addEventListener('click', () => {
    wolfichas += 1; // Sube 1 wolficha por clic (puedes cambiarlo después)
    updateUI();
});

// Sistema de Guardado (LocalStorage)
saveBtn.addEventListener('click', () => {
    const gameState = {
        wolfichas: wolfichas
    };
    localStorage.setItem('wolfyClickerSave', JSON.stringify(gameState));
    alert('¡Partida guardada con éxito!');
});

// Sistema de Carga
loadBtn.addEventListener('click', () => {
    const savedGame = localStorage.getItem('wolfyClickerSave');
    if (savedGame) {
        const gameState = JSON.parse(savedGame);
        wolfichas = gameState.wolfichas;
        updateUI();
        alert('¡Partida cargada correctamente!');
    } else {
        alert('No se encontró ninguna partida guardada.');
    }
});

// Cargar automáticamente al iniciar la página (opcional, por si prefieres que cargue solo)
window.onload = () => {
    const savedGame = localStorage.getItem('wolfyClickerSave');
    if (savedGame) {
        const gameState = JSON.parse(savedGame);
        wolfichas = gameState.wolfichas;
        updateUI();
    }
};
