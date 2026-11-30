import { Router } from "express";
import createDronesRouter from '../routes/dronesRoutes.js'
import DronesController from "../controllers/dronesController.js";
import makeDronesUseCases from "../useCases/drones/makeDronesUseCases.js";
import { getDronesDao, getZonasDao } from '../dao/daoFactory.js'

async function buildContainer() {
    const router = Router();
    const dronesDao = getDronesDao();
    const zonasDao = getZonasDao();
    const dronesUseCases = makeDronesUseCases(dronesDao, zonasDao);
    const dronesController = new DronesController(dronesUseCases);
    router.use('/drones', createDronesRouter(dronesController)); 
    return router;
}

export default buildContainer;