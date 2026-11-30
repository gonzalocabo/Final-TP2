const PORT = Number(process.env.PORT) || 8000;
const NODE_ENV = process.env.NODE_ENV || "development";
const MIN_DISTANCIA_DRONE = process.env.MIN_DISTANCIA_DRONE;

export { PORT, NODE_ENV, MIN_DISTANCIA_DRONE }