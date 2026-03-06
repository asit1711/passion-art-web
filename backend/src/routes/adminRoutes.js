import express from "express";
import { createArtwork, listArtworksAdmin, listOrders } from "../controllers/adminController.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { uploadArtworkImage } from "../middleware/upload.js";

const router = express.Router();

router.use(adminAuth);
router.post("/artworks", uploadArtworkImage.single("image"), createArtwork);
router.get("/artworks", listArtworksAdmin);
router.get("/orders", listOrders);

export default router;
