import jwt from "jsonwebtoken";
import User from "../Modles/UserModel.js";

//=======================
// protect middleware
//=======================
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.userId).select("-password");

      if (!user || !user.isActive) {
        return res.status(401).json({
          message: "User not authorized",
        });
      }

      req.user = user;
      console.log("REQ.USER =", req.user);
      next();
    } catch (error) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }
  } else {
    return res.status(401).json({
      message: "Authorization token missing",
    });
  }
};

//=======================
// role based access
//=======================
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied for this role",
      });
    }
    next();
  };
};
