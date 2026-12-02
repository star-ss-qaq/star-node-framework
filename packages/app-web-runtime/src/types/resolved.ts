export interface ServerRuntimeContext {
	name: string;
	version: string;
	root: string;
	static: string;
	indexHtml: string;
	innerCall: (prop: RequestProp) => Promise<ResponseData>;
}

export interface RequestContext {
	prefix: string;
	caller?: string;
	appPath: string;
}

export type Method = "GET" | "POST" | "PUT" | "DELETE" | "WS" | "OPTION";

export interface RequestProp {
	ip: string;
	ipNoProxy: string;
	port: number;
	method: Method;
	url: URL;
	header: any;
	body: ReadableStream<Uint8Array>;
	context: RequestContext;
	signal: AbortSignal;
	appName?: string;
}
export interface ResponseData {
	code: number;
	header: any;
	data: ReadableStream<Uint8Array> | null;
}

export interface ResolvedServerInstance {
	readonly matchRequest: {
		host?: RegExp;
		prefix?: RegExp;
		ip?: RegExp;
	};
	readonly important?: number;
	readonly staticFilePath?: string;
	readonly name: string;
	onRequest: (prop: RequestProp) => Promise<ResponseData>;
	destroy?(): void;

	readonly meta?: Record<string, any>;
}
