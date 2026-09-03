import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import { CreateQuoteBody, CreateQuoteResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = CreateQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid quote request");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [quote] = await db.insert(quotesTable).values(parsed.data).returning();
  res.status(201).json(CreateQuoteResponse.parse(quote));
});

export default router;