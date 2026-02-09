document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    const baseWidth = 400;
    const baseHeight = 400;

    let markers = [];
    let initialFret = 1;

    function adjustCanvasSize() {
        canvas.width = baseWidth;
        canvas.height = baseHeight;
    }

    function drawDiagram(strings, frets, markers, initialFret) {
        const offset = 70;
        const leftMargin = 69; // Margen izquierdo

        const stringSpacing = (baseWidth - 2 * offset) / (strings - 1);
        const fretSpacing = (baseHeight - 2 * offset) / frets;
    
        adjustCanvasSize();
        ctx.clearRect(0, 0, baseWidth, baseHeight);

        // Rellenar el fondo con un color
        ctx.fillStyle = 'white'; // Cambia este color si es necesario
        ctx.fillRect(0, 0, baseWidth, baseHeight);
    
        // Dibuja las cuerdas
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2; // Grosor para las cuerdas
        for (let i = 0; i < strings; i++) {
            ctx.beginPath();
            ctx.moveTo(offset + i * stringSpacing, offset);
            ctx.lineTo(offset + i * stringSpacing, baseHeight - offset);
            ctx.stroke();
        }

        ctx.lineWidth = 6; // Grosor más alto para la línea superior
        ctx.beginPath();
        ctx.moveTo(leftMargin, offset); // Comienza en el borde izquierdo del canvas
        ctx.lineTo(baseWidth - leftMargin, offset); // Termina en el borde derecho del canvas
        ctx.stroke();

        // Restablecer el grosor para las cuerdas
        ctx.lineWidth = 2; // Volver al grosor original para las cuerdas
        
        // Dibuja los trastes
        for (let i = 0; i <= frets; i++) {
            ctx.beginPath();
            ctx.moveTo(offset, offset + i * fretSpacing);
            ctx.lineTo(baseWidth - offset, offset + i * fretSpacing);
            ctx.stroke();
        }
    
        // Dibuja los marcadores
        markers.forEach(marker => {
            const markerX = offset + marker.string * stringSpacing;
            const markerY = marker.fret === 0 
                ? offset - 22
                : offset + (marker.fret) * fretSpacing - (fretSpacing / 2);
            
            ctx.beginPath();
            ctx.arc(markerX, markerY, 16, 0, 2 * Math.PI);
            ctx.fillStyle = marker.fret === 0 ? 'white' : 'black';
            ctx.fill();
            if (marker.fret === 0) {
                ctx.strokeStyle = 'black';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        });

        // Dibuja el número del traste inicial
        ctx.fillStyle = '#000';
        const initialFretX = baseWidth - offset + 35; // Posición fija a la derecha
        const initialFretY = offset + fretSpacing * (0.7); // Centrado en el primer traste
        ctx.font = '24px Helvetica';
        ctx.textAlign = 'center';
        ctx.fillText(initialFret.toString() + "fr", initialFretX, initialFretY);

        // Números de cuerdas
        ctx.fillStyle = '#000';
        ctx.font = 'bold 23px Helvetica';
        ctx.textAlign = 'center';
        for (let i = 0; i < strings; i++) {
            ctx.fillText((strings - i).toString(), offset + i * stringSpacing, baseHeight - offset + 20);
        }

        // Título del acorde
        const title = document.getElementById('title').value;
        ctx.fillText(title, baseWidth / 2, offset - 46);
    }
    
    // Descarga de diagramas
    function downloadCanvas(format) {
        const title = document.getElementById('title').value || 'diagrama_acorde'; // Usa el título o un nombre por defecto
        const link = document.createElement('a');
        link.download = `${title}.${format}`; // Usa el título como nombre de archivo
        link.href = canvas.toDataURL(`image/${format}`);
        link.click();
    }

    // Event listeners para los botones de descarga
    document.getElementById('downloadJPG').addEventListener('click', () => {
        downloadCanvas('jpg');
    });

    document.getElementById('downloadPNG').addEventListener('click', () => {
        downloadCanvas('png');
    });

    // Activar el modo oscuro por defecto
    const toggleDarkMode = document.getElementById('toggleDarkMode');
    toggleDarkMode.checked = true; // Iniciar el checkbox como activado

    // Activar las clases de modo oscuro
    document.body.classList.add('dark-mode');
    document.querySelector('.editor').classList.add('dark-mode');
    document.querySelector('.diagram').classList.add('dark-mode');
    document.querySelector('h1').classList.add('dark-mode');

    // Event listener para el botón de modo oscuro
    toggleDarkMode.addEventListener('change', (event) => {
        const isDarkMode = event.target.checked;
        document.body.classList.toggle('dark-mode', isDarkMode);
        document.querySelector('.editor').classList.toggle('dark-mode', isDarkMode);
        document.querySelector('.diagram').classList.toggle('dark-mode', isDarkMode);
        document.querySelector('h1').classList.toggle('dark-mode', isDarkMode);
    });
    
    function updateDiagram() {
        const numStrings = getValidValue('numStrings', 1, 20);
        const numFrets = getValidValue('numFrets', 1, 30);
        initialFret = getValidValue('startFret', 1, 30);

        // Desactivar el campo de trastes si hay marcadores
        document.getElementById('numFrets').disabled = markers.length > 0;

        // Mantener la posición de los marcadores centrados en las cuerdas
        markers = markers.map(marker => ({
            string: Math.min(marker.string, numStrings - 1),
            fret: Math.min(marker.fret, numFrets)
        }));

        drawDiagram(numStrings, numFrets, markers, initialFret);
    }

    function resetDiagram() {
        document.getElementById('title').value = ''; // Limpiar el título
        markers = []; // Restablecer los marcadores
        initialFret = 1; // Restablecer el traste inicial
        document.getElementById('numFrets').disabled = false; // Habilitar de nuevo el campo de trastes
        document.getElementById('startFret').value = ''; // Limpiar el campo del traste inicial
        document.getElementById('numStrings').value = 6; // Restablecer a 6 cuerdas
        document.getElementById('numFrets').value = 5; // Restablecer a 5 trastes
        document.getElementById('startFret').value = 1; // Restablecer traste inicial a 1

        updateDiagram(); // Actualizar el diagrama
    }

    function getValidValue(elementId, min, max) {
        const value = parseInt(document.getElementById(elementId).value);
        return isNaN(value) ? min : Math.max(min, Math.min(value, max));
    }

    canvas.addEventListener('click', (event) => {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const numStrings = getValidValue('numStrings', 1, 20);
        const fretCount = getValidValue('numFrets', 1, 30);

        const stringSpacing = (baseWidth - 2 * 70) / (numStrings - 1);
        const fretSpacing = (baseHeight - 2 * 70) / fretCount;

        const stringIndex = Math.round((x - 70) / stringSpacing);
        const fretIndex = Math.round((y - 40) / fretSpacing);

        // Permitir marcadores en la cuerda 1 y en el último traste
        if (stringIndex >= 0 && stringIndex < numStrings) {
            if (fretIndex === 0 || (fretIndex >= 1 && fretIndex <= fretCount)) {
                const existingMarkerIndex = markers.findIndex(marker => marker.string === stringIndex && marker.fret === fretIndex);
                
                if (existingMarkerIndex === -1) {
                    markers.push({ string: stringIndex, fret: fretIndex });
                } else {
                    markers.splice(existingMarkerIndex, 1);
                }
                updateDiagram();
            }
        }
    });

    document.getElementById('numStrings').addEventListener('change', updateDiagram);
    document.getElementById('numFrets').addEventListener('change', updateDiagram);
    document.getElementById('startFret').addEventListener('change', updateDiagram);
    document.getElementById('title').addEventListener('input', updateDiagram);
    document.getElementById('resetButton').addEventListener('click', resetDiagram);

    updateDiagram(); // Dibuja el diagrama inicial
});
