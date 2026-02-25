export class EquipoAdapter {
    static adaptar(data) {
        if (!data.teams) return null;
        const t = data.teams[0];
        
        // Convertimos el formato "sucio" de la API a uno limpio para nuestra App
        return {
            nombre: t.strTeam,
            fundacion: t.intFormedYear,
            estadio: t.strStadium,
            ubicacion: t.strLocation,
            descripcion: t.strDescriptionES || (t.strDescriptionEN ? t.strDescriptionEN.substring(0, 300) + '...' : "Sin descripción"),
            escudo: t.strBadge
        };
    }
}