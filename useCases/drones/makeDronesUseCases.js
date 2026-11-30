import getDrones from './getDrones.js'
import createDrone from './createDrone.js';

function makeDronesUseCases(dronesDao, zonasDao) {
  return {
    getDrones: () => getDrones(dronesDao),
    createDrone: (drone) => createDrone(drone, dronesDao, zonasDao)
  };
}

export default makeDronesUseCases;