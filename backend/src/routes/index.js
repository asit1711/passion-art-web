import express from "express";
import { emailStatus } from "../services/emailService.js";
import adminRoutes from "./adminRoutes.js";
import artworkRoutes from "./artworkRoutes.js";
import contactRoutes from "./contactRoutes.js";
import orderRoutes from "./orderRoutes.js";

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    email: emailStatus
  });
});

router.use("/artworks", artworkRoutes);
router.use("/orders", orderRoutes);
router.use("/contact", contactRoutes);
router.use("/admin", adminRoutes);

export default router;
