import dronesMemoryDao from "./drones/DronesMemoryDao.js";
import zonasMemoryDao from "./zonas/ZonasMemoryDao.js";

function getDronesDao() {
    return dronesMemoryDao;
}

function getZonasDao() {
    return zonasMemoryDao;
}

export { getDronesDao, getZonasDao };
