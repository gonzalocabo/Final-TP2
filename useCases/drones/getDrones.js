async function getDrones(dao){
    const drones = await dao.getAll();
    return drones;
}

export default getDrones;