import api from './ApiService.js';
import { EquipoAdapter } from './EquipoAdapter.js';
import { FichaChampionsStrategy } from './RenderStrategies.js';

$(function() {
    $("#frmEquipo").submit(async function(e) {
        e.preventDefault();
        const busqueda = $("#nombreEquipo").val().trim();
        $("#resultado").html('<div class="spinner-grow text-primary"></div>');

        try {
            const rawData = await api.obtenerEquipo(busqueda); // Singleton
            const equipoLimpio = EquipoAdapter.adaptar(rawData); // Adapter

            if (equipoLimpio) {
                const vista = new FichaChampionsStrategy(); // Strategy
                $("#resultado").hide().html(vista.render(equipoLimpio)).fadeIn();
            } else {
                $("#resultado").html('<p class="alert alert-warning">Equipo no encontrado.</p>');
            }
        } catch (error) {
            $("#resultado").html('<p class="alert alert-danger">Error de conexión.</p>');
        }
    });
});