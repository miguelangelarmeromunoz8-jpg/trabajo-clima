let miGrafica = null;

export const UI = {
    contenedor: document.getElementById('results'),

    getEstilo(temp) {
        if (temp <= 17) return { clase: 'frio', porcentaje: Math.max(temp * 2, 15) };
        if (temp <= 26) return { clase: 'normal', porcentaje: temp * 3 };
        return { clase: 'calor', porcentaje: 90 };
    },

    renderizar(ciudad, datos) {
        const temps = datos.daily.temperature_2m_mean;
        const promedioTotal = (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1);
        const estilo = this.getEstilo(promedioTotal);

        this.contenedor.innerHTML = `
            <div class="weather-box ${estilo.clase}">
                <h2 style="margin:0">${ciudad.name}</h2>
                <small>${ciudad.admin1 || ''}, ${ciudad.country}</small>
                <div style="font-size: 3rem; font-weight: bold; margin: 10px 0;">${promedioTotal}°C</div>
                <div class="thermometer-track">
                    <div id="bar" class="thermometer-fill"></div>
                </div>
                <span>Promedio últimos 5 años</span>
            </div>
        `;

        setTimeout(() => document.getElementById('bar').style.width = `${estilo.porcentaje}%`, 100);
        this.dibujarGrafica(datos.daily);
    },

    dibujarGrafica(daily) {
        const ctx = document.getElementById('tempChart').getContext('2d');
        if (miGrafica) miGrafica.destroy();

        const años = ["2020", "2021", "2022", "2023", "2024"];
        const promedios = años.map(año => {
            const filtrados = daily.temperature_2m_mean.filter((t, i) => daily.time[i].startsWith(año));
            return (filtrados.reduce((a, b) => a + b, 0) / filtrados.length).toFixed(1);
        });

        miGrafica = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: años,
                datasets: [{
                    label: 'Temp Media Anual',
                    data: promedios,
                    backgroundColor: '#6b747aad',
                    borderRadius: 5
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    },

    mostrarError(msg) { this.contenedor.innerHTML = `<p style="color:red;">${msg}</p>`; }
};