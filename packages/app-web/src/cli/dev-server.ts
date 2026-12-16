import {
	getEnvironmentName,
	type SFDevHook,
} from "@thestarweb/star-framework-cli";
import { addInterceptor, Interceptor } from "../interceptor/index.js";
import { middlewareToInterceptor } from "../interceptor/index.js";

import type { ViteDevServer } from "vite";
import {
	createHttpServer,
	RequestProp,
	ResolvedServerInstance,
	ResponseData,
	ServerConfig,
	ServerInstance,
	ServerRuntimeContext,
} from "@thestarweb/star-framework-web-runtime";
import { dumpRouteType } from "../server/dump-api-type.js";
import { isAbsolute, join } from "path";
import { handleRef } from "@thestarweb/star-framework-web-runtime";
import { ResponseWithMeta } from "../return-types/response-with-meta.js";

export interface DevServerConfig extends Partial<ServerConfig> {
	/**
	 * 输出API类型定义的默认位置
	 * 以便项目内能获得Request中具体API的类型提示
	 * @default ./route-type.ts
	 */
	apiTypeDefinePath?: false | string;

	/**
	 * 输出带有命名空间的API类型定义文件位置，如果项目需要供其他项目使用，则需要设置，以便将类型定义分发给其他程序使用
	 */
	apiTypeNamespaceDefinePath?: false | string;
	/**
	 * @default 3000
	 */
	port?: number;
}

export function devServer(
	html: string,
	{
		apiTypeDefinePath = "./route-type.ts",
		apiTypeNamespaceDefinePath,
		port = 3000,
		instances = [],
		...serverConfig
	}: DevServerConfig,
): SFDevHook {
	let server: Awaited<ReturnType<typeof createHttpServer>>;
	let viteInterceptor: Interceptor;
	let _vite: ViteDevServer;
	let packageName = "";
	const context: ServerRuntimeContext = {
		root: process.cwd(),
		static: "",
		indexHtml: html,
		get name() {
			return packageName;
		},
		get version() {
			return "in dev";
		},
		innerCall: function (prop: RequestProp): Promise<ResponseData> {
			return handleRef.value(prop);
		},
	};
	let rawIns: ServerInstance | undefined;
	const ins: ResolvedServerInstance = {
		...context,
		get name() {
			return packageName;
		},
		matchRequest: {},
		onRequest: async function (prop: RequestProp): Promise<ResponseData> {
			if (rawIns) {
				return rawIns.onRequest(prop);
			}
			throw new Error("Function not implemented.");
		},
		get meta() {
			return rawIns?.meta;
		},
	};
	const allWs = new Set<WritableStreamDefaultWriter>();
	const devInterceptor: Interceptor = async (req, next) => {
		try {
			if (req.method === "WS" && req.context.appPath === "/") {
				//req.url.searchParams.get("token") === _vite.config.webSocketToken
				// 接管ws连接支持热更新
				const { readable, writable } = new TransformStream({
					// @ts-ignore
					cancel() {
						allWs.delete(writer);
					},
				});
				const writer = writable.getWriter();
				allWs.add(writer);
				return new ResponseWithMeta(readable);
			}
			// 请求文件 参考vite仓库packages\vite\src\node\server\middlewares\transform.ts
			const res = await _vite.environments[
				getEnvironmentName("sf-web", "browser")
			].transformRequest(
				req.context.appPath.replace(/^\/@id\//, "").replace(/^__x00__/, "\0") +
					req.url.search,
			);
			if (res) {
				return new ResponseWithMeta(res.code, {
					header: { "content-type": "text/javascript" },
				});
			}
		} catch {}
		return next(req);
		// return viteInterceptor(req, next);
	};
	function handleIns(obj: any) {
		addInterceptor(devInterceptor, obj._rawObject);
		if (apiTypeDefinePath) {
			const file = isAbsolute(apiTypeDefinePath)
				? apiTypeDefinePath
				: join(process.cwd(), apiTypeDefinePath);
			_vite?.watcher.unwatch(file);
			dumpRouteType(file, obj._rawObject);
		}
		if (apiTypeNamespaceDefinePath) {
			const file = isAbsolute(apiTypeNamespaceDefinePath)
				? apiTypeNamespaceDefinePath
				: join(process.cwd(), apiTypeNamespaceDefinePath);
			_vite?.watcher.unwatch(file);
			dumpRouteType(file, obj._rawObject, packageName);
		}
		return obj;
	}
	return {
		async onViteServerInited(vite) {
			vite.environments[getEnvironmentName("sf-web", "browser")].hot.send = (
				ev: any,
			) => {
				// 将env的更新事件通过ws转发给浏览器
				// vite.ws.send(ev);// 自带ws通道，这里不用
				const data = JSON.stringify(ev);
				allWs.forEach((ws) => ws.write(data));
			};
			viteInterceptor = middlewareToInterceptor(vite.middlewares);
			// TODO 暂时像用这种“硬核”方式让middlewares使用特定环境，其他工作已经完成接管，还需要接管transformIndexHtml
			vite.environments.client =
				vite.environments[getEnvironmentName("sf-web", "browser")];
			_vite = vite;
			context.indexHtml = await vite.transformIndexHtml("index.html", html);
			vite.ws.send = function (event: any, payload?: any) {
				if (!payload) {
					allWs.forEach((ws) => ws.write(JSON.stringify(event)));
				}
			};
		},
		async start(main) {
			const { info } = await import("./package-info.js");
			packageName = info.name;
			rawIns = handleIns(main(context));
			server = await createHttpServer({
				instances: [...instances, ins],
				port,
			});
		},
		async hotReload(main) {
			if (server) {
				rawIns = handleIns(main(context));
				console.log("hot updated");
			}
		},
	};
}
