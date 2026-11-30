class DronesController {
    #useCases;
    constructor(useCases) {
        this.#useCases = useCases;
    }

    list = async (req, res) => {
        const drones = await this.#useCases.getDrones();
        res.json(drones);
    };

    create = async (req, res) => {
        const drone = await this.#useCases.createDrone(req.body);
        res.status(200).json(drone);
    };
}

export default DronesController;