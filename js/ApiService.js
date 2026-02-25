class ApiService {
    constructor() {
        if (!ApiService.instance) {
            this.baseUrl = "https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=";
            ApiService.instance = this;
        }
        return ApiService.instance;
    }

    async obtenerEquipo(nombre) {
        const response = await fetch(`${this.baseUrl}${nombre}`);
        return await response.json();
    }
}
const api = new ApiService();
export default api;