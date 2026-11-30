import { MIN_DISTANCIA_DRONE } from '../../config/config.js'

function distanciaGPS(lat1, lon1, lat2, lon2) {
    const R = 6371000; // radio terrestre en metros
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) *
    Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // distancia en metros
}


async function createDrone(drone, droneDao, zonasDao) {
    const existingDrone = await droneDao.getById(drone.id);

    const savedDrone = existingDrone ? await droneDao.update(drone.id, drone) : await droneDao.save(drone);

    const zonas = await zonasDao.getAll();
    const alertas = [];
    zonas.forEach(zona => {
        const distancia = distanciaGPS(zona.latitud, zona.longitud, savedDrone.latitud, savedDrone.longitud);
        
        if(distancia <= MIN_DISTANCIA_DRONE && savedDrone.altura < zona.alturaMaxima) {
            alertas.push({idZona: zona.idZona, nombre: zona.nombre, distanciaGPS: distancia, altura: savedDrone.altura});
        }
    });

    const alerta = alertas.sort((a, b) => a.distanciaGPS - b.distanciaGPS)[0];

    return {guardado: true, alerta: alerta};
}

export default createDrone;
