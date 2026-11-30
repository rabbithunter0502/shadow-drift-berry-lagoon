import { useEffect, useMemo, useState, useTransition, type ReactNode } from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Filter,
  Lock,
  RotateCcw,
  Search,
  XCircle,
} from "lucide-react";
import { getStudyAccess, getStudyQuestion, listStudyQuestions } from "@/lib/pca/api";
import { loadProgress, progressStats, saveProgress } from "@/lib/pca/progress";
import type { AccessState, ProgressMap, Question, QuestionSummary } from "@/lib/pca/types";

function normalizeCorrect(correct: string): string[] {
  return correct
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .split("")
    .filter(Boolean);
}

function choiceSelected(selected: string, key: string): boolean {
  return selected.toUpperCase().includes(key.toUpperCase());
}

function toggleChoice(selected: string, key: string, multi: boolean): string {
  const k = key.toUpperCase();
  if (!multi) return k;
  const set = new Set(selected.toUpperCase().replace(/[^A-Z]/g, "").split("").filter(Boolean));
  if (set.has(k)) set.delete(k);
  else set.add(k);
  return [...set].sort().join("");
}

export function PcaStudyApp() {
  const [access, setAccess] = useState<AccessState | null>(null);
  const [accessError, setAccessError] = useState<string | null>(null);
  const [summaries, setSummaries] = useState<QuestionSummary[]>([]);
  const [question, setQuestion] = useState<Question | null>(null);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selected, setSelected] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [listOpen, setListOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    setProgress(loadProgress());
    void getStudyAccess()
      .then((state) => setAccess(state))
      .catch((err: unknown) => {
        setAccessError(err instanceof Error ? err.message : "Không tải được phiên đăng nhập.");
      });
  }, []);

  useEffect(() => {
    if (!access?.allowed) return;
    startTransition(() => {
      void listStudyQuestions({ data: { query, topic, status } })
        .then((items) => {
          setSummaries(items);
          setSelectedId((current) => {
            if (current && items.some((item) => item.id === current)) return current;
            return items[0]?.id ?? null;
          });
        })
        .catch((err: unknown) => {
          setAccessError(err instanceof Error ? err.message : "Không tải được danh sách câu hỏi.");
        });
    });
  }, [access, query, topic, status]);

  useEffect(() => {
    if (!access?.allowed || selectedId == null) {
      setQuestion(null);
      return;
    }
    setRevealed(false);
    setSelected("");
    void getStudyQuestion({ data: { id: selectedId } })
      .then((item) => {
        setQuestion(item);
        if (item) {
          setProgress((prev) => {
            const next = {
              ...prev,
              [String(item.id)]: {
                ...prev[String(item.id)],
                seen: true,
                lastChoice: prev[String(item.id)]?.lastChoice,
                correct: prev[String(item.id)]?.correct,
                bookmarked: prev[String(item.id)]?.bookmarked,
              },
            };
            saveProgress(next);
            return next;
          });
          const saved = loadProgress()[String(item.id)];
          if (saved?.lastChoice) {
            setSelected(saved.lastChoice);
            if (typeof saved.correct === "boolean") setRevealed(true);
          }
        }
      })
      .catch((err: unknown) => {
        setAccessError(err instanceof Error ? err.message : "Không tải được câu hỏi.");
      });
  }, [access, selectedId]);

  const stats = useMemo(() => {
    const total = access?.allowed ? access.total : 0;
    return progressStats(progress, total);
  }, [access, progress]);

  const indexInList = useMemo(() => {
    if (selectedId == null) return -1;
    return summaries.findIndex((item) => item.id === selectedId);
  }, [summaries, selectedId]);

  function goRelative(delta: number) {
    if (indexInList < 0) return;
    const next = summaries[indexInList + delta];
    if (next) {
      setSelectedId(next.id);
      setListOpen(false);
    }
  }

  function markAnswer() {
    if (!question) return;
    const keys = normalizeCorrect(question.correct);
    const multi = keys.length > 1 || question.choices.length > 4;
    const chosen = selected.toUpperCase().replace(/[^A-Z]/g, "");
    const ok =
      chosen.length === keys.length && keys.every((k) => chosen.includes(k));
    setRevealed(true);
    setProgress((prev) => {
      const next = {
        ...prev,
        [String(question.id)]: {
          ...prev[String(question.id)],
          seen: true,
          lastChoice: selected,
          correct: ok,
        },
      };
      saveProgress(next);
      return next;
    });
  }

  function toggleBookmark() {
    if (!question) return;
    setProgress((prev) => {
      const cur = prev[String(question.id)];
      const next = {
        ...prev,
        [String(question.id)]: {
          ...cur,
          seen: true,
          bookmarked: !cur?.bookmarked,
        },
      };
      saveProgress(next);
      return next;
    });
  }

  function resetProgress() {
    if (!window.confirm("Xóa toàn bộ tiến độ học trên thiết bị này?")) return;
    setProgress({});
    saveProgress({});
    setSelected("");
    setRevealed(false);
  }

  if (accessError && !access) {
    return (
      <Shell>
        <Denied
          title="Lỗi phiên"
          body={accessError}
        />
      </Shell>
    );
  }

  if (!access) {
    return (
      <Shell>
        <div className="mx-auto flex min-h-[70dvh] max-w-lg flex-col items-center justify-center gap-3 px-6 text-center">
          <div className="h-10 w-10 animate-pulse rounded-full bg-raised" />
          <p className="font-display text-2xl text-fg">Đang mở PCA Study…</p>
          <p className="text-sm text-muted">Kiểm tra quyền truy cập và tải ngân hàng câu hỏi.</p>
        </div>
      </Shell>
    );
  }

  if (!access.allowed) {
    return (
      <Shell>
        <Denied
          title="Access denied"
          body={access.message}
          meta={access.email ? `Signed in as ${access.email}` : undefined}
        />
      </Shell>
    );
  }

  const multi =
    question != null &&
    (normalizeCorrect(question.correct).length > 1 || question.choices.length > 4);
  const bookmarked = question ? Boolean(progress[String(question.id)]?.bookmarked) : false;
  const correctKeys = question ? normalizeCorrect(question.correct) : [];

  return (
    <Shell>
      <header className="border-b border-line/80 bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
                Google Cloud
              </p>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                PCA Study
              </h1>
              <p className="mt-1 max-w-xl text-sm text-muted">
                {access.total} câu Professional Cloud Architect · ExamCademy
                {access.localPreview ? " · local preview identity" : ""}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <Stat label="Đã xem" value={`${stats.seen}/${stats.total}`} />
              <Stat label="Đúng" value={`${stats.correct}/${stats.answered || 0}`} />
              <Stat label="Bookmark" value={String(stats.bookmarked)} />
              <button
                type="button"
                onClick={resetProgress}
                className="tap inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-2 text-muted hover:text-fg"
              >
                <RotateCcw className="size-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo nội dung, topic, số câu…"
                className="w-full rounded-xl border border-line bg-surface py-2.5 pr-3 pl-10 text-sm text-fg outline-none ring-accent/40 placeholder:text-muted focus:ring-2"
              />
            </label>
            <div className="flex gap-2">
              <label className="relative min-w-0 flex-1 sm:w-56">
                <Filter className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted" />
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-line bg-surface py-2.5 pr-3 pl-9 text-sm text-fg outline-none focus:ring-2 focus:ring-accent/40"
                >
                  <option value="">Mọi topic</option>
                  {access.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-fg outline-none focus:ring-2 focus:ring-accent/40"
              >
                <option value="">Mọi status</option>
                <option value="Verified">Verified</option>
                <option value="Retired">Retired</option>
              </select>
              <button
                type="button"
                className="tap rounded-xl border border-line bg-surface px-3 py-2 text-sm text-fg lg:hidden"
                onClick={() => setListOpen(true)}
              >
                Danh sách
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-0 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        <aside
          className={`border-line bg-bg lg:sticky lg:top-0 lg:block lg:h-[calc(100dvh-11rem)] lg:overflow-y-auto lg:border-r ${
            listOpen ? "fixed inset-0 z-40 block overflow-y-auto p-4" : "hidden"
          }`}
        >
          <div className="mb-3 flex items-center justify-between lg:hidden">
            <p className="font-display text-xl text-fg">Câu hỏi ({summaries.length})</p>
            <button type="button" className="tap rounded-lg border border-line px-3 py-2 text-sm" onClick={() => setListOpen(false)}>
              Đóng
            </button>
          </div>
          <div className="space-y-1 p-2 lg:p-3">
            {pending && <p className="px-2 text-xs text-muted">Đang lọc…</p>}
            {!pending && summaries.length === 0 && (
              <p className="px-2 text-sm text-muted">Không có câu nào khớp bộ lọc.</p>
            )}
            {summaries.map((item) => {
              const p = progress[String(item.id)];
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setListOpen(false);
                  }}
                  className={`tap w-full rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? "border-accent/50 bg-accent/10"
                      : "border-transparent hover:border-line hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="font-medium text-fg">Q{item.id}</span>
                    <span>{item.status}</span>
                    {p?.bookmarked ? <Bookmark className="size-3 fill-accent text-accent" /> : null}
                    {p?.correct === true ? <CheckCircle2 className="size-3 text-accent" /> : null}
                    {p?.correct === false ? <XCircle className="size-3 text-rose" /> : null}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-fg/90">{item.stemPreview}</p>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 px-4 py-5 sm:px-6">
          {!question ? (
            <div className="rounded-2xl border border-line bg-surface p-8 text-muted">
              Chọn một câu hỏi để bắt đầu.
            </div>
          ) : (
            <article className="animate-fade-in space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="rounded-md bg-raised px-2 py-1 font-medium text-fg">
                      Q{question.id}
                    </span>
                    <span className="rounded-md bg-raised px-2 py-1">{question.status}</span>
                    <span className="rounded-md bg-raised px-2 py-1">{question.topic}</span>
                  </div>
                  <h2 className="mt-3 max-w-3xl font-display text-2xl leading-snug font-semibold text-fg sm:text-[1.7rem]">
                    Câu hỏi
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleBookmark}
                    className={`tap inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm ${
                      bookmarked
                        ? "border-accent/40 bg-accent/15 text-accent"
                        : "border-line bg-surface text-muted hover:text-fg"
                    }`}
                  >
                    <Bookmark className={`size-4 ${bookmarked ? "fill-accent" : ""}`} />
                    Bookmark
                  </button>
                  <button
                    type="button"
                    disabled={indexInList <= 0}
                    onClick={() => goRelative(-1)}
                    className="tap rounded-xl border border-line bg-surface p-2 text-fg disabled:opacity-40"
                    aria-label="Câu trước"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    disabled={indexInList < 0 || indexInList >= summaries.length - 1}
                    onClick={() => goRelative(1)}
                    className="tap rounded-xl border border-line bg-surface p-2 text-fg disabled:opacity-40"
                    aria-label="Câu sau"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <p className="whitespace-pre-wrap text-[0.98rem] leading-relaxed text-fg">
                  {question.stem}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs tracking-wide text-muted uppercase">
                  {multi ? "Chọn một hoặc nhiều đáp án" : "Chọn một đáp án"}
                </p>
                {question.choices.map((choice) => {
                  const isOn = choiceSelected(selected, choice.key);
                  const isCorrect = correctKeys.includes(choice.key);
                  let stateClass =
                    "border-line bg-bg hover:border-accent/40 hover:bg-raised/60";
                  if (revealed) {
                    if (isCorrect) stateClass = "border-accent bg-accent/15 text-fg";
                    else if (isOn) stateClass = "border-rose/50 bg-rose/10 text-fg";
                    else stateClass = "border-line bg-bg opacity-70";
                  } else if (isOn) {
                    stateClass = "border-accent/60 bg-accent/10";
                  }
                  return (
                    <button
                      key={choice.key}
                      type="button"
                      disabled={revealed}
                      onClick={() => setSelected(toggleChoice(selected, choice.key, multi))}
                      className={`tap flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${stateClass}`}
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-raised text-sm font-semibold text-fg">
                        {choice.key}
                      </span>
                      <span className="text-sm leading-relaxed text-fg/95">{choice.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2">
                {!revealed ? (
                  <button
                    type="button"
                    disabled={!selected}
                    onClick={markAnswer}
                    className="tap inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg disabled:opacity-40"
                  >
                    <Eye className="size-4" />
                    Kiểm tra & hiện giải thích
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(false);
                      setSelected("");
                    }}
                    className="tap inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-fg"
                  >
                    <EyeOff className="size-4" />
                    Ẩn đáp án / làm lại
                  </button>
                )}
                {revealed && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium ${
                      progress[String(question.id)]?.correct
                        ? "bg-accent/15 text-accent"
                        : "bg-rose/15 text-rose"
                    }`}
                  >
                    {progress[String(question.id)]?.correct ? (
                      <>
                        <CheckCircle2 className="size-4" /> Đúng · {question.correct}
                      </>
                    ) : (
                      <>
                        <XCircle className="size-4" /> Sai · Đáp án: {question.correct}
                      </>
                    )}
                  </span>
                )}
              </div>

              {revealed && (
                <section className="animate-fade-in space-y-3 rounded-2xl border border-accent/25 bg-accent/5 p-5">
                  <h3 className="font-display text-xl text-fg">Giải thích</h3>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-fg/90">
                    {question.explanation}
                  </p>
                  {question.learnMore.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs tracking-wide text-muted uppercase">Learn more</p>
                      <ul className="space-y-1">
                        {question.learnMore.map((link) => (
                          <li key={link.url}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm text-accent underline-offset-2 hover:underline"
                            >
                              {link.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {question.source ? (
                    <p className="text-xs text-muted">
                      Nguồn:{" "}
                      <a
                        href={question.source}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted underline-offset-2 hover:text-fg hover:underline"
                      >
                        ExamCademy
                      </a>
                    </p>
                  ) : null}
                </section>
              )}
            </article>
          )}
        </main>
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="pca-shell relative min-h-dvh overflow-x-hidden text-fg">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-glow" />
      {children}
    </div>
  );
}

function Denied({
  title,
  body,
  meta,
}: {
  title: string;
  body: string;
  meta?: string;
}) {
  return (
    <div className="mx-auto flex min-h-[75dvh] max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl border border-line bg-surface">
        <Lock className="size-6 text-accent" />
      </div>
      <h1 className="font-display text-3xl font-semibold text-fg">{title}</h1>
      <p className="text-sm leading-relaxed text-muted">{body}</p>
      {meta ? <p className="text-xs text-muted">{meta}</p> : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-3 py-2">
      <p className="text-[0.65rem] tracking-wide text-muted uppercase">{label}</p>
      <p className="font-medium text-fg">{value}</p>
    </div>
  );
}
