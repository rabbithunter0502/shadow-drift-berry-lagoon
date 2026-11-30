import { getRequest } from "@tanstack/react-start/server";
import { getIdentity } from "../../../cursor/identity";
import type { AccessState, Question, QuestionSummary } from "./types";

type Dataset = {
  total: number;
  questions: Question[];
};

let cached: Dataset | null = null;

function isLocalDev(): boolean {
  return !process.env.CURSOR_APP_ID && !process.env.VERCEL;
}

function normalizeEmail(email: string | null | undefined): string {
  return (email ?? "").trim().toLowerCase();
}

/** Comma-separated allowlist from AI_ADMIN_EMAILS (or PCA_ALLOWED_EMAIL). */
function allowedEmails(): string[] {
  const raw = process.env.AI_ADMIN_EMAILS ?? process.env.PCA_ALLOWED_EMAIL ?? "";
  return raw
    .split(",")
    .map((part) => normalizeEmail(part))
    .filter(Boolean);
}

async function loadDataset(): Promise<Dataset> {
  if (cached) return cached;
  const mod = await import("../../data/pca-questions.json");
  const data = (mod.default ?? mod) as Dataset;
  cached = {
    total: data.total,
    questions: data.questions,
  };
  return cached;
}

export async function resolveAccess(): Promise<AccessState> {
  const request = getRequest();
  if (!request) {
    return {
      allowed: false,
      reason: "no_request",
      email: null,
      name: null,
      message: "Không xác định được phiên đăng nhập. Hãy mở lại ứng dụng từ Cursor.",
    };
  }

  const identity = await getIdentity(request);
  if (!identity.verified) {
    return {
      allowed: false,
      reason: identity.reason,
      email: null,
      name: null,
      message:
        "Bạn cần đăng nhập Cursor để dùng PCA Study. Publish app ở chế độ Private (hoặc Team), rồi mở bằng tài khoản được cấp quyền.",
    };
  }

  if (identity.kind !== "person") {
    return {
      allowed: false,
      reason: "not_a_person",
      email: null,
      name: identity.name || null,
      message: "API keys không được xem nội dung câu hỏi.",
    };
  }

  const email = normalizeEmail(identity.email);
  const localPreview = isLocalDev();
  const allowlist = allowedEmails();
  const onAllowlist = allowlist.length > 0 && allowlist.includes(email);
  // Local preview has no Cursor identity header; simulated viewer is allowed so
  // the study UI can be exercised before publish. Published hosts require env.
  const finalAllowed = localPreview ? true : onAllowlist;

  if (!finalAllowed) {
    const signedAs = identity.email || "không có email";
    const hint =
      allowlist.length === 0
        ? "Allowlist email chưa được cấu hình trên app (AI_ADMIN_EMAILS)."
        : `Truy cập bị từ chối. Tài khoản hiện tại (${signedAs}) không nằm trong allowlist.`;
    return {
      allowed: false,
      reason: allowlist.length === 0 ? "allowlist_unset" : "email_not_allowed",
      email: identity.email || null,
      name: identity.name || null,
      message: hint,
    };
  }

  const data = await loadDataset();
  const topics = [...new Set(data.questions.map((q) => q.topic))].sort((a, b) =>
    a.localeCompare(b),
  );

  return {
    allowed: true,
    email: identity.email,
    name: identity.name || identity.email,
    localPreview,
    total: data.total,
    topics,
  };
}

export async function requireAllowedAccess(): Promise<AccessState & { allowed: true }> {
  const access = await resolveAccess();
  if (!access.allowed) {
    throw new Error(access.message);
  }
  return access;
}

function stemPreview(stem: string): string {
  const oneLine = stem.replace(/\s+/g, " ").trim();
  return oneLine.length > 140 ? `${oneLine.slice(0, 137)}…` : oneLine;
}

export async function listQuestionSummaries(filters: {
  query?: string;
  topic?: string;
  status?: string;
}): Promise<QuestionSummary[]> {
  await requireAllowedAccess();
  const data = await loadDataset();
  const q = (filters.query ?? "").trim().toLowerCase();
  const topic = (filters.topic ?? "").trim();
  const status = (filters.status ?? "").trim();

  return data.questions
    .filter((item) => {
      if (topic && item.topic !== topic) return false;
      if (status && item.status !== status) return false;
      if (!q) return true;
      const hay = `${item.id} ${item.topic} ${item.status} ${item.stem} ${item.choices.map((c) => c.text).join(" ")}`.toLowerCase();
      return hay.includes(q);
    })
    .map((item) => ({
      id: item.id,
      status: item.status,
      topic: item.topic,
      stemPreview: stemPreview(item.stem),
    }));
}

export async function getQuestionById(id: number): Promise<Question | null> {
  await requireAllowedAccess();
  const data = await loadDataset();
  return data.questions.find((item) => item.id === id) ?? null;
}

export async function getQuestionBundle(ids: number[]): Promise<Question[]> {
  await requireAllowedAccess();
  const data = await loadDataset();
  const wanted = new Set(ids);
  return data.questions.filter((item) => wanted.has(item.id));
}
