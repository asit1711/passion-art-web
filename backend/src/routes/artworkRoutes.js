import express from "express";
import { getArtworkById, listArtworks } from "../controllers/artworkController.js";

const router = express.Router();

router.get("/", listArtworks);
router.get("/:id", getArtworkById);

export default router;
