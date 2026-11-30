import express from "express";
import validate from "../middlewares/validate.js";
import { createDronesSchema } from '../schemas/dronesSchema.js'

function createDronesRouter(controller) {
  const router = express.Router();

  router.post("/", validate(createDronesSchema), controller.create);
  router.get("/", controller.list)
  return router;
}

export default createDronesRouter;