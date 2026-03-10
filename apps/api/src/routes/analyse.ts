import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import { AnalyzeRequestSchema } from "../lib/schemas/analyse-request-schema";
import { analyzeJobDescription } from "../lib/functions/analyse-job-description";

export const analyzeRouter = Router();

analyzeRouter.post(
  "/analyze",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parseResult = AnalyzeRequestSchema.safeParse(req.body);

      if (!parseResult.success) {
        const fieldErrors: Record<string, string[]> = {};

        parseResult.error.issues.forEach((issue) => {
          const path = issue.path[0] as string;
          if (!fieldErrors[path]) fieldErrors[path] = [];
          fieldErrors[path].push(issue.message);
        });

        res.status(400).json({
          error: "Invalid request",
          details: {
            jobDescription: fieldErrors.jobDescription || [],
            seniority: fieldErrors.seniority || [],
          },
        });
        return;
      }

      const result = await analyzeJobDescription(parseResult.data);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
);
