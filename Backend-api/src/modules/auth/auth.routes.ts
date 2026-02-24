import { Router } from "express";
import { register, login, getMe } from "./auth.controller";
import { protect } from "./auth.middleware";
import { authorizeRoles } from "./role.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.get("/me", protect, getMe);

router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
res.json({ message: "Bienvenido Admin" });
});

export default router;