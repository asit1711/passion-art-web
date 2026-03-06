import { env } from "../config/env.js";

export const adminAuth = (req, res, next) => {
  if (!env.adminUploadKey) {
    return res.status(500).json({
      message: "ADMIN_UPLOAD_KEY is missing on the server. Set it in backend/.env first."
    });
  }

  const requestKey = req.header("x-admin-key");
  if (!requestKey || requestKey !== env.adminUploadKey) {
    return res.status(401).json({ message: "Unauthorized admin request." });
  }

  return next();
};
