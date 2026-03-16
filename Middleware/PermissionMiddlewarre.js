export const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== "hr") {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    if (
      !req.user.permissions ||
      !req.user.permissions.includes(requiredPermission)
    ) {
      return res.status(403).json({
        message: "Permission denied",
      });
    }

    next();
  };
};
