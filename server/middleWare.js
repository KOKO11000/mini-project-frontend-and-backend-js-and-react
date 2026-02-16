import { config } from "dotenv";
import jwt from "jsonwebtoken";

config();
export function verifyToken(req, res, next) {
  const token = req.headers.authorization.split(" ")[1];
  if(!token){
    res.status(401).json({ msg: "Token not provided" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = payload
    next();
  } catch (error) {
    res.status(403).json({ error: error });
  }
}
