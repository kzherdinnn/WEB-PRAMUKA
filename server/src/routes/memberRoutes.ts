import { Router } from "express";
import {
  registerMember,
  getMembers,
  getMemberById,
  updateMemberStatus,
} from "../controllers/memberController";

const router = Router();

router.route("/").post(registerMember).get(getMembers);
router.route("/:id").get(getMemberById);
router.route("/:id/status").put(updateMemberStatus);

export default router;
