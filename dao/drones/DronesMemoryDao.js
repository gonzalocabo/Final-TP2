class DronesMemoryDao{
    #drones;
    constructor(initialDrones = []) {
        this.#drones = [...initialDrones];
    }

    async getAll() {
        return Promise.all(this.#drones);
    }

    async getById(id) {
        const drone = this.#drones.find((d) => d.id === id);
        return drone;
    }

    async save(data) {
        this.#drones.push({...data});
        return { ...data };
    }

    async update(id, changes) {
        const index = this.#drones.findIndex((drone) => drone.id === id);
        if (index === -1) return null;

        const { id: _ignored, ...allowedChanges } = changes;
        this.#drones[index] = { ...this.#drones[index], ...allowedChanges };
        return { ...this.#drones[index] };
    }
}

export { DronesMemoryDao as ExampleMemoryDao };
export default new DronesMemoryDao();