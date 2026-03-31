import { Router } from "express";
import {
  getKegiatan,
  getKegiatanById,
  createKegiatan,
  updateKegiatan,
  deleteKegiatan,
} from "../controllers/kegiatanController";

const router = Router();

router.route("/").get(getKegiatan).post(createKegiatan);
router.route("/:id").get(getKegiatanById).put(updateKegiatan).delete(deleteKegiatan);

export default router;
