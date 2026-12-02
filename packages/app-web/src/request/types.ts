import {
	AllApi,
	ProjectApi,
	ResponseWithMeta,
	ServerError,
} from "@thestarweb/star-framework-app-web";
import { Method } from "../route/types.js";
import { stringify } from "qs";
import { StringKeyOf } from "@thestarweb/ts-helper";
import {
	getRequestAbortSignal,
	mergeAbortSignal,
} from "../abort-signal/index.js";

export interface UserConfig {
	signal?: AbortSignal;
	/**
	 * 默认请求在离开页面（对于前端）或接口响应结束（对于后端）时会取消请求，如果需要保持请求则需要将其设置为true
	 */
	keepRequest?: boolean;
	/**
	 * 如果需要转发IP的话，仅限server内调用有效，从前端发起时无效
	 */
	withIp?: string;
}
export interface UserProp extends UserConfig {
	body?: string;
	query?: any;
	header?: Record<string, string>;
	param?: any;
}
export interface Prop {
	body?: any;
	query?: any;
	header?: Record<string, string>;
	param?: any;
	withIp?: string;
}
interface ApiDefine {
	prop: Prop;
	return: any;
}
interface ApisDefine {
	[k: string]: ApiDefine;
}
type APIType = Partial<Record<Method, ApisDefine>>;

declare module "@thestarweb/star-framework-app-web" {
	interface ProjectApi extends APIType {}
	interface AllApi {
		self: ProjectApi;
		"sf-web-runtime": {
			GET: {
				"/service-meta": {
					prop: {};
					return: { name: string; meta: Record<string, any> }[];
				};
			};
		};
	}
}
type AllUrl<Root extends Record<string, APIType>, M extends Method> = {
	[K1 in keyof Root & string]: {
		[K3 in keyof Root[K1][M] & string]: `${K1}:${K3}`;
	}[keyof Root[K1][M] & string];
}[keyof Root & string];
type UrlToProp<
	Root extends Record<string, APIType>,
	M extends Method,
	P extends string,
> = P extends `${infer K1}:${infer K3}`
	? K1 extends keyof Root
		? Root[K1] extends Record<M, infer C>
			? K3 extends keyof C
				? C[K3]
				: never
			: never
		: never
	: never;
export abstract class SFWebRequest<
	All extends Record<keyof All, Partial<APIType>> = AllApi,
> {
	private resErrorHandles = new Set<(e: Error, res?: Response) => void>();
	registerErrorHandle(handle: (e: Error, res?: Response) => void) {
		this.resErrorHandles.add(handle);
		return () => this.resErrorHandles.delete(handle);
	}
	constructor() {}
	protected abstract handleInnerCall(
		app: string,
		method: Method,
		url: URL,
		signal: AbortSignal | undefined,
		prop: Prop,
	): Promise<Response>;
	private async _request(
		method: Method,
		path: string,
		prop: UserProp,
	): Promise<any> {
		const index = path.indexOf(":/");
		const service = path.substring(0, index);
		if (!prop.header) prop.header = {};
		if (!prop.header["content-type"])
			prop.header["content-type"] = "application/json";
		const body = JSON.stringify(prop.body);
		let signal = prop.keepRequest ? undefined : getRequestAbortSignal();
		if (prop.signal)
			signal = signal ? mergeAbortSignal(signal, prop.signal) : prop.signal;
		const data = await (
			service === "https" || service === "http"
				? fetch(path, {
						...prop,
						body,
					})
				: this.handleInnerCall(
						service,
						method,
						new URL(path.substring(index + 2), "sf-inner-call:/"),
						signal,
						{ ...prop, body },
					)
		).catch((e) => {
			this.resErrorHandles.forEach((i) => i(e));
			throw e;
		});
		if (!data.ok) {
			let e = new Error();
			if (data.headers.has("x-sf-server-error-message")) {
				e = new ServerError(
					decodeURI(data.headers.get("x-sf-server-error-message")!),
					data.status,
				);
				if (data.headers.has("x-sf-server-error-name")) {
					e.name = data.headers.get("x-sf-server-error-name")!;
				}
			}
			this.resErrorHandles.forEach((i) => i(e, data));
			throw e;
		}
		const t = await data.text();
		if (t) {
			return JSON.parse(t);
		}
		return undefined;
		// return data.json();
	}
	private createCall<T extends "GET" | "POST" | "PUT" | "DELETE">(method: T) {
		const _this = this;
		return async function <P extends AllUrl<All, T>>(
			path: P,
			prop: UrlToProp<All, T, P>["prop"] & UserConfig,
		): Promise<UrlToProp<All, T, P>["return"]> {
			return await _this._request(method, path, prop);
		};
	}
	get = this.createCall("GET");
	post = this.createCall("POST");
	put = this.createCall("PUT");
	delete = this.createCall("DELETE");
}
