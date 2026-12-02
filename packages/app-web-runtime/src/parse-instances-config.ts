import { extname, join } from "path";
import { loadPackage } from "./package-loader/index.js";
import {
	RequestProp,
	ResolvedServerInstance,
	ResponseData,
	ServerInstanceConfig,
} from "./types/index.js";
import { open, stat } from "fs/promises";
import { MIMEMap } from "./mime.js";

const abortedReturn = { code: 0, header: {}, data: null };
export const handleRef = {
	value: async () => ({ code: 404, header: {}, data: null }),
} as {
	value: (prop: RequestProp) => Promise<ResponseData>;
};
export async function parseInstancesConfig(instances: ServerInstanceConfig[]) {
	handleRef.value = handle;
	const list = await Promise.all(
		instances.map(async (i): Promise<ResolvedServerInstance> => {
			if ("type" in i || "package" in i) {
				return await loadPackage(i as any);
			}
			return i;
		}),
	);
	const handles = list.filter((i) => i);
	async function handle(prop: RequestProp): Promise<ResponseData> {
		const { url, method, signal, appName } = prop;
		if (appName === "sf-web-runtime") {
			if (url.pathname === "/service-meta") {
				return {
					code: 200,
					header: {},
					data: new ReadableStream({
						start(ctrl) {
							ctrl.enqueue(
								Buffer.from(
									JSON.stringify(
										handles.map((i) => ({
											name: i.name,
											meta: i.meta || {},
										})),
									),
								),
							);
							ctrl.close();
						},
					}),
				};
			}
		}
		const instance = handles.find(
			appName
				? (i) => i.name === appName
				: (i) => {
						if (i.matchRequest.host && !i.matchRequest.host.test(url.host))
							return false;
						if (i.matchRequest.prefix) {
							let pathName = url.pathname;
							if (!pathName.endsWith("/")) pathName += "/";
							const p = i.matchRequest.prefix.exec(pathName);
							if (!p) return false;
							prop.context.prefix = p[0];
							prop.context.appPath = url.pathname.substring(p[0].length);
							if (!prop.context.appPath.startsWith("/")) {
								prop.context.appPath = "/" + prop.context.appPath;
							}
						} else {
							prop.context.prefix = "/";
							prop.context.appPath = url.pathname;
						}
						return true;
					},
		);
		if (instance) {
			if (
				method === "GET" &&
				!url.pathname.includes("./") &&
				instance.staticFilePath
			) {
				const path = join(instance.staticFilePath, prop.context.appPath);
				try {
					const s = await stat(path);
					if (s.isFile()) {
						const handle = await open(path, "r");
						const stream = handle.createReadStream();
						stream.on("end", () => handle.close());
						return {
							code: 200,
							header: {
								"content-type":
									MIMEMap[extname(path).substring(1)] ||
									"application/octet-stream",
							},
							data: stream as any,
						};
					}
				} catch {}
			}
			if (signal.aborted) return abortedReturn;
			try {
				return await instance.onRequest(prop);
			} catch (e) {
				console.warn(e);
				return { code: 500, header: {}, data: null };
			}
		}
		return { code: 404, header: {}, data: null };
	}
	return handle;
}
