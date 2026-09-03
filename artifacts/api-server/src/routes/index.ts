import { Router, type IRouter } from "express";
import healthRouter from "./health";
import quotesRouter from "./quotes";
import shopRouter from "./shop";

const router: IRouter = Router();

router.use(healthRouter);
router.use(quotesRouter);
router.use(shopRouter);

export default router;
