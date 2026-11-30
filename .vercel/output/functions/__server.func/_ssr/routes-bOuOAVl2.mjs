import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { i as string, n as number, r as object } from "../_libs/zod.mjs";
import { a as Funnel, c as CircleX, d as ChevronLeft, f as Bookmark, i as Lock, l as CircleCheck, n as Search, o as Eye, r as RotateCcw, s as EyeOff, u as ChevronRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-bOuOAVl2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getStudyAccess = createServerFn({ method: "GET" }).handler(createSsrRpc("2b8bdf5a4d5d582c330501ddfe7ed30818dbaa65999c17e85a120cced9f26231"));
var listInput = object({
	query: string().optional(),
	topic: string().optional(),
	status: string().optional()
});
var listStudyQuestions = createServerFn({ method: "POST" }).validator(listInput).handler(createSsrRpc("25d01b03439385216f24dbf1e1fa767c6dbb67e91cc8c1e480eb2aa5371b74da"));
var idInput = object({ id: number().int().positive() });
var getStudyQuestion = createServerFn({ method: "POST" }).validator(idInput).handler(createSsrRpc("705b26da0a5c2d919929181fe9836c0925865aea2d21517e40271e494a1273b0"));
var KEY = "pca-study-progress-v1";
function loadProgress() {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function saveProgress(map) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, JSON.stringify(map));
}
function progressStats(map, total) {
	const entries = Object.values(map);
	const seen = entries.filter((e) => e.seen).length;
	const bookmarked = entries.filter((e) => e.bookmarked).length;
	const answered = entries.filter((e) => typeof e.correct === "boolean").length;
	const correct = entries.filter((e) => e.correct === true).length;
	return {
		total,
		seen,
		bookmarked,
		answered,
		correct,
		accuracy: answered ? Math.round(correct / answered * 100) : 0
	};
}
function normalizeCorrect(correct) {
	return correct.toUpperCase().replace(/[^A-Z]/g, "").split("").filter(Boolean);
}
function choiceSelected(selected, key) {
	return selected.toUpperCase().includes(key.toUpperCase());
}
function toggleChoice(selected, key, multi) {
	const k = key.toUpperCase();
	if (!multi) return k;
	const set = new Set(selected.toUpperCase().replace(/[^A-Z]/g, "").split("").filter(Boolean));
	if (set.has(k)) set.delete(k);
	else set.add(k);
	return [...set].sort().join("");
}
function PcaStudyApp() {
	const [access, setAccess] = (0, import_react.useState)(null);
	const [accessError, setAccessError] = (0, import_react.useState)(null);
	const [summaries, setSummaries] = (0, import_react.useState)([]);
	const [question, setQuestion] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [topic, setTopic] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [selected, setSelected] = (0, import_react.useState)("");
	const [revealed, setRevealed] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)({});
	const [listOpen, setListOpen] = (0, import_react.useState)(false);
	const [pending, startTransition] = (0, import_react.useTransition)();
	(0, import_react.useEffect)(() => {
		setProgress(loadProgress());
		getStudyAccess().then((state) => setAccess(state)).catch((err) => {
			setAccessError(err instanceof Error ? err.message : "Không tải được phiên đăng nhập.");
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!access?.allowed) return;
		startTransition(() => {
			listStudyQuestions({ data: {
				query,
				topic,
				status
			} }).then((items) => {
				setSummaries(items);
				setSelectedId((current) => {
					if (current && items.some((item) => item.id === current)) return current;
					return items[0]?.id ?? null;
				});
			}).catch((err) => {
				setAccessError(err instanceof Error ? err.message : "Không tải được danh sách câu hỏi.");
			});
		});
	}, [
		access,
		query,
		topic,
		status
	]);
	(0, import_react.useEffect)(() => {
		if (!access?.allowed || selectedId == null) {
			setQuestion(null);
			return;
		}
		setRevealed(false);
		setSelected("");
		getStudyQuestion({ data: { id: selectedId } }).then((item) => {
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
							bookmarked: prev[String(item.id)]?.bookmarked
						}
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
		}).catch((err) => {
			setAccessError(err instanceof Error ? err.message : "Không tải được câu hỏi.");
		});
	}, [access, selectedId]);
	const stats = (0, import_react.useMemo)(() => {
		const total = access?.allowed ? access.total : 0;
		return progressStats(progress, total);
	}, [access, progress]);
	const indexInList = (0, import_react.useMemo)(() => {
		if (selectedId == null) return -1;
		return summaries.findIndex((item) => item.id === selectedId);
	}, [summaries, selectedId]);
	function goRelative(delta) {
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
		keys.length > 1 || question.choices.length;
		const chosen = selected.toUpperCase().replace(/[^A-Z]/g, "");
		const ok = chosen.length === keys.length && keys.every((k) => chosen.includes(k));
		setRevealed(true);
		setProgress((prev) => {
			const next = {
				...prev,
				[String(question.id)]: {
					...prev[String(question.id)],
					seen: true,
					lastChoice: selected,
					correct: ok
				}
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
					bookmarked: !cur?.bookmarked
				}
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
	if (accessError && !access) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Denied, {
		title: "Lỗi phiên",
		body: accessError
	}) });
	if (!access) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-[70dvh] max-w-lg flex-col items-center justify-center gap-3 px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-10 animate-pulse rounded-full bg-raised" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl text-fg",
				children: "Đang mở PCA Study…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Kiểm tra quyền truy cập và tải ngân hàng câu hỏi."
			})
		]
	}) });
	if (!access.allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Denied, {
		title: "Access denied",
		body: access.message,
		meta: access.email ? `Signed in as ${access.email}` : void 0
	}) });
	const multi = question != null && (normalizeCorrect(question.correct).length > 1 || question.choices.length > 4);
	const bookmarked = question ? Boolean(progress[String(question.id)]?.bookmarked) : false;
	const correctKeys = question ? normalizeCorrect(question.correct) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "border-b border-line/80 bg-bg/90 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-[0.18em] text-accent uppercase",
						children: "Google Cloud"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl",
						children: "PCA Study"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 max-w-xl text-sm text-muted",
						children: [
							access.total,
							" câu Professional Cloud Architect · ExamCademy",
							access.localPreview ? " · local preview identity" : ""
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Đã xem",
							value: `${stats.seen}/${stats.total}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Đúng",
							value: `${stats.correct}/${stats.answered || 0}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Bookmark",
							value: String(stats.bookmarked)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: resetProgress,
							className: "tap inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-2 text-muted hover:text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), "Reset"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Tìm theo nội dung, topic, số câu…",
						className: "w-full rounded-xl border border-line bg-surface py-2.5 pr-3 pl-10 text-sm text-fg outline-none ring-accent/40 placeholder:text-muted focus:ring-2"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative min-w-0 flex-1 sm:w-56",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: topic,
								onChange: (e) => setTopic(e.target.value),
								className: "w-full appearance-none rounded-xl border border-line bg-surface py-2.5 pr-3 pl-9 text-sm text-fg outline-none focus:ring-2 focus:ring-accent/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Mọi topic"
								}), access.topics.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: t,
									children: t
								}, t))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: status,
							onChange: (e) => setStatus(e.target.value),
							className: "rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-fg outline-none focus:ring-2 focus:ring-accent/40",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Mọi status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Verified",
									children: "Verified"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Retired",
									children: "Retired"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "tap rounded-xl border border-line bg-surface px-3 py-2 text-sm text-fg lg:hidden",
							onClick: () => setListOpen(true),
							children: "Danh sách"
						})
					]
				})]
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-0 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: `border-line bg-bg lg:sticky lg:top-0 lg:block lg:h-[calc(100dvh-11rem)] lg:overflow-y-auto lg:border-r ${listOpen ? "fixed inset-0 z-40 block overflow-y-auto p-4" : "hidden"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-xl text-fg",
					children: [
						"Câu hỏi (",
						summaries.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "tap rounded-lg border border-line px-3 py-2 text-sm",
					onClick: () => setListOpen(false),
					children: "Đóng"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 p-2 lg:p-3",
				children: [
					pending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 text-xs text-muted",
						children: "Đang lọc…"
					}),
					!pending && summaries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 text-sm text-muted",
						children: "Không có câu nào khớp bộ lọc."
					}),
					summaries.map((item) => {
						const p = progress[String(item.id)];
						const active = item.id === selectedId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setSelectedId(item.id);
								setListOpen(false);
							},
							className: `tap w-full rounded-xl border px-3 py-2.5 text-left transition-colors ${active ? "border-accent/50 bg-accent/10" : "border-transparent hover:border-line hover:bg-surface"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-medium text-fg",
										children: ["Q", item.id]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.status }),
									p?.bookmarked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "size-3 fill-accent text-accent" }) : null,
									p?.correct === true ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3 text-accent" }) : null,
									p?.correct === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3 text-rose" }) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 line-clamp-2 text-sm text-fg/90",
								children: item.stemPreview
							})]
						}, item.id);
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "min-w-0 px-4 py-5 sm:px-6",
			children: !question ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-line bg-surface p-8 text-muted",
				children: "Chọn một câu hỏi để bắt đầu."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "animate-fade-in space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-md bg-raised px-2 py-1 font-medium text-fg",
									children: ["Q", question.id]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md bg-raised px-2 py-1",
									children: question.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md bg-raised px-2 py-1",
									children: question.topic
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 max-w-3xl font-display text-2xl leading-snug font-semibold text-fg sm:text-[1.7rem]",
							children: "Câu hỏi"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: toggleBookmark,
									className: `tap inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm ${bookmarked ? "border-accent/40 bg-accent/15 text-accent" : "border-line bg-surface text-muted hover:text-fg"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `size-4 ${bookmarked ? "fill-accent" : ""}` }), "Bookmark"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: indexInList <= 0,
									onClick: () => goRelative(-1),
									className: "tap rounded-xl border border-line bg-surface p-2 text-fg disabled:opacity-40",
									"aria-label": "Câu trước",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: indexInList < 0 || indexInList >= summaries.length - 1,
									onClick: () => goRelative(1),
									className: "tap rounded-xl border border-line bg-surface p-2 text-fg disabled:opacity-40",
									"aria-label": "Câu sau",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-line bg-surface p-5 sm:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap text-[0.98rem] leading-relaxed text-fg",
							children: question.stem
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted uppercase",
							children: multi ? "Chọn một hoặc nhiều đáp án" : "Chọn một đáp án"
						}), question.choices.map((choice) => {
							const isOn = choiceSelected(selected, choice.key);
							const isCorrect = correctKeys.includes(choice.key);
							let stateClass = "border-line bg-bg hover:border-accent/40 hover:bg-raised/60";
							if (revealed) {
								if (isCorrect) stateClass = "border-accent bg-accent/15 text-fg";
								else if (isOn) stateClass = "border-rose/50 bg-rose/10 text-fg";
								else stateClass = "border-line bg-bg opacity-70";
							} else if (isOn) stateClass = "border-accent/60 bg-accent/10";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: revealed,
								onClick: () => setSelected(toggleChoice(selected, choice.key, multi)),
								className: `tap flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${stateClass}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-raised text-sm font-semibold text-fg",
									children: choice.key
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm leading-relaxed text-fg/95",
									children: choice.text
								})]
							}, choice.key);
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [!revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !selected,
							onClick: markAnswer,
							className: "tap inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg disabled:opacity-40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }), "Kiểm tra & hiện giải thích"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setRevealed(false);
								setSelected("");
							},
							className: "tap inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }), "Ẩn đáp án / làm lại"]
						}), revealed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium ${progress[String(question.id)]?.correct ? "bg-accent/15 text-accent" : "bg-rose/15 text-rose"}`,
							children: progress[String(question.id)]?.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }),
								" Đúng · ",
								question.correct
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4" }),
								" Sai · Đáp án: ",
								question.correct
							] })
						})]
					}),
					revealed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "animate-fade-in space-y-3 rounded-2xl border border-accent/25 bg-accent/5 p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl text-fg",
								children: "Giải thích"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-wrap text-sm leading-relaxed text-fg/90",
								children: question.explanation
							}),
							question.learnMore.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs tracking-wide text-muted uppercase",
								children: "Learn more"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1",
								children: question.learnMore.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: link.url,
									target: "_blank",
									rel: "noreferrer",
									className: "text-sm text-accent underline-offset-2 hover:underline",
									children: link.title
								}) }, link.url))
							})] }),
							question.source ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									"Nguồn:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: question.source,
										target: "_blank",
										rel: "noreferrer",
										className: "text-muted underline-offset-2 hover:text-fg hover:underline",
										children: "ExamCademy"
									})
								]
							}) : null
						]
					})
				]
			})
		})]
	})] });
}
function Shell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pca-shell relative min-h-dvh overflow-x-hidden text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-glow" }),
			children
		]
	});
}
function Denied({ title, body, meta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-[75dvh] max-w-lg flex-col items-center justify-center gap-4 px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-14 items-center justify-center rounded-2xl border border-line bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-6 text-accent" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold text-fg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: body
			}),
			meta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: meta
			}) : null
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-surface px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[0.65rem] tracking-wide text-muted uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-medium text-fg",
			children: value
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PcaStudyApp, {});
}
//#endregion
export { Home as component };
