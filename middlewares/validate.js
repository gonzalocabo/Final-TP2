
function validate(schema, target = "body") {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return res.status(400).json({guardado: false});
    }

    if (target === "body") {
      req.body = result.data;
    } else if (req[target] && typeof req[target] === "object") {
      Object.assign(req[target], result.data);
    }
    next();
  };
}

export const validateQuery = (schema) => validate(schema, "query");
export const validateParams = (schema) => validate(schema, "params");
export default validate;
