import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { i as string, n as number, r as object } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-Av-eSmxy.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getStudyAccess_createServerFn_handler = createServerRpc({
	id: "2b8bdf5a4d5d582c330501ddfe7ed30818dbaa65999c17e85a120cced9f26231",
	name: "getStudyAccess",
	filename: "src/lib/pca/api.ts"
}, (opts) => getStudyAccess.__executeServer(opts));
var getStudyAccess = createServerFn({ method: "GET" }).handler(getStudyAccess_createServerFn_handler, async () => {
	const { resolveAccess } = await import("./gate.server-Bnc_zYUD.mjs");
	return resolveAccess();
});
var listInput = object({
	query: string().optional(),
	topic: string().optional(),
	status: string().optional()
});
var listStudyQuestions_createServerFn_handler = createServerRpc({
	id: "25d01b03439385216f24dbf1e1fa767c6dbb67e91cc8c1e480eb2aa5371b74da",
	name: "listStudyQuestions",
	filename: "src/lib/pca/api.ts"
}, (opts) => listStudyQuestions.__executeServer(opts));
var listStudyQuestions = createServerFn({ method: "POST" }).validator(listInput).handler(listStudyQuestions_createServerFn_handler, async ({ data }) => {
	const { listQuestionSummaries } = await import("./gate.server-Bnc_zYUD.mjs");
	return listQuestionSummaries(data);
});
var idInput = object({ id: number().int().positive() });
var getStudyQuestion_createServerFn_handler = createServerRpc({
	id: "705b26da0a5c2d919929181fe9836c0925865aea2d21517e40271e494a1273b0",
	name: "getStudyQuestion",
	filename: "src/lib/pca/api.ts"
}, (opts) => getStudyQuestion.__executeServer(opts));
var getStudyQuestion = createServerFn({ method: "POST" }).validator(idInput).handler(getStudyQuestion_createServerFn_handler, async ({ data }) => {
	const { getQuestionById } = await import("./gate.server-Bnc_zYUD.mjs");
	return getQuestionById(data.id);
});
//#endregion
export { getStudyAccess_createServerFn_handler, getStudyQuestion_createServerFn_handler, listStudyQuestions_createServerFn_handler };
