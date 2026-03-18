// 1. Configuración global (Variables que no dependen del DOM)
const puzzleSize = 3; 
let pieces = [];

// --- FUNCIONES (Definidas como constantes/arrow functions) ---

// Definimos checkWin antes para que handleDrop pueda usarla
const checkWin = () => {
    const slots = document.querySelectorAll('.slot');
    let win = true;
    slots.forEach(slot => {
        const piece = slot.firstElementChild;
        // Verificamos si hay pieza y si su índice coincide con el del hueco
        if (!piece || piece.dataset.index !== slot.dataset.index) {
            win = false;
        }
    });
    if (win){
        Swal.fire({
            title: "<h2>Puzzle completo</h2>",
            html: `<p>Enhorabuena has completado el puzzle</p>`,
            icon: "success",
            confirmButtonText: "Cerrar"
        });
    } 
}

const handleDragStart = (e) => {
    e.target.classList.add('dragging');
    e.dataTransfer.setData('text/plain', e.target.id);
    e.dataTransfer.effectAllowed = 'move';
}

const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
    // Limpieza de seguridad visual
    document.querySelectorAll('.hovered').forEach(el => el.classList.remove('hovered'));
}

const handleDragOver = (e) => {
    e.preventDefault(); // OBLIGATORIO para permitir el drop
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('hovered');
}

const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('hovered');
}

const handleDrop = (e) => {
    e.preventDefault();
    const zonaDestino = e.currentTarget;
    zonaDestino.classList.remove('hovered');

    // Lógica del juego: Solo permitir si está vacío (slots) o si es el contenedor de piezas
    // El contenedor de piezas (piecesContainer) no tiene la clase 'slot', así que permite soltar siempre.
    if (zonaDestino.classList.contains('slot') && zonaDestino.hasChildNodes()) {
        return; 
    }

    const id = e.dataTransfer.getData('text/plain');
    const pieza = document.getElementById(id);

    if (pieza) {
        zonaDestino.appendChild(pieza);
        checkWin();
    }
}

const crearTablero = () => {
    const board = document.getElementById('board-container');
    board.innerHTML = ''; // Limpiamos por si acaso
    
    for (let i = 0; i < puzzleSize * puzzleSize; i++) {
        const slot = document.createElement('div');
        slot.classList.add('slot');
        slot.dataset.index = i; 
        
        slot.addEventListener('dragover', handleDragOver);
        slot.addEventListener('dragleave', handleDragLeave);
        slot.addEventListener('drop', handleDrop);
        
        board.appendChild(slot);
    }
}

const crearPiezas = () => {
    const piecesContainer = document.getElementById('pieces-container');
    piecesContainer.innerHTML = ''; // Limpiamos contenedor
    pieces = []; // Reiniciamos array

    for (let i = 0; i < puzzleSize * puzzleSize; i++) {
        const piece = document.createElement('div');
        piece.classList.add('piece');
        piece.id = `piece-${i}`;
        piece.dataset.index = i;
        piece.setAttribute('draggable', 'true');

        // Calculamos la posición del fondo para que coincida con la parte del puzzle
        const row = Math.floor(i / puzzleSize);
        const col = i % puzzleSize;
        piece.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;

        piece.addEventListener('dragstart', handleDragStart);
        piece.addEventListener('dragend', handleDragEnd);

        pieces.push(piece);
    }

    // Barajamos las piezas
    pieces.sort(() => Math.random() - 0.5);
    
    // Las añadimos al DOM
    pieces.forEach(p => piecesContainer.appendChild(p));

    // El contenedor de piezas también necesita eventos para poder devolver piezas
    piecesContainer.addEventListener('dragover', handleDragOver);
    piecesContainer.addEventListener('dragleave', handleDragLeave);
    piecesContainer.addEventListener('drop', handleDrop);
}

// --- INICIALIZACIÓN ---
// Lo ponemos al final para asegurarnos de que todas las funciones 'const' están definidas
document.addEventListener('DOMContentLoaded', () => {
    crearTablero();
    crearPiezas();
});