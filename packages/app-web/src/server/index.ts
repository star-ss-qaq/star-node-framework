import { PassThrough, Readable } from "stream";
import { parse } from "qs";
import { paramMeta } from "../params/index.js";
import { ResponseWithMeta } from "../return-types/index.js";
import { getInterceptors, Interceptor } from "../interceptor/index.js";
import { parseRoute } from "../route/index.js";
import { createServerRender } from "../view/utils/index.js";
import { CallProp } from "./types.js";
import {
	RequestProp,
	ServerInstance,
	ServerRuntimeContext,
	WsMessageType,
} from "@thestarweb/star-framework-web-runtime";
import { Method } from "../route/types.js";
import { JSONBody } from "./body/json.js";
import { setSfRequest } from "../request/index.js";
import { ServerSideRequest } from "../request/server.js";
import {
	mergeAbortSignal,
	setRequestAbortSignalFn,
} from "../abort-signal/index.js";
import {
	getRequestAbortSignal,
	runWithSignal,
} from "../abort-signal/server.js";
import { ServerError } from "../error.js";
import { readServerMeta } from "../meta/index.js";
import { AsyncLocalStorage } from "async_hooks";

const textEncoder = new TextEncoder();

const reqStorage = new AsyncLocalStorage<CallProp>();
export function getRequestProp() {
	return reqStorage.getStore();
}

export function createServerFactory(object: any) {
	setRequestAbortSignalFn(getRequestAbortSignal);
	const handles = [JSONBody];
	return (context: ServerRuntimeContext) => {
		const routes = parseRoute(object);
		const serverRender = createServerRender(context);
		const ins: ServerInstance = {
			async onRequest({
				method,
				url,
				header: reqHeader,
				body,
				signal,
				ipNoProxy,
				ip,
				context,
			}: RequestProp) {
				const ctrl = new AbortController();
				try {
					return await runWithSignal(
						mergeAbortSignal(signal, ctrl.signal),
						async () => {
							const urlObj =
								typeof url === "string"
									? new URL(url, "http://127.0.0.1/")
									: url;
							const pathNameWithoutPrefix = context.appPath;
							const route = routes(method as Method, pathNameWithoutPrefix);

							const interceptors: Interceptor[] = route.allRoute.flatMap(
								(info) => getInterceptors(info.obj),
							);

							// let body: any = rawBody;
							let call: (
								prop: CallProp,
							) => ResponseWithMeta | Promise<ResponseWithMeta> = () =>
								new ResponseWithMeta(null, { code: 404 });

							if (route.finalRoute) {
								const { obj, propertyKey } = route.finalRoute;

								if (typeof (obj as any)[propertyKey] === "function") {
									const paramType = paramMeta.getParamMetadata(
										obj,
										propertyKey,
									);
									if (paramType.types.body) {
										interceptors.unshift(async (prop, next) => {
											if (prop.body instanceof ReadableStream) {
												if (method === "WS") {
													const reader = prop.body.getReader();
													prop.body = new ReadableStream({
														async pull(c) {
															const { value, done } = await reader.read();
															if (done) {
																c.close();
																return;
															}
															if (value) {
																switch (value[0]) {
																	case WsMessageType.TEXT: {
																		const { value: v2 } = await reader.read();
																		c.enqueue(v2!.toString());
																		break;
																	}
																	case WsMessageType.BINARY: {
																		const { value: v2 } = await reader.read();
																		c.enqueue(v2!);
																		break;
																	}
																}
															}
														},
													});
												} else {
													for (const h of handles) {
														const handle = h(
															reqHeader,
															paramType.types.body!.type,
														);
														if (handle) {
															prop.body = await handle(prop.body);
															break;
														}
													}
												}
											}
											return await next(prop);
										});
									}

									call = async (req: CallProp) => {
										const rawData = await paramMeta.call(obj, propertyKey, req);
										return ResponseWithMeta.isResponseWithMeta(rawData)
											? rawData
											: new ResponseWithMeta(rawData);
									};
								} else {
									call = () => new ResponseWithMeta((obj as any)[propertyKey]);
								}

								interceptors.push(...getInterceptors(obj, propertyKey));
							}

							interceptors.unshift(async (req, next) => {
								try {
									return await next(req);
								} catch (e) {
									if (e instanceof ServerError) {
										return new ResponseWithMeta(null, {
											code: e.code,
											header: {
												"x-sf-server-error-name": encodeURI(e.name),
												"x-sf-server-error-message": encodeURI(e.message),
											},
										});
									}
									throw e;
								}
							});
							interceptors.unshift(serverRender);

							const handle = interceptors.reduceRight<
								(prop: CallProp) => ResponseWithMeta | Promise<ResponseWithMeta>
							>((next, handle) => (req) => handle(req, next), call);
							const prop: CallProp = {
								body,
								header: reqHeader,
								query: parse(urlObj.search.substring(1)),
								url: urlObj,
								method: method as Method,
								route,
								param: route.params,
								context: { ...context, ip, ipNoProxy },
							};
							const {
								data,
								code = 200,
								header = {},
							} = await reqStorage.run(prop, handle, prop);
							let res: ReadableStream | null;
							if (method === "WS") {
								if (data instanceof ReadableStream) {
									const reader = data.getReader();
									res = new ReadableStream({
										async pull(c) {
											const { value, done } = await reader.read();
											if (done) {
												c.close();
												return;
											}
											if (typeof value === "string") {
												c.enqueue(new Uint8Array([WsMessageType.TEXT]));
												c.enqueue(Buffer.from(value));
											} else {
												c.enqueue(new Uint8Array([WsMessageType.BINARY]));
												c.enqueue(value);
											}
										},
									});
								} else if (data) {
									throw new Error("ws must return ReadableStream");
								} else {
									res = null;
								}
							} else if (data instanceof ReadableStream) {
								res = data;
							} else if (data instanceof TransformStream) {
								res = data.readable;
							} else if (data instanceof Readable) {
								res = Readable.toWeb(data) as ReadableStream;
							} else if (data instanceof PassThrough) {
								res = Readable.toWeb(data) as ReadableStream;
							} else if (data === null || typeof data === "undefined") {
								res = null;
							} else if (
								header["content-type"]?.includes?.("text") ||
								typeof data === "string"
							) {
								res = new ReadableStream({
									start(ctrl) {
										ctrl.enqueue(textEncoder.encode(data?.toString() || ""));
										ctrl.close();
									},
								});
							} else {
								if (!header["content-type"]) {
									header["content-type"] = "application/json";
								}
								res = new ReadableStream({
									start(ctrl) {
										ctrl.enqueue(textEncoder.encode(JSON.stringify(data)));
										ctrl.close();
									},
								});
							}
							return {
								code,
								header,
								data: res,
							};
						},
					);
				} catch (e) {
					ctrl.abort();
					throw e;
				}
			},
			meta: readServerMeta(object),
			// @ts-ignore
			_rawObject: object,
		};
		setSfRequest(new ServerSideRequest(ins, context));
		return ins;
	};
}
