import express from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { verifyToken } from "./middleWare.js";
import {
  CHECKPOINT_STATUS,
  INITIAL_MESSAGES,
  OPERATORS,
  TOKENS,
} from "./DB.js";

dotenv.config();
const app = express();
const port = process.env.PORT;
const messages = INITIAL_MESSAGES;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ msg: "Hello World from Express Server" });
});

app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const verifyUser = OPERATORS.find((user) => {
      return user.username === username && user.password === password;
    });

    if (verifyUser) {
      const token = jwt.sign(
        { username, password },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "6h" },
      );
      TOKENS.push({ token });
      return res.json({
        token,
        operator: {
          id: verifyUser.id,
          name: verifyUser.name,
          role: verifyUser.role,
        },
      });
    }
    return res.json({ ErrorMsg: "username or password not found" });
  } catch (error) {
    console.log("nonon");

    console.error(error.message);
  }
});

app.get("/api/status", verifyToken, async (req, res) => {
  try {
    return res.json({
      checkpoint: CHECKPOINT_STATUS.checkpoint,
      isOpen: CHECKPOINT_STATUS.isOpen,
      tranfficLevel: CHECKPOINT_STATUS.trafficLevel,
      lastUpdate: CHECKPOINT_STATUS.lastUpdated,
    });
  } catch (error) {
    console.error(error.message);
  }
});

app.get("/api/messages", verifyToken, async (req, res) => {
  try {
    return res.send(messages);
  } catch (error) {
    console.error(error);
  }
});
app.post("/api/messages", verifyToken, async (req, res) => {
  try {
    const text = req.body;
    messages.push(text)
    console.log(messages[messages.length -1]);
    
    return res.json({ newMessage: text });
  } catch (error) {
    console.error(error);
  }
});

app.listen(port, () => {
  return `server run on http://localhost:${port}`;
});
