import { SubRoute } from "@thestarweb/star-framework-app-web";
import { DBRouter } from "./db.js";
import { Inject } from "@thestarweb/star-framework-di";
import { ViewRoute } from "./view/index.js";
import { BaseApi } from "./base-api.js";
import { RuntimeApi } from "./runtime-api.js";
import { WsRoute } from "./ws.js";

export class Route {
	@Inject()
	@SubRoute("/")
	baseApi!: BaseApi;
	@Inject()
	@SubRoute("/")
	view!: ViewRoute;
	@Inject()
	@SubRoute("/db")
	dbRoute!: DBRouter;
	@Inject()
	@SubRoute("/runtime-api")
	runtimeApi!: RuntimeApi;

	@SubRoute("ws")
	ws = new WsRoute();
}
