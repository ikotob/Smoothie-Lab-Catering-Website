import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import { CreateQuoteBody, CreateQuoteResponse } from "@workspace/api-zod";
import { sendQuoteNotification } from "../lib/quoteEmail";

const router: IRouter = Router();

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = CreateQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid quote request");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [quote] = await db.insert(quotesTable).values(parsed.data).returning();

  try {
    await sendQuoteNotification(quote);
  } catch (error) {
    req.log.error(
      { err: error, quoteId: quote.id },
      "Quote saved, but email notification failed",
    );
    res.status(502).json({
      error:
        "Your request was saved, but we could not send the email notification. Please contact Smoothie Lab directly.",
    });
    return;
  }

  req.log.info({ quoteId: quote.id }, "Quote saved and email notification sent");
  res.status(201).json(CreateQuoteResponse.parse(quote));
});

export default router;