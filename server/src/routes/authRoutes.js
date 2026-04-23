// import express from "express";
// import {
//   signup,
//   login,
//   getMe,
//   updateProfile
// } from "../controllers/authController.js";
// import { authMiddleware } from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.post("/signup", signup);
// router.post("/login", login);
// router.get("/me", authMiddleware, getMe);
// router.put("/profile", authMiddleware, updateProfile);

// export default router;


import express from "express";
import {
  signup,
  login,
  getMe,
  updateProfile,
  googleAuthSuccess
} from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import passport from "../config/passport.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
router.put("/profile", authMiddleware, updateProfile);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["openid", "profile", "email"]
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/api/auth/google/failure",
    session: true
  }),
  googleAuthSuccess
);

router.get("/google/failure", (_req, res) => {
  res.status(401).json({ message: "Google authentication failed" });
});

export default router;