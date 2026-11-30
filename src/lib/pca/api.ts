import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { AccessState, Question, QuestionSummary } from "./types";

export const getStudyAccess = createServerFn({ method: "GET" }).handler(
  async (): Promise<AccessState> => {
    const { resolveAccess } = await import("./gate.server");
    return resolveAccess();
  },
);

const listInput = z.object({
  query: z.string().optional(),
  topic: z.string().optional(),
  status: z.string().optional(),
});

export const listStudyQuestions = createServerFn({ method: "POST" })
  .validator(listInput)
  .handler(async ({ data }): Promise<QuestionSummary[]> => {
    const { listQuestionSummaries } = await import("./gate.server");
    return listQuestionSummaries(data);
  });

const idInput = z.object({
  id: z.number().int().positive(),
});

export const getStudyQuestion = createServerFn({ method: "POST" })
  .validator(idInput)
  .handler(async ({ data }): Promise<Question | null> => {
    const { getQuestionById } = await import("./gate.server");
    return getQuestionById(data.id);
  });
