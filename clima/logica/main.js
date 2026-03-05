import { Servicio } from './servicio.js';
import { UI } from './ui.js';

document.getElementById('search-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = document.getElementById('city-input').value;

    try {
        UI.contenedor.innerHTML = "Analizando décadas de datos...";
        const coords = await Servicio.getCoordenadas(city);
        const historial = await Servicio.getClimaHistorico(coords.latitude, coords.longitude);
        UI.renderizar(coords, historial);
    } catch (error) {
        UI.mostrarError(error.message);
    }
});