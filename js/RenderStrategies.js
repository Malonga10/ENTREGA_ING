export class FichaChampionsStrategy {
    render(e) {
        // Usamos tus clases CSS: team-card, team-title, description-box
        return `
            <div class="col-md-8">
                <div class="card team-card shadow">
                    <div class="row g-0">
                        <div class="col-md-4 d-flex align-items-center justify-content-center p-4 bg-light">
                            <img src="${e.escudo}" class="img-fluid badge-img" alt="Escudo">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h2 class="team-title">${e.nombre}</h2>
                                <p class="text-muted"><strong>Fundación:</strong> ${e.fundacion}</p>
                                <p><strong>Estadio:</strong> ${e.estadio}</p>
                                <div class="description-box">
                                    <p class="small text-dark">${e.descripcion}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    }
}