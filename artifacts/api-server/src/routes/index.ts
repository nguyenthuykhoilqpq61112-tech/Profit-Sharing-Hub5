import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import projectsRouter from "./projects";
import articlesRouter from "./articles";
import tutorialsRouter from "./tutorials";
import membershipRouter from "./membership";
import userRouter from "./user";
import friendLinksRouter from "./friend_links";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/projects", projectsRouter);
router.use("/articles", articlesRouter);
router.use("/tutorials", tutorialsRouter);
router.use("/membership", membershipRouter);
router.use("/user", userRouter);
router.use("/friend-links", friendLinksRouter);

export default router;
