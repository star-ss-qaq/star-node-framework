import "./index.css";
import {
	AddInterceptor,
	AddServerMeta,
	SubRoute,
} from "@thestarweb/star-framework-app-web";
import { Inject } from "@thestarweb/star-framework-di";
import { Route } from "./routes/index.js";

@AddInterceptor((req, next) => {
	console.log("req:", req.url.href, req.body, req.context.ip, req.context.ipNoProxy);
	return next(req);
})
@AddServerMeta("test", {
	message: "这是一条测试元数据，元数据可以告知其他服务本服务的一些信息",
})
export default class App {
	@Inject()
	@SubRoute("/")
	route!: Route;
}
