import { Router } from "express";
import {
  getBerita,
  getBeritaByIdOrSlug,
  createBerita,
  updateBerita,
  deleteBerita,
} from "../controllers/beritaController";

const router = Router();

router.route("/").get(getBerita).post(createBerita);
router.route("/:idOrSlug").get(getBeritaByIdOrSlug);
router.route("/:id").put(updateBerita).delete(deleteBerita);

export default router;
