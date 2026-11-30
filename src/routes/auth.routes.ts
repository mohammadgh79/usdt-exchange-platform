
import { Router } from "express";
import { register, login, getMe } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middlewares.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  loginSchema,
  registerSchema,
} from "../validators/auth.validator.js";
import {
  loginRateLimiter,
  registerRateLimiter,
} from "../middlewares/auth-rate-limit.middleware.js";

const router = Router();

router.post(
  "/register",
  registerRateLimiter,
  validate(registerSchema),
  register,
);

router.post(
  "/login",
  loginRateLimiter,
  validate(loginSchema),
  login,
);
router.post(
  "/register",
  registerRateLimiter,
  validate(registerSchema),
  register,
);
router.get("/me", protect, getMe);
export default router;
