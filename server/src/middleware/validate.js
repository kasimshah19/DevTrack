// Validates req.body, req.query, or req.params against a Zod schema before reaching the controller.
export function validate(schema, source = 'body') {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      return next(result.error);
    }
    req[source] = result.data;
    return next();
  };
}
