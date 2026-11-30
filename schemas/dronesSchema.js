import { z } from "zod";

const createDronesSchema = z.object({
  id: z.string().length(6).regex(/^[a-zA-Z0-9]+$/, "Solo se permiten letras y números").nonempty(),
  latitud: z.float64().nonoptional(),
  longitud: z.float64().nonoptional(),
  altura: z.int().nonnegative().nonoptional()
});



export {
  createDronesSchema
};
