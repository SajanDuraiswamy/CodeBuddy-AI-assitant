// import { Router } from "express";
// import { generateWorkbench, getRecentSessions } from "../controllers/assistantController.js";

// const router = Router();

// router.get("/sessions", getRecentSessions);
// router.post("/workbench", generateWorkbench);

// export default router;


import express from "express";
import {
  generateWorkbenchPlan,
  generateWorkbenchStream,
  getRecentSessions,
  clearSessionHistory,
  chunkCode
} from "../controllers/assistantController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/workbench", authMiddleware, generateWorkbenchPlan);
router.post("/workbench-stream", authMiddleware, generateWorkbenchStream);
router.post("/chunk", authMiddleware, chunkCode);
router.get("/sessions", authMiddleware, getRecentSessions);
router.delete("/sessions", authMiddleware, clearSessionHistory);

export default router;