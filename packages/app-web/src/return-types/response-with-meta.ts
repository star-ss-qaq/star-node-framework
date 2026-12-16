export class ResponseWithMeta {
	code?: number;
	header?: Record<string, string | string[]>;
	data: any;
	constructor(data: any, meta?: Partial<Omit<ResponseWithMeta, "data">>) {
		Object.assign(this, meta);
		this.data = data;
		Object.freeze(this);
	}
	public get __ResponseWithMetaFlag() {
		return ResponseWithMeta.__ResponseWithMetaFlag;
	}
	private static readonly __ResponseWithMetaFlag = "ResponseWithMeta";
	static isResponseWithMeta(data: any): data is ResponseWithMeta {
		if (!data || typeof data !== "object") return false;
		return data.__ResponseWithMetaFlag === this.__ResponseWithMetaFlag;
	}
}
