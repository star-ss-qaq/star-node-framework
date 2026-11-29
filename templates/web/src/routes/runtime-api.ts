import { Get, getSfRequest } from "@thestarweb/star-framework-app-web";

export class RuntimeApi {
	@Get("services-meta")
	async servicesMeta() {
		return getSfRequest().get("sf-web-runtime:/service-meta", {});
	}
}
