// Validates req.body, req.query, or req.params against a Zod schema before reaching the controller.
export function validate(schema, source = 'body') {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      return next(result.error);
    }

    // Express 5 defines req.query as a read-only getter, so redefine it when assigning parsed query data.
    if (source === 'query') {
      Object.defineProperty(req, 'query', {
        value: result.data,
        writable: true,
        enumerable: true,
        configurable: true,
      });
    } else {
      req[source] = result.data;
    }

    return next();
  };
}
