import { i as getRequest } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gate.server-Bnc_zYUD.js
var DEV_VIEWER = {
	sub: "user:dev",
	email: "dev@example.com",
	name: "Dev Viewer",
	teamId: 1,
	teamRole: "admin"
};
var IDENTITY_HEADER = "x-cursor-identity-v2";
var DEFAULT_ISSUER = "https://api.cursor.com/apps/identity";
var DEV_ISSUER = "cursor:dev";
var PERSON_HEADER = "x-cursor-identity";
var IDENTITY_VERSION = 2;
var CLOCK_TOLERANCE_SECONDS = 60;
var FETCH_TIMEOUT_MS = 5e3;
var JWKS_REFETCH_COOLDOWN_MS = 6e4;
var DEV_VIEWER_TTL_MS = 3e5;
/** Reads the identity header from a web Request, a Node http request (req.headers) or a headers object. Never throws; an absent or bad header gives { verified: false }, except on a local dev server, where an absent header gives the simulated viewer from ./identity.dev with simulated: true. */
async function getIdentity(request) {
	const token = identityHeader(request, IDENTITY_HEADER);
	if (token !== void 0 && token !== "") return verifyToken(token, "v2");
	const personToken = identityHeader(request, PERSON_HEADER);
	if (personToken === void 0 || personToken === "") return devViewer();
	return verifyToken(personToken, "person");
}
async function verifyToken(token, source) {
	const appId = trimmed(typeof process === "undefined" ? void 0 : process.env.CURSOR_APP_ID);
	if (appId === "") return {
		verified: false,
		reason: "app_id_unset"
	};
	if (typeof token !== "string" || token === "") return {
		verified: false,
		reason: "malformed_token"
	};
	const issuer = (trimmed(typeof process === "undefined" ? void 0 : process.env.CURSOR_APP_IDENTITY_ISSUER) || DEFAULT_ISSUER).replace(/\/$/, "");
	const parsed = parseToken(token);
	if (parsed === void 0) return {
		verified: false,
		reason: "malformed_token"
	};
	let key;
	try {
		key = await keyFor(issuer, parsed.kid);
	} catch {
		return {
			verified: false,
			reason: "issuer_unreachable"
		};
	}
	if (key === void 0) return {
		verified: false,
		reason: "unknown_key"
	};
	if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, parsed.signature, parsed.signed)) return {
		verified: false,
		reason: "bad_signature"
	};
	const { iss, aud, exp, nbf } = parsed.claims;
	if (iss !== issuer) return {
		verified: false,
		reason: "wrong_issuer"
	};
	if (!(aud === appId || Array.isArray(aud) && aud.includes(appId))) return {
		verified: false,
		reason: "wrong_audience"
	};
	const now = Date.now() / 1e3;
	if (typeof exp !== "number" || nbf !== void 0 && typeof nbf !== "number") return {
		verified: false,
		reason: "invalid_claims"
	};
	if (exp + CLOCK_TOLERANCE_SECONDS < now) return {
		verified: false,
		reason: "expired"
	};
	if (typeof nbf === "number" && nbf - CLOCK_TOLERANCE_SECONDS > now) return {
		verified: false,
		reason: "invalid_claims"
	};
	return identityFromClaims(token, parsed.claims, source);
}
function trimmed(value) {
	return typeof value === "string" ? value.trim() : "";
}
/**
* What a request without the header resolves to. In a deployed app that is
* missing_header, always: CURSOR_APP_ID is set by the platform for every
* published app, and VERCEL by the host, so either one being present
* ends the dev path before the sibling's viewer is even looked at, so the
* sibling publishing with the app changes nothing in production. Only when
* both are absent does the helper return that viewer, marked simulated,
* with an empty token so a forwarded token fails closed. The viewer never
* comes from the request, so a visitor cannot choose it.
*/
function devViewer() {
	if (typeof process === "undefined") return {
		verified: false,
		reason: "missing_header"
	};
	if (trimmed(process.env.CURSOR_APP_ID) !== "" || trimmed(process.env.VERCEL) !== "") return {
		verified: false,
		reason: "missing_header"
	};
	const value = DEV_VIEWER;
	if (value === null || value === void 0) return {
		verified: false,
		reason: "missing_header"
	};
	if (typeof value !== "object" || Array.isArray(value)) return {
		verified: false,
		reason: "dev_viewer_invalid"
	};
	const { sub, email, name, teamId, teamRole } = value;
	if (typeof sub !== "string" || sub === "" || typeof email !== "string" || name !== void 0 && typeof name !== "string") return {
		verified: false,
		reason: "dev_viewer_invalid"
	};
	const now = Date.now();
	const idpSub = sub.startsWith("user:") ? sub.slice(5) : sub;
	const claims = {
		iss: DEV_ISSUER,
		sub,
		iat: Math.floor(now / 1e3),
		exp: Math.floor((now + DEV_VIEWER_TTL_MS) / 1e3),
		email,
		email_verified: email !== "",
		name: name ?? "",
		idp: {
			provider: "cursor",
			sub: idpSub
		},
		kind: "person",
		ver: IDENTITY_VERSION
	};
	const base = {
		verified: true,
		simulated: true,
		token: "",
		sub,
		kind: "person",
		userId: Number(/^user:(\d+)$/.exec(sub)?.[1] ?? 0),
		email,
		emailVerified: email !== "",
		name: name ?? "",
		idp: {
			provider: "cursor",
			sub: idpSub
		},
		stage: "production",
		expiresAt: new Date(now + DEV_VIEWER_TTL_MS),
		claims
	};
	if (teamId === void 0 && teamRole === void 0) {
		claims.app_visibility = "private";
		return {
			...base,
			appVisibility: "private"
		};
	}
	if (typeof teamId === "number" && (teamRole === "admin" || teamRole === "member")) {
		claims.app_visibility = "team";
		claims.team_id = teamId;
		claims.team_role = teamRole;
		return {
			...base,
			appVisibility: "team",
			teamId,
			teamRole
		};
	}
	return {
		verified: false,
		reason: "dev_viewer_invalid"
	};
}
/** The identity header's value wherever the request keeps its headers; undefined when there is none or the input is not a request. */
function identityHeader(request, header) {
	if (typeof request !== "object" || request === null) return;
	const headers = headersOf(request);
	if (hasGet(headers)) {
		const value = headers.get(header);
		return typeof value === "string" ? value : void 0;
	}
	let value = headers[header];
	if (value === void 0) {
		const key = Object.keys(headers).find((name) => name.toLowerCase() === header);
		value = key === void 0 ? void 0 : headers[key];
	}
	if (Array.isArray(value)) value = value.join(", ");
	return typeof value === "string" ? value : void 0;
}
/** A request's .headers when it has one; otherwise the input is taken to be the headers. */
function headersOf(request) {
	const nested = request.headers;
	if (typeof nested === "object" && nested !== null && !Array.isArray(nested)) return nested;
	return request;
}
function hasGet(headers) {
	return typeof headers.get === "function";
}
/** Splits and decodes a compact JWS with alg RS256; undefined for anything else. */
function parseToken(token) {
	const parts = token.split(".");
	if (parts.length !== 3) return;
	const [headerPart, payloadPart, signaturePart] = parts;
	const header = decodeJson(headerPart);
	const claims = decodeJson(payloadPart);
	const signature = decodeBase64Url(signaturePart);
	if (header === void 0 || claims === void 0 || signature === void 0) return;
	if (header.alg !== "RS256" || header.kid !== void 0 && typeof header.kid !== "string") return;
	return {
		kid: header.kid,
		claims,
		signed: new TextEncoder().encode(headerPart + "." + payloadPart),
		signature
	};
}
function decodeJson(part) {
	const bytes = decodeBase64Url(part);
	if (bytes === void 0) return;
	try {
		const value = JSON.parse(new TextDecoder().decode(bytes));
		return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
	} catch {
		return;
	}
}
function decodeBase64Url(part) {
	if (part === "" || !/^[A-Za-z0-9_-]+$/.test(part)) return;
	const base64 = part.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - part.length % 4) % 4);
	try {
		const binary = atob(base64);
		const bytes = new Uint8Array(new ArrayBuffer(binary.length));
		for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
		return bytes;
	} catch {
		return;
	}
}
var keySets = /* @__PURE__ */ new Map();
var failedAt = /* @__PURE__ */ new Map();
/** The issuer's key for kid, from the cached JWKS, refetched once per cooldown when kid is new. */
async function keyFor(issuer, kid) {
	const cached = loadKeySet(issuer);
	let keySet = await cached;
	let key = pickKey(keySet, kid);
	if (key === void 0 && Date.now() - keySet.fetchedAt > JWKS_REFETCH_COOLDOWN_MS) {
		if (keySets.get(issuer) === cached) keySets.delete(issuer);
		keySet = await loadKeySet(issuer);
		key = pickKey(keySet, kid);
	}
	return key;
}
function pickKey(keySet, kid) {
	if (kid !== void 0) return keySet.keys.get(kid);
	return keySet.keys.size === 1 ? keySet.keys.values().next().value : void 0;
}
function loadKeySet(issuer) {
	let pending = keySets.get(issuer);
	if (pending === void 0) {
		const lastFailure = failedAt.get(issuer);
		if (lastFailure !== void 0 && Date.now() - lastFailure < JWKS_REFETCH_COOLDOWN_MS) return Promise.reject(/* @__PURE__ */ new Error("identity issuer fetch failed recently; not retrying yet"));
		pending = fetchKeySet(issuer).catch((error) => {
			keySets.delete(issuer);
			failedAt.set(issuer, Date.now());
			throw error;
		});
		keySets.set(issuer, pending);
	}
	return pending;
}
async function fetchKeySet(issuer) {
	const jwks = await fetchJson(issuer + "/keys");
	if (!Array.isArray(jwks.keys)) throw new Error("identity issuer JWKS has no keys");
	const keys = /* @__PURE__ */ new Map();
	for (const candidate of jwks.keys) {
		const jwk = candidate;
		if (jwk.kty !== "RSA" || typeof jwk.kid !== "string" || typeof jwk.n !== "string" || typeof jwk.e !== "string" || jwk.alg !== void 0 && jwk.alg !== "RS256" || jwk.use !== void 0 && jwk.use !== "sig") continue;
		keys.set(jwk.kid, await crypto.subtle.importKey("jwk", {
			kty: "RSA",
			n: jwk.n,
			e: jwk.e,
			alg: "RS256",
			ext: true
		}, {
			name: "RSASSA-PKCS1-v1_5",
			hash: "SHA-256"
		}, false, ["verify"]));
	}
	return {
		keys,
		fetchedAt: Date.now()
	};
}
async function fetchJson(url) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
	try {
		const response = await fetch(url, { signal: controller.signal });
		if (!response.ok) throw new Error("identity issuer returned " + response.status + " for " + url);
		const value = await response.json();
		if (typeof value !== "object" || value === null) throw new Error("identity issuer returned a non-object document");
		return value;
	} finally {
		clearTimeout(timer);
	}
}
/** Accepts exactly the claim set Cursor issues; anything else is invalid_claims. */
function identityFromClaims(token, claims, source) {
	const { sub, exp, email, email_verified: emailVerified, name, idp, app_visibility: appVisibility } = claims;
	const stage = claims.stage === "preview" ? "preview" : "production";
	if (typeof sub !== "string" || typeof exp !== "number" || typeof email !== "string" || typeof emailVerified !== "boolean" || typeof name !== "string" || typeof idp !== "object" || idp === null || !("provider" in idp) || idp.provider !== "cursor" || !("sub" in idp) || typeof idp.sub !== "string") return {
		verified: false,
		reason: "invalid_claims"
	};
	const base = {
		verified: true,
		simulated: false,
		token,
		sub,
		email,
		emailVerified,
		name,
		idp: {
			provider: "cursor",
			sub: idp.sub
		},
		stage,
		expiresAt: /* @__PURE__ */ new Date(exp * 1e3),
		claims
	};
	if (source === "person" || source === "forwarded" && claims.ver === void 0 && claims.kind === void 0) {
		if (claims.kind !== void 0 && claims.kind !== "person") return {
			verified: false,
			reason: "invalid_claims"
		};
	} else if (claims.ver !== IDENTITY_VERSION) return {
		verified: false,
		reason: "invalid_claims"
	};
	else if (claims.kind === "key") return keyIdentityFromClaims(base, claims);
	else if (claims.kind !== "person") return {
		verified: false,
		reason: "invalid_claims"
	};
	const userId = /^user:(\d+)$/.exec(sub);
	if (userId === null) return {
		verified: false,
		reason: "invalid_claims"
	};
	const person = {
		...base,
		kind: "person",
		userId: Number(userId[1])
	};
	if (appVisibility === "private") return {
		...person,
		appVisibility
	};
	const { team_id: teamId, team_role: teamRole } = claims;
	if (appVisibility === "team" && typeof teamId === "number" && (teamRole === "admin" || teamRole === "member")) return {
		...person,
		appVisibility,
		teamId,
		teamRole
	};
	return {
		verified: false,
		reason: "invalid_claims"
	};
}
/**
* An API key: no email, exactly one owner, and team claims only on a team
* app, where its role is "service", so no key ever reads as a member or admin.
*/
function keyIdentityFromClaims(base, claims) {
	const { owner_user_id: ownerUserId, owner_team_id: ownerTeamId, app_visibility: appVisibility, team_id: teamId, team_role: teamRole } = claims;
	const owner = typeof ownerUserId === "number" && ownerTeamId === void 0 ? { ownerUserId } : typeof ownerTeamId === "number" && ownerUserId === void 0 ? { ownerTeamId } : void 0;
	if (base.email !== "" || base.emailVerified !== false || owner === void 0) return {
		verified: false,
		reason: "invalid_claims"
	};
	const key = {
		...base,
		email: "",
		emailVerified: false,
		kind: "key",
		...owner
	};
	if (appVisibility === "team" && typeof teamId === "number" && teamRole === "service") return {
		...key,
		appVisibility,
		teamId,
		teamRole
	};
	if ((appVisibility === "private" || appVisibility === "public") && teamId === void 0 && teamRole === void 0) return {
		...key,
		appVisibility
	};
	return {
		verified: false,
		reason: "invalid_claims"
	};
}
var cached = null;
function isLocalDev() {
	return !process.env.CURSOR_APP_ID && !process.env.VERCEL;
}
function normalizeEmail(email) {
	return (email ?? "").trim().toLowerCase();
}
/** Comma-separated allowlist from AI_ADMIN_EMAILS (or PCA_ALLOWED_EMAIL). */
function allowedEmails() {
	return (process.env.AI_ADMIN_EMAILS ?? process.env.PCA_ALLOWED_EMAIL ?? "").split(",").map((part) => normalizeEmail(part)).filter(Boolean);
}
async function loadDataset() {
	if (cached) return cached;
	const mod = await import("./pca-questions-Byr8B6uI.mjs");
	const data = mod.default ?? mod;
	cached = {
		total: data.total,
		questions: data.questions
	};
	return cached;
}
async function resolveAccess() {
	const request = getRequest();
	if (!request) return {
		allowed: false,
		reason: "no_request",
		email: null,
		name: null,
		message: "Không xác định được phiên đăng nhập. Hãy mở lại ứng dụng từ Cursor."
	};
	const identity = await getIdentity(request);
	if (!identity.verified) return {
		allowed: false,
		reason: identity.reason,
		email: null,
		name: null,
		message: "Bạn cần đăng nhập Cursor để dùng PCA Study. Publish app ở chế độ Private (hoặc Team), rồi mở bằng tài khoản được cấp quyền."
	};
	if (identity.kind !== "person") return {
		allowed: false,
		reason: "not_a_person",
		email: null,
		name: identity.name || null,
		message: "API keys không được xem nội dung câu hỏi."
	};
	const email = normalizeEmail(identity.email);
	const localPreview = isLocalDev();
	const allowlist = allowedEmails();
	const onAllowlist = allowlist.length > 0 && allowlist.includes(email);
	if (!(localPreview ? true : onAllowlist)) {
		const signedAs = identity.email || "không có email";
		const hint = allowlist.length === 0 ? "Allowlist email chưa được cấu hình trên app (AI_ADMIN_EMAILS)." : `Truy cập bị từ chối. Tài khoản hiện tại (${signedAs}) không nằm trong allowlist.`;
		return {
			allowed: false,
			reason: allowlist.length === 0 ? "allowlist_unset" : "email_not_allowed",
			email: identity.email || null,
			name: identity.name || null,
			message: hint
		};
	}
	const data = await loadDataset();
	const topics = [...new Set(data.questions.map((q) => q.topic))].sort((a, b) => a.localeCompare(b));
	return {
		allowed: true,
		email: identity.email,
		name: identity.name || identity.email,
		localPreview,
		total: data.total,
		topics
	};
}
async function requireAllowedAccess() {
	const access = await resolveAccess();
	if (!access.allowed) throw new Error(access.message);
	return access;
}
function stemPreview(stem) {
	const oneLine = stem.replace(/\s+/g, " ").trim();
	return oneLine.length > 140 ? `${oneLine.slice(0, 137)}…` : oneLine;
}
async function listQuestionSummaries(filters) {
	await requireAllowedAccess();
	const data = await loadDataset();
	const q = (filters.query ?? "").trim().toLowerCase();
	const topic = (filters.topic ?? "").trim();
	const status = (filters.status ?? "").trim();
	return data.questions.filter((item) => {
		if (topic && item.topic !== topic) return false;
		if (status && item.status !== status) return false;
		if (!q) return true;
		return `${item.id} ${item.topic} ${item.status} ${item.stem} ${item.choices.map((c) => c.text).join(" ")}`.toLowerCase().includes(q);
	}).map((item) => ({
		id: item.id,
		status: item.status,
		topic: item.topic,
		stemPreview: stemPreview(item.stem)
	}));
}
async function getQuestionById(id) {
	await requireAllowedAccess();
	return (await loadDataset()).questions.find((item) => item.id === id) ?? null;
}
//#endregion
export { getQuestionById, listQuestionSummaries, resolveAccess };
