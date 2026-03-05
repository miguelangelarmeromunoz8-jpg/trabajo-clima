export const Servicio = {
    async getCoordenadas(ciudad) {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ciudad)}&count=1&language=es`;
        const res = await fetch(url);
        const data = await res.json();
        if (!data.results) throw new Error("Ciudad no encontrada");
        return data.results[0];
    },

    async getClimaHistorico(lat, lon) {
        // Obtenemos promedios diarios de los últimos 5 años
        const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=2020-01-01&end_date=2025-01-01&daily=temperature_2m_mean&timezone=auto`;
        const res = await fetch(url);
        return await res.json();
    }
};